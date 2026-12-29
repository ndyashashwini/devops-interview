## Architecture

![IAM + CloudTrail architecture](architecture.png)

**Flow:** IAM user with read-only EC2 policy + IAM role for EC2 with read-only S3 policy → CloudTrail trail enabled and logging to S3 → EC2 instance launched, role attached, instance stopped and started → every API call recorded → CloudTrail Event history shows `RunInstances`, `StopInstances` and `StartInstances`.

**Region:** Sydney `ap-southeast-2`

## Resources used

- **IAM user:** `assignment7-user` (no console password)
- **User policy:** `AmazonEC2ReadOnlyAccess` (AWS managed, attached directly to the user)
- **IAM group:** `Assignment7-Developers` — **not created**, see limitation below
- **IAM role:** `Assignment7-EC2-S3-Role`
- **Role trusted entity:** EC2
- **Role policy:** `AmazonS3ReadOnlyAccess` (AWS managed)
- **Role description:** Allows EC2 instances to access S3 resources with read-only permissions
- **CloudTrail trail:** `Assignment7-CloudTrail` (quick create, status Logging, auto-created S3 log bucket)
- **EC2 instance:** `Assignment7-CloudTrail-EC2`
- **AMI / type:** Amazon Linux 2023, t3.micro
- **Network:** Assignment-VPC public subnet
- **Security group:** `Assignment7-EC2-SG` — SSH 22 from My IP only
- **Commands:** none — AWS Console only

## Step 1 — Create IAM user

Created IAM user:

```text
assignment7-user
```

- No console password was set, so this user cannot sign in to the AWS Console.
- The user is an identity only; permissions come from attached policies.

## Step 2 — IAM group and policy attachment (limitation)

The task asked to create a group `Assignment7-Developers`, attach policies to the group, and manage the user through the group.

**What actually happened:** the User groups feature was not available in this account. Activating the advanced features asked for a paid upgrade, which was not done. So the group was **not created**.

**Alternative used:** the AWS managed policy below was attached **directly to the user**:

```text
AmazonEC2ReadOnlyAccess
```

This gives the same read-only EC2 permission, but it does **not** fully satisfy group management. In a normal account the correct way is:

1. Create group `Assignment7-Developers`.
2. Attach `AmazonEC2ReadOnlyAccess` to the group.
3. Add `assignment7-user` to the group.

Group-based management is better because one policy change applies to all users in the group together, instead of editing every user one by one.

## Managed policies used

No custom policy JSON was written in this assessment. Only AWS managed policies were used:

1. `AmazonEC2ReadOnlyAccess` — attached to the IAM user. Allows describing and viewing EC2 resources. It does not allow launching, stopping or terminating instances.
2. `AmazonS3ReadOnlyAccess` — attached to the IAM role. Allows listing S3 buckets and reading objects. It does not allow uploading, deleting or changing objects.

AWS managed policies are created and maintained by AWS. They are quick to attach, but for production, a custom least-privilege policy with only the needed actions and resources is better.

## Step 3 — Create IAM role for EC2

Created IAM role:

```text
Assignment7-EC2-S3-Role
```

- **Trusted entity:** EC2 — this is the trust policy part. It means the EC2 service is allowed to assume this role on behalf of an instance. No user can assume it directly.
- **Permission policy:** `AmazonS3ReadOnlyAccess`
- **Description:** Allows EC2 instances to access S3 resources with read-only permissions

A role has two parts:

1. **Trust policy** — who can assume the role (here: EC2).
2. **Permission policy** — what the role can do (here: read S3).

When the role is attached to an EC2 instance, AWS creates an **instance profile** and the instance receives temporary credentials automatically. No access keys are stored on the server.

## Step 4 — Enable CloudTrail

Created a trail using quick create:

```text
Assignment7-CloudTrail
```

- CloudTrail automatically created an S3 bucket to store the trail log files.
- Trail status: **Logging**.
- From this point, API activity in the account is recorded and delivered to the log bucket.
- The console **Event history** shows management events for the last 90 days without opening the log files.

CloudTrail answers: **who** made the API call, **what** action was called, **when**, and **from where**. It is an audit record, not a performance monitor — that is CloudWatch.

## Step 5 — Launch EC2 instance

Launched a new instance:

```text
Assignment7-CloudTrail-EC2
```

- **AMI:** Amazon Linux 2023
- **Instance type:** t3.micro
- **Network:** Assignment-VPC, public subnet
- **Security group:** `Assignment7-EC2-SG` with SSH 22 allowed from My IP only

**Issue faced:** the instance was launched **without an IAM instance profile**, so the role was not attached at launch time.

**Fix:** EC2 → select instance → Actions → Security → **Modify IAM role** → select `Assignment7-EC2-S3-Role` → Update IAM role.

The same Modify IAM role method was also used to attach the role to an existing EC2 instance earlier in the practical. A role can be attached or changed on a running instance; no relaunch is needed.

## Step 6 — Stop and start the instance

After the role was attached:

1. Instance state → **Stop instance** → instance stopped.
2. Instance state → **Start instance** → instance running again.

Stop/start is not terminate: the instance, its EBS root volume and its configuration remain. Only the running state changes, and the public IP can change after a stop/start.

## Step 7 — Identify API activities in CloudTrail

In CloudTrail → **Event history**, the following events were identified for the same instance on **29 Dec 2026** (IST):

| Time (IST) | Event name | Event source | Meaning |
|---|---|---|---|
| 15:00:08 | `RunInstances` | `ec2.amazonaws.com` | EC2 instance launched |
| 15:02:45 | `StopInstances` | `ec2.amazonaws.com` | EC2 instance stopped |
| 15:03:20 | `StartInstances` | `ec2.amazonaws.com` | EC2 instance started |

Other related events such as `AssociateIamInstanceProfile` also appear, which is the API call made when the IAM role was attached to the instance through Modify IAM role.

This proves the full chain: the actions done in the console were recorded as API calls with exact timestamps.

## CloudTrail event JSON structure

Opening one event shows a JSON record. The important fields are:

```json
{
  "eventVersion": "...",
  "userIdentity": {
    "type": "...",
    "principalId": "<redacted>",
    "accountId": "<redacted>"
  },
  "eventTime": "2026-12-29T...Z",
  "eventSource": "ec2.amazonaws.com",
  "eventName": "RunInstances",
  "awsRegion": "ap-southeast-2",
  "sourceIPAddress": "<redacted>",
  "userAgent": "...",
  "requestParameters": {
    "...": "what was requested"
  },
  "responseElements": {
    "...": "what AWS returned"
  },
  "eventID": "<redacted>",
  "eventType": "AwsApiCall",
  "managementEvent": true
}
```

- `eventName` — the API action, for example `RunInstances`.
- `eventSource` — the service that received the call, for example `ec2.amazonaws.com`.
- `eventTime` — when the call happened, stored in UTC.
- `userIdentity` — who made the call.
- `sourceIPAddress` — from where the call came.
- `requestParameters` / `responseElements` — the request sent and the response returned.
- `managementEvent: true` — this is a management-plane action, recorded by default.

Account ID, instance ID, IP addresses and event IDs are redacted in these notes and recordings because the repository is public.

## Troubleshooting / notes

- **User groups unavailable:** group creation was blocked by an account feature limitation and a paid-upgrade prompt. The upgrade was declined, the policy was attached directly to the user, and the limitation is stated honestly instead of claiming the group exists.
- **Instance launched without role:** fixed after launch with Modify IAM role. Lesson: select the IAM instance profile during launch under Advanced details, or attach it immediately after.
- **Events not visible immediately:** CloudTrail events can take some minutes to appear in Event history. Refresh after a short wait instead of repeating the action.
- **Stop vs terminate:** stop keeps the instance for later start; terminate deletes it. For this assessment stop/start was required, so terminate was not used.

## Result

- IAM user created with read-only EC2 policy attached directly (group part not completed due to account limitation).
- IAM role for EC2 created with read-only S3 policy and attached to EC2 through Modify IAM role.
- CloudTrail trail enabled and logging to S3.
- EC2 launched, stopped and started.
- API activities `RunInstances`, `StopInstances` and `StartInstances` identified in CloudTrail Event history with exact times.

## Cleanup note

- The EC2 instance was left **running** after the start step. Stop it when it is not needed for demo, because a running instance charges hourly.
- Keep the IAM user, role, CloudTrail trail and log bucket for sir to check. Trail logs in S3 have only small storage cost.
- Delete the trail and log bucket only after the assessment is fully checked, because deleting them removes the audit proof.
