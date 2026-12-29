## Architecture

![CloudWatch CPU utilisation alarm architecture](architecture.png)

**Flow:** EC2 instance under CPU load → CloudWatch metric `AWS/EC2` `CPUUtilization` (Average, 5 minutes) → alarm `Assignment8-High-CPU-Alarm` checks Greater than 80 → alarm changes OK → In alarm → SNS topic `Assignment8-CPU-Alerts` publishes → ALARM email received.

**Region:** Sydney `ap-southeast-2`

## Resources and configuration

| Item | Value |
|---|---|
| EC2 instance | `Assignment7-CloudTrail-EC2` (reused from Assessment 7) |
| Instance type | t3.micro · 2 vCPU |
| Monitoring | Basic monitoring — one datapoint every 5 minutes |
| Security group | `Assignment7-EC2-SG` |
| Key pair | `assignment-key` |
| Metric namespace | `AWS/EC2` |
| Metric name | `CPUUtilization` |
| Statistic | Average |
| Period | 5 minutes |
| Dimension | `InstanceId` (this instance only) |
| Alarm name | `Assignment8-High-CPU-Alarm` |
| Threshold type | Static |
| Condition | Greater than 80 |
| Datapoints to alarm | 1 out of 1 |
| Missing data treatment | Treat missing data as missing |
| Notification state | In alarm only |
| SNS topic | `Assignment8-CPU-Alerts` |
| SNS subscription | Email — confirmed |
| Code / policy JSON | None — AWS Console + terminal only |

## Step 1 — Select the EC2 instance

The existing instance from Assessment 7 was reused instead of launching a new one:

```text
Assignment7-CloudTrail-EC2
```

- Instance type t3.micro with 2 vCPUs.
- Basic monitoring was already enabled, so CloudWatch receives CPU metrics every 5 minutes at no extra charge.
- Security group `Assignment7-EC2-SG` and key pair `assignment-key` were already attached from Assessment 7.

Reusing the instance is enough for this task because the alarm only needs a running instance that publishes the `CPUUtilization` metric.

## Step 2 — Open the CloudWatch CPU metric

In CloudWatch → Metrics, the metric was selected through the Classic metrics view:

1. Namespace: `AWS/EC2`
2. Dimension: Per-Instance Metrics (`InstanceId`)
3. Metric: `CPUUtilization` for this instance
4. Statistic: **Average**
5. Period: **5 minutes**, matching basic monitoring

Average with a 5-minute period means each datapoint is the average CPU percentage over those 5 minutes — not the highest second inside the period. This is why a short load spike does not trigger the alarm.

## Step 3 — Create the alarm

Created the alarm:

```text
Assignment8-High-CPU-Alarm
```

- **Threshold type:** Static — a fixed value set manually.
- **Condition:** Greater than **80**.
- **Datapoints to alarm:** 1 out of 1 — a single 5-minute Average datapoint above 80 is enough to go In alarm.
- **Missing data treatment:** Treat missing data as missing — if no datapoint arrives, CloudWatch does not guess; the alarm waits for real data.
- **Notification:** only when the alarm enters the **In alarm** state.

Right after creation the alarm showed **Insufficient data**. That is normal: a new alarm needs its first datapoints before it can decide OK or In alarm. After the first datapoints arrived with low CPU, it moved to **OK**.

## Step 4 — Create SNS topic and confirm email subscription

Created the SNS topic:

```text
Assignment8-CPU-Alerts
```

- Added an **email** subscription to the topic and attached the topic as the alarm action for the In alarm state.
- SNS first sends a confirmation email. The subscription stays pending until the confirmation link is clicked, and no alarm emails are delivered before confirmation.
- The first confirmation attempt showed an **invalid token** error. The subscription was then confirmed successfully, after which the subscription status showed confirmed.

The email address itself is not written in these notes because the repository is public.

## Step 5 — Connect to the instance

EC2 Instance Connect from the console failed, so SSH from the Mac terminal was used instead. The key file was kept in the `Pairing keys` folder inside Downloads, so the full path was given in the commands (see Commands used below).

- `chmod 400` makes the private key readable only by the owner. SSH refuses to use a key file with open permissions.
- The public IP of the instance is used as the SSH target; it is not written in these notes.

## Step 6 — Generate CPU load, first attempt

Inside the instance, `top` was opened to watch CPU live, and `yes` processes were started in the background to load the CPU.

**What happened:** the load was stopped too early. Because the alarm checks the **Average over a full 5-minute period**, the average stayed below 80 even though CPU was high for a short time.

**Result:** the alarm stayed **OK** and no email arrived. That was the correct behaviour — SNS only publishes when the alarm changes to In alarm, and the threshold was never breached on the 5-minute average.

A lower test threshold of 1% was discussed to force a quick trigger, but it was **not used**. The alarm stayed at the real task value, Greater than 80.

## Step 7 — Generate CPU load for 6 minutes

The load was run again, this time kept running for **6 minutes** with `sleep 360` holding the session while both `yes` processes loaded the two vCPUs.

- Two `yes` processes were needed because the t3.micro has **2 vCPUs** — one process loads only one vCPU and total CPU would stay near 50%.
- `top` showed both vCPUs at about **98–99%**.
- 6 minutes covers one complete 5-minute basic-monitoring datapoint, so the Average for that period crossed 80.

## Step 8 — Alarm triggers and email is verified

- The alarm state changed **OK → In alarm**.
- The alarm history showed the SNS action executed for topic `Assignment8-CPU-Alerts`.
- The **ALARM email** was received, containing the alarm name, the threshold condition, the metric details and the state change reason.

This proves the full chain: CPU load on EC2 → CloudWatch metric → alarm threshold breach → SNS publish → email delivered.

## Commands used

Run on the Mac terminal first, then inside the EC2 instance:

```bash
chmod 400 ~/Downloads/"Pairing keys"/assignment-key.pem
ssh -i ~/Downloads/"Pairing keys"/assignment-key.pem ec2-user@<public-ip>
top
yes > /dev/null &
yes > /dev/null &
sleep 360
killall yes
```

- `chmod 400 ...` — restrict the private key file permissions so SSH accepts it.
- `ssh -i ...` — connect to the instance using the `assignment-key` key pair.
- `top` — watch live CPU usage per vCPU.
- `yes > /dev/null &` — start a background process that keeps one vCPU busy; run twice for 2 vCPUs.
- `sleep 360` — wait 6 minutes so one full 5-minute datapoint is covered.
- `killall yes` — stop all load processes.

No code and no policy JSON were used in this assessment — AWS Console for CloudWatch, the alarm and SNS, and terminal commands only for SSH and CPU load.

## Troubleshooting / notes

- **Metric not found in the new metrics view:** the `CPUUtilization` metric was selected through CloudWatch Classic metrics, filtering by namespace `AWS/EC2` and the `InstanceId` dimension.
- **Alarm stuck on Insufficient data at first:** normal for a new alarm. It needs the first datapoints; with basic monitoring they arrive every 5 minutes.
- **SNS confirmation invalid token:** the first confirmation link attempt failed with an invalid token error. Confirming again completed the subscription; only after that could alarm emails be delivered.
- **EC2 Instance Connect failed:** connecting from the console did not work, so SSH from the Mac terminal with the key pair was used as the workaround.
- **Key file location:** the key was in the `Pairing keys` folder inside Downloads, not directly in Downloads, so the commands needed the full quoted path.
- **No email on the first load:** the load was too short, the 5-minute Average never crossed 80, and the alarm correctly stayed OK. The fix was duration, not configuration — keep the load for a full datapoint period (6 minutes used).
- **1% threshold not used:** lowering the threshold to 1% was proposed as a shortcut but not applied, so the proof is against the real Greater than 80 condition from the task.

## Result

- EC2 instance selected and its CloudWatch `CPUUtilization` metric identified.
- Alarm `Assignment8-High-CPU-Alarm` created: static, Greater than 80, 1 out of 1 datapoints, missing data treated as missing, notify on In alarm only.
- SNS topic `Assignment8-CPU-Alerts` created with a confirmed email subscription.
- CPU load generated on both vCPUs at about 98–99% for 6 minutes.
- Alarm changed OK → In alarm, SNS action executed, and the ALARM email was received with the alarm details.

## Cleanup note

- CPU load was stopped with `killall yes` after the proof.
- The EC2 instance, alarm and SNS topic were left in place after the practical for checking, and the resources are being deleted after verification.
- A running EC2 instance charges hourly, so it should be stopped or terminated once the assessment is fully checked. The alarm and SNS topic have no meaningful cost, but deleting them with the instance keeps the account clean.
