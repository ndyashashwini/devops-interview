## Architecture

![CloudWatch disk utilisation alarm architecture](architecture.png)

**Flow:** EC2 root disk (EBS 8 GiB, `/`, xfs) → CloudWatch Agent inside the instance collects `used_percent` every 60 seconds → publishes metric `disk_used_percent` to CloudWatch namespace `CWAgent` → alarm `Assignment9-Disk-Utilization-Alarm` checks Greater than 80 (Average, 1 minute) → alarm enters In alarm → SNS topic `Assignment8-CPU-Alerts` publishes → ALARM email received.

**Region:** Sydney `ap-southeast-2`

Disk used percentage is **not** a default EC2 metric. CPU is visible to AWS from outside the instance, but how full the filesystem is can only be seen from inside the operating system — that is why the CloudWatch Agent must be installed on the instance for this task.

## Resources and configuration

| Item | Value |
|---|---|
| EC2 instance | `Assignment7-CloudTrail-EC2` (reused from Assessment 8) |
| Instance type | t3.micro |
| Root EBS volume | 8 GiB |
| Root filesystem | `/` on device `nvme0n1p1` · fstype `xfs` |
| Disk usage seen | 20% first, then 24% (1.9 GB used of 8 GB) |
| IAM role on instance | `Assignment7-EC2-S3-Role` |
| IAM policies | `CloudWatchAgentServerPolicy` · `CloudWatchReadOnlyAccess` · inline `CloudWatchListMetricsAccess` |
| Agent | Amazon CloudWatch Agent, config at `/opt/aws/amazon-cloudwatch-agent/etc/config.json` |
| Metric namespace | `CWAgent` |
| Metric name | `disk_used_percent` |
| Statistic | Average |
| Period | 1 minute |
| Dimensions | `InstanceId` · `path=/` · `device=nvme0n1p1` · `fstype=xfs` |
| Alarm name | `Assignment9-Disk-Utilization-Alarm` |
| Threshold type | Static |
| Condition | Greater than 80 |
| Notification state | In alarm |
| SNS topic | `Assignment8-CPU-Alerts` (reused from Assessment 8) |
| SNS subscription | Email — confirmed |

## IAM policy code

The instance role `Assignment7-EC2-S3-Role` already existed from earlier assessments. For this task these policies were attached to it:

- **`CloudWatchAgentServerPolicy`** (AWS managed) — allows the CloudWatch Agent on the instance to publish metrics to CloudWatch. This is the main permission the agent needs.
- **`CloudWatchReadOnlyAccess`** (AWS managed) — read access to CloudWatch.
- **`CloudWatchListMetricsAccess`** (inline policy, added during troubleshooting) — the `aws cloudwatch list-metrics` command run from inside the instance first failed with **AccessDenied**, because publishing metrics and listing metrics are two different permissions. This small inline policy allows only the list action:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "cloudwatch:ListMetrics",
      "Resource": "*"
    }
  ]
}
```

After adding it, `list-metrics` worked from the instance and showed the `CWAgent` metrics — that proved the agent was successfully publishing disk metrics, even while the metric was not yet easy to find in the console.

## Agent config code

The CloudWatch Agent was configured with this exact config file at `/opt/aws/amazon-cloudwatch-agent/etc/config.json`:

```json
{
  "agent": {
    "metrics_collection_interval": 60,
    "run_as_user": "root"
  },
  "metrics": {
    "namespace": "CWAgent",
    "append_dimensions": {
      "InstanceId": "${aws:InstanceId}"
    },
    "metrics_collected": {
      "disk": {
        "measurement": [
          "used_percent"
        ],
        "resources": [
          "/"
        ],
        "metrics_collection_interval": 60
      }
    }
  }
}
```

What each part means:

- **`namespace: CWAgent`** — the custom CloudWatch namespace where the agent publishes metrics. This is why the metric is found under `CWAgent`, not under `AWS/EC2`.
- **`append_dimensions: InstanceId`** — every metric is tagged with this instance's ID automatically, so the alarm can watch this instance only.
- **`metrics_collected: disk`** — collect disk metrics.
- **`measurement: used_percent`** — publish how much of the disk is used, as a percentage. In CloudWatch this becomes the metric name `disk_used_percent`.
- **`resources: ["/"]`** — watch the root filesystem only.
- **`metrics_collection_interval: 60`** — collect and send every 60 seconds, matching the alarm's 1-minute period.
- **`run_as_user: root`** — the agent runs as root so it can read disk information.

The agent adds the remaining dimensions itself from the filesystem it is watching: `path=/`, `device=nvme0n1p1`, `fstype=xfs`.

## Step 1 — Select the EC2 instance and check the disk

The existing instance from Assessment 8 was reused instead of launching a new one:

```text
Assignment7-CloudTrail-EC2
```

- Instance type t3.micro with an 8 GiB root EBS volume.
- Inside the instance, `df -h` showed the root filesystem `/` on device `nvme0n1p1` with xfs filesystem.
- Disk usage was 20% at first check, then 24% (1.9 GB used of 8 GB) after installing the agent.

Reusing the instance is enough for this task because the alarm only needs a running instance with an EBS-backed root disk and the CloudWatch Agent installed.

## Step 2 — Attach the IAM role and policies

The role `Assignment7-EC2-S3-Role` was attached to the instance, with `CloudWatchAgentServerPolicy` so the agent can publish metrics, and `CloudWatchReadOnlyAccess` for reading CloudWatch. The inline `CloudWatchListMetricsAccess` policy was added later during troubleshooting (see IAM policy code above).

There was some confusion during this step about which role and which policy does what: the role is what the instance wears, the policies attached to the role say what it is allowed to do, and `CloudWatchAgentServerPolicy` is the one that lets the agent send metrics.

## Step 3 — Install and configure the CloudWatch Agent

Inside the instance:

1. Installed the agent package with `yum`.
2. Checked the agent status with `amazon-cloudwatch-agent-ctl -a status`.
3. Wrote the config file `/opt/aws/amazon-cloudwatch-agent/etc/config.json` (full JSON in Agent config code above).
4. Started the agent with `fetch-config -s`, which makes the agent read that config file and start collecting.
5. Checked the agent log with `tail` to confirm it was running without errors.

## Step 4 — Verify the disk metric in CloudWatch

- At first the metric was **not visible in the CloudWatch console**. The agent had only just started, custom metrics take a few minutes to appear, and the metric lives under the custom namespace `CWAgent`, not `AWS/EC2`.
- From inside the instance, `aws sts get-caller-identity` confirmed which role the instance was using.
- `aws cloudwatch list-metrics --namespace CWAgent` first failed with **AccessDenied** for `cloudwatch:ListMetrics`. After adding the inline policy, the same command listed the `disk_used_percent` metric with its dimensions — proof the agent was publishing.
- `aws cloudwatch get-metric-statistics` was used to read actual `disk_used_percent` datapoints (Average, period 60) for the dimensions `InstanceId`, `path=/`, `device=nvme0n1p1`, `fstype=xfs`. During this step there was confusion with a wrong instance ID in the dimension, which returns no datapoints — the instance ID in the command must be this instance's own ID.

Verified metric:

```text
Namespace:  CWAgent
Metric:     disk_used_percent
Dimensions: InstanceId, path=/, device=nvme0n1p1, fstype=xfs
Statistic:  Average
Period:     1 minute
Value seen: about 24 (percent)
```

## Step 5 — Create the alarm

Created the alarm:

```text
Assignment9-Disk-Utilization-Alarm
```

- **Metric:** `CWAgent` → `disk_used_percent` with dimensions `InstanceId`, `path=/`, `device=nvme0n1p1`, `fstype=xfs` — all four must match the published metric, otherwise the alarm watches a metric with no data.
- **Statistic / period:** Average over 1 minute, matching the agent's 60-second collection interval.
- **Threshold type:** Static — a fixed value set manually.
- **Condition:** Greater than **80**.
- **Notification:** when the alarm enters the **In alarm** state.

## Step 6 — Configure SNS notifications

The SNS topic from Assessment 8 was reused:

```text
Assignment8-CPU-Alerts
```

- Its email subscription was already confirmed, so no new confirmation was needed.
- The topic was attached as the alarm action for the In alarm state.
- One SNS topic can be used by many alarms; reusing it is enough because the task only needs the notification email to be delivered.

The email address itself is not written in these notes because the repository is public.

## Step 7 — Alarm triggers and email is verified

- During setup the alarm threshold was set to **10% by mistake** while the disk was at **24%** used.
- Because 24 is greater than 10, the alarm changed to **ALARM (In alarm)** state and the **ALARM email was received** through SNS.
- This proved the full chain works: agent publishes `disk_used_percent` → CloudWatch metric → alarm threshold breach → SNS publish → email delivered.
- The threshold was then **restored to Greater than 80**, the real task value, and with disk at about 24% the alarm returns to OK.

## Honest caveat — disk fill above 80% not tested

Genuinely filling the disk above 80% was **not tested** in this assessment — that step was declined, and the disk stayed around 24% used. So:

- **Proved:** agent installed and publishing, metric verified in CloudWatch, alarm created at Greater than 80, and the alarm → SNS → email path working (triggered at the 10% test threshold set by mistake).
- **Not proved:** the alarm firing because the real disk usage crossed 80%.

The final alarm threshold is Greater than 80 as the task asked.

## Commands used

Run inside the EC2 instance:

```bash
df -h
sudo yum install amazon-cloudwatch-agent -y
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl -m ec2 -a status
sudo vi /opt/aws/amazon-cloudwatch-agent/etc/config.json
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl -m ec2 -c file:/opt/aws/amazon-cloudwatch-agent/etc/config.json -a fetch-config -s
sudo tail -f /opt/aws/amazon-cloudwatch-agent/logs/amazon-cloudwatch-agent.log
aws sts get-caller-identity
aws cloudwatch list-metrics --namespace CWAgent --region ap-southeast-2
aws cloudwatch get-metric-statistics \
  --namespace CWAgent \
  --metric-name disk_used_percent \
  --dimensions Name=InstanceId,Value=<instance-id> Name=path,Value=/ Name=device,Value=nvme0n1p1 Name=fstype,Value=xfs \
  --start-time <start-time-utc> \
  --end-time <end-time-utc> \
  --period 60 \
  --statistics Average \
  --region ap-southeast-2
```

- `df -h` — show disk space per filesystem in human-readable size; showed `/` on `nvme0n1p1`, 8 GB total, 24% used.
- `sudo yum install amazon-cloudwatch-agent -y` — install the CloudWatch Agent package.
- `amazon-cloudwatch-agent-ctl -m ec2 -a status` — check whether the agent is running.
- `sudo vi .../config.json` — write the agent config file (full JSON in Agent config code above).
- `amazon-cloudwatch-agent-ctl ... -a fetch-config -s` — load the config file and start the agent with it.
- `sudo tail -f .../amazon-cloudwatch-agent.log` — watch the agent log live to confirm it is collecting and publishing without errors.
- `aws sts get-caller-identity` — show which IAM role the instance is using.
- `aws cloudwatch list-metrics --namespace CWAgent` — list metrics the agent has published; proves publishing is working.
- `aws cloudwatch get-metric-statistics ...` — read the actual `disk_used_percent` datapoints for this instance's disk dimensions, Average over 60-second periods. `<instance-id>` is this instance's own ID; a wrong instance ID returns no datapoints.

## Troubleshooting / notes

- **Wrong key name for SSH:** connecting first failed because the wrong key pair name/file was used. Using the correct key for this instance fixed the SSH connection.
- **Role and policy confusion:** it was not clear at first which role to attach and which policy does what. The instance wears the role `Assignment7-EC2-S3-Role`; `CloudWatchAgentServerPolicy` on that role is what allows the agent to publish metrics.
- **Metric not visible in the console:** the agent had just started and custom metrics take a few minutes to appear, and the metric is under the custom namespace `CWAgent`, not `AWS/EC2`. Verifying from the terminal with `list-metrics` was faster and clearer.
- **`ListMetrics` AccessDenied:** running `aws cloudwatch list-metrics` from inside the instance was denied because the role could publish metrics but not list them. Adding the small inline policy `CloudWatchListMetricsAccess` (only `cloudwatch:ListMetrics`) fixed it, and the listed `CWAgent` metrics proved the agent was publishing.
- **Wrong instance ID confusion:** `get-metric-statistics` with a wrong instance ID in the `InstanceId` dimension returns no datapoints, which looks like the metric is missing. The dimension value must be this instance's own ID, and all dimensions (`InstanceId`, `path`, `device`, `fstype`) must match the published metric.
- **Threshold set to 10% by mistake:** while disk was at 24%, a 10% threshold immediately put the alarm into ALARM state and sent the email. The threshold was restored to Greater than 80 afterwards. This accident proved the alarm-to-email path, but it is not the same as genuinely filling the disk above 80% (see Honest caveat).
- **No recording or screenshots for this assessment:** these notes are the record for Assessment 9; proof is described in words above.

## Proof

- `df -h` showed root filesystem `/` on `nvme0n1p1` (xfs), 8 GiB EBS volume, 20% used first and then 24% (1.9 GB of 8 GB).
- Agent status and log confirmed the CloudWatch Agent running with the written config.
- `aws cloudwatch list-metrics --namespace CWAgent` listed `disk_used_percent` after the inline policy fix — proof the agent was publishing.
- `get-metric-statistics` returned `disk_used_percent` datapoints (Average, 60-second period) for dimensions `InstanceId`, `path=/`, `device=nvme0n1p1`, `fstype=xfs`.
- Alarm `Assignment9-Disk-Utilization-Alarm` created: static, Greater than 80, Average, 1 minute, notify on In alarm through SNS topic `Assignment8-CPU-Alerts`.
- At the 10% threshold set by mistake, with disk at 24%, the alarm went to ALARM and the notification email was received; threshold then restored to 80.
- Genuine disk fill above 80% was not tested (see Honest caveat).

## Cleanup

- All assessment resources are being deleted after verification: the EC2 instance with its EBS volume, the alarm `Assignment9-Disk-Utilization-Alarm`, the SNS topic, and the IAM role/policies created for the assessments.
- A running EC2 instance charges hourly, so terminating it stops that charge. The alarm and SNS topic have no meaningful cost, but deleting everything together keeps the account clean.
