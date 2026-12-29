## What I did — simple

1. **Reused EC2** `Assignment7-CloudTrail-EC2` · t3.micro · 2 vCPU · basic monitoring (5 minutes)
2. **Security group** `Assignment7-EC2-SG` · key pair `assignment-key`
3. **Metric** CloudWatch `AWS/EC2` → `CPUUtilization` · Average · 5 minutes · dimension `InstanceId`
4. **Alarm** `Assignment8-High-CPU-Alarm` · static · Greater than 80 · 1 out of 1 datapoints
5. **Missing data** treated as missing · notification only for **In alarm** state
6. **SNS topic** `Assignment8-CPU-Alerts` · email subscription confirmed
7. **CPU load** SSH from Mac → two `yes > /dev/null &` processes, one for each vCPU
8. **First try** load was too short, 5-minute average did not cross 80, so alarm stayed OK and no email came — that was correct behaviour
9. **Final try** load kept for 6 minutes, `top` showed both vCPUs at about 98–99%
10. **Proof** alarm changed OK → In alarm, SNS action executed, ALARM email received with alarm details
11. **Cleanup** load stopped with `killall yes`

## 🎤 1-minute speak

“Sir, in this assessment I created a CloudWatch alarm for high CPU utilisation. I reused my EC2 instance Assignment7-CloudTrail-EC2, which is a t3.micro with 2 vCPUs and basic monitoring, so CloudWatch gets one CPU datapoint every 5 minutes. I selected the AWS/EC2 CPUUtilization metric with Average statistic and 5-minute period for that instance, and created the alarm Assignment8-High-CPU-Alarm with a static threshold, Greater than 80, for 1 out of 1 datapoints. For notification I created the SNS topic Assignment8-CPU-Alerts and confirmed the email subscription. Then I connected to the instance by SSH from my Mac and generated CPU load with two yes processes, one for each vCPU. The first time the load was too short, so the 5-minute average did not cross 80 and no email came, which was correct. Then I kept the load for 6 minutes, top showed both vCPUs at about 98 to 99 percent, the alarm changed from OK to In alarm, the SNS action executed, and I received the ALARM email. Finally I stopped the load with killall yes.”

## If sir asks

- **Basic monitoring vs detailed monitoring?** Basic monitoring sends EC2 metrics to CloudWatch every 5 minutes and is free. Detailed monitoring sends metrics every 1 minute and is charged. I used basic monitoring, so my alarm period was 5 minutes.
- **Why did you keep the load for 6 minutes?** Because basic monitoring gives one datapoint every 5 minutes, and the alarm checks the Average of that 5-minute period. The load must stay high for the full period so the average crosses 80. Keeping it for 6 minutes covers one full 5-minute datapoint safely.
- **Why did no email come the first time?** The first load was stopped too early. The 5-minute average CPU stayed below 80, so the alarm correctly stayed in OK state. SNS sends the notification only when the alarm changes to In alarm, so no email was the correct result, not a failure.
- **Why two `yes` processes?** The t3.micro has 2 vCPUs. One `yes` process loads only one vCPU, so total CPU would stay near 50%. Two processes load both vCPUs, taking total CPU close to 100%.
- **What does `yes > /dev/null &` do?** `yes` prints the letter y continuously in a loop, which keeps the CPU busy. `> /dev/null` throws the output away so the screen is not flooded, and `&` runs it in the background.
- **How did you stop the load?** With `killall yes`, which kills all running `yes` processes.
- **What is a datapoint?** One metric value for one period. Here, 1 datapoint means one 5-minute Average CPU value. The alarm condition was 1 out of 1 datapoints greater than 80.
- **What does “missing data treated as missing” mean?** If CloudWatch gets no datapoint for a period, the alarm does not treat it as good or bad; it keeps waiting for real data. At the start the alarm showed Insufficient data, which is normal until the first datapoints arrive.
- **Why confirm the SNS email subscription?** SNS sends a confirmation email first. Until the subscription is confirmed, SNS will not send alarm notifications to that email address.
- **Static threshold means what?** A fixed value I set myself — here, CPU greater than 80%. The alarm compares every datapoint against this fixed number.
- **Alarm states?** OK means the metric is within the threshold, In alarm means the threshold is breached, and Insufficient data means CloudWatch does not have enough datapoints yet to decide.
- **Why notification only for In alarm?** The task was to get an email when CPU crosses 80. Notifying on OK as well would send extra emails every time CPU comes back to normal.
- **Commands or code?** No code and no policy JSON. AWS Console for CloudWatch, alarm and SNS, plus terminal commands for SSH and CPU load.
