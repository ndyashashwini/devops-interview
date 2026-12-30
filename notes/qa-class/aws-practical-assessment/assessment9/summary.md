## What I did — simple

1. **Reused EC2** `Assignment7-CloudTrail-EC2` · t3.micro · root EBS volume 8 GiB
2. **Disk checked** `df -h` showed `/` on `nvme0n1p1` · xfs filesystem · 20% used first, then 24% used (1.9 GB of 8 GB)
3. **IAM role** `Assignment7-EC2-S3-Role` attached to the instance, with `CloudWatchAgentServerPolicy` and `CloudWatchReadOnlyAccess`
4. **CloudWatch Agent installed** with `sudo yum install amazon-cloudwatch-agent -y`
5. **Agent config** namespace `CWAgent` · disk `used_percent` for resource `/` · every 60 seconds · `InstanceId` dimension added automatically
6. **Agent started** with `fetch-config -s`, so it reads the config file and starts sending disk metrics to CloudWatch
7. **Metric verified** namespace `CWAgent` → `disk_used_percent` · dimensions `InstanceId`, `path=/`, `device=nvme0n1p1`, `fstype=xfs`
8. **Alarm** `Assignment9-Disk-Utilization-Alarm` · static · Greater than 80 · Average · 1 minute · notification for **In alarm** state
9. **SNS topic** reused `Assignment8-CPU-Alerts` · email subscription already confirmed
10. **Alarm/email path proved** the threshold was set to 10% by mistake while disk was at 24%, so the alarm went to ALARM and the email was received; then the threshold was restored to 80
11. **Honest caveat** genuinely filling the disk above 80% was not tested; the alarm-to-email path was proved at the 10% test threshold, and the final alarm threshold is 80
12. **Cleanup** all assessment resources are being deleted

## 🎤 1-minute speak

“Sir, in this assessment I created a CloudWatch alarm for disk utilisation. Disk used percentage is not a default EC2 metric, so I installed the CloudWatch Agent on my reused EC2 instance Assignment7-CloudTrail-EC2, a t3.micro with an 8 GiB root EBS volume. First I checked the disk with df -h; the root filesystem was on nvme0n1p1, xfs, and about 24 percent used. I attached the IAM role with the CloudWatchAgentServerPolicy so the agent can publish metrics. In the agent config I set the namespace to CWAgent and collected disk used_percent for the root path every 60 seconds, with the InstanceId dimension. Then I started the agent with fetch-config, and verified the disk_used_percent metric in CloudWatch with dimensions InstanceId, path, device and fstype. I created the alarm Assignment9-Disk-Utilization-Alarm with a static threshold greater than 80, Average over 1 minute, and reused the SNS topic Assignment8-CPU-Alerts with confirmed email subscription. During setup the threshold was set to 10 percent by mistake while disk was at 24 percent, so the alarm triggered and I received the ALARM email, which proved the alarm-to-SNS-to-email path. Then I restored the threshold to 80. I did not genuinely fill the disk above 80 percent, so that part was not tested.”

## If sir asks

- **Why is the CloudWatch Agent needed for disk?** EC2 default metrics like CPU come from outside the instance, but disk used percentage is inside the operating system. AWS cannot see how full the filesystem is, so the CloudWatch Agent running inside the instance collects it and publishes it to CloudWatch.
- **Which metric did you alarm on?** `disk_used_percent` in the `CWAgent` namespace, with dimensions `InstanceId`, `path=/`, `device=nvme0n1p1` and `fstype=xfs`, Average statistic, 1-minute period.
- **Why so many dimensions?** One instance can have many disks and mount paths. The dimensions say exactly which disk this metric belongs to — this instance, root path `/`, device `nvme0n1p1`, filesystem type xfs. The alarm must match all of them, otherwise it watches a different metric and shows no data.
- **What does `df -h` show?** Disk space per filesystem in human-readable size. It showed the root filesystem `/` on `nvme0n1p1`, 8 GB total, 1.9 GB used, 24% used.
- **Which IAM policy lets the agent publish?** `CloudWatchAgentServerPolicy` attached to the instance role `Assignment7-EC2-S3-Role`. Without it the agent cannot send metrics to CloudWatch.
- **What was the `ListMetrics` AccessDenied error?** When I ran `aws cloudwatch list-metrics` from inside the instance, the role did not have permission to list metrics, so it was denied. I added a small inline policy `CloudWatchListMetricsAccess` allowing only `cloudwatch:ListMetrics`. After that the command worked and showed the `CWAgent` metrics, which proved the agent was publishing. Publishing and listing are two different permissions.
- **Why was the metric not visible in the console at first?** The agent had only just started, metrics take a few minutes to appear, and the metric is under the custom namespace `CWAgent`, not `AWS/EC2`. Checking with `list-metrics` from the terminal confirmed the metric existed.
- **What does `fetch-config -s` do?** It tells the agent to read the config file I wrote and start (`-s`) with that configuration.
- **How often does the agent send disk metrics?** Every 60 seconds, as set by `metrics_collection_interval` in the config, so the alarm period of 1 minute matches the data coming in.
- **How was the alarm/email proved?** The threshold was set to 10% by mistake while the disk was at 24% used, so the alarm went into ALARM state and the SNS email was received. That proved the full path: metric → alarm → SNS → email. Then I restored the threshold to the task value, Greater than 80.
- **Did you fill the disk above 80%?** No, honestly that was not tested. The disk stayed around 24%. The alarm and email path was proved at the 10% test threshold, and the final alarm is set to Greater than 80 as the task asked.
- **Static threshold means what?** A fixed value I set myself — here, disk used percent greater than 80. The alarm compares every datapoint against this fixed number.
- **Why reuse the SNS topic?** `Assignment8-CPU-Alerts` already had a confirmed email subscription, so the same topic can send this alarm's email also. One topic can be used by many alarms.
- **Commands or code?** Terminal commands for the agent install and checks, plus two JSON files — the agent config and one small inline IAM policy. Full code is in the Detailed tab.
