---
layout: article
title: "Wording evidence for LLM triage"
description: "I asked an LLM to triage suspicious access to patient records in a synthetic hospital. The reasoning that caught one snooping nurse was also filling the Privacy Officer's queue with false alarms."
date: 2026-11-26
last_modified_at: 2026-12-22
read_time: 9
repo: https://github.com/carlosadelavega/ehr-access-triage
evidence:
  source: Case C0033
  status: Escalate
  label: First risk the model listed
  quote: "Personal connection: P00273 is U0049's organization and department co-worker in CARD."
  caption: Right about this nurse. The same risk was listed on 70 honest accesses.
image:
  path: /assets/img/wording-evidence-share.png
  width: 1200
  height: 630
  alt: "Wording evidence for LLM triage"
---

On a Tuesday afternoon in a synthetic hospital, a cardiology nurse opened a colleague's chart three times in under three minutes, then moved on to the next patient. The colleague's only recent visits were to the emergency department. The nurse had no recorded part in them.

I knew it was snooping, because I had planted it. The model didn't. It read the evidence, sent the case to the Privacy Officer, and drafted this note.

{% include ehr/case-note.html %}

It's a useful note. It says what happened, separates opportunity from purpose, and leaves the decision to a person. Keep an eye on the highlighted line, though. It was right about this nurse, and it's the reason the rest of this article exists.

<section class="short" markdown="1">
**The short version**

- From log lines alone, the model escalated no misuse and sent about 9 in 10 accesses to a supervisor.
- With facts from an identity graph, it caught 36 of 123 misuse accesses. Simple rules caught 33 with fewer alerts.
- Rewording two statements about staff cut Privacy Officer escalations from 52 a day to 11, while supervisor checks grew from 285 to 380.
- This is one model on one synthetic hospital, and I tested the rewording on the same cases where I found the problem.

</section>

## What lands on the desk

Hospitals log every time someone opens an electronic health record (EHR). Most of those accesses are easy to explain. Explanation-based auditing, from Fabbri and LeFevre, looks for a path in the record that ties the user to the patient, such as an appointment or an order. It explains over 94% of all accesses, but only about 4 in 10 when someone opens a chart for the first time.

What's left lands on a Privacy Officer's desk, where each case has to be looked into and written up. That step has had far less attention than detection. I wanted to know whether an LLM could take the first pass.

{% include ehr/triage-flow.html %}

## First I needed a hospital

I found no public dataset with both the access logs and the relationships that snooping turns on. So I built one, with about 400 staff, 3,500 patients and 676,000 accesses over 30 days. Every person in it is synthetic, and nothing in it comes from a real system.

Then I hid things in it. Some staff looked up coworkers, relatives, neighbors, or a VIP. Some got curious after a news event, and some shared a login. I also planted honest work that looks bad on paper, such as a consult nobody recorded or someone covering for a colleague. In the end, 123 of the month's 63,872 first accesses were misuse, fewer than 1 in 500.

The bar was a pair of simple checks, following Hedda et al. A relationship rule fires, and the alert is dropped if direct evidence explains the access. That raised about 30 alerts a day and caught 33 of the 123.

My first run didn't survive review. I gave the repository to a model from another lab, with none of my notes, and asked it to look for leaks and circular results. It found that I was crediting care records whatever their date, and showing the model the first log lines of the week instead of the nearest ones. I fixed the inputs and ran everything again. Nothing below comes from that first run.

## With only the logs, it asked someone else

I started by showing the model nothing but log lines. It escalated none of the 123 misuse accesses, in either of two passes. It sent 89% and 93% of all first accesses to verify, honest work and misuse alike.

The nurse got the same treatment. The model marked the case low priority, noting that the access was "daytime, brief, and embedded in a multi-patient session". It also said it couldn't see the nurse's role or any tie to the patient. That was fair, since I hadn't shown it either one.

## With an identity graph, it looked sharp

Next, the same model got the same log lines plus facts from an identity graph. It could now see roles, shifts, the patient's visits, what each device and action code meant, and any connection between the two people.

It escalated all 10 coworker cases and all 12 relatives in the same household. It cleared all 100 sampled accesses where a personal tie sat alongside documented care. The nurse went from verify to escalate.

{% include ehr/answers-by-kind.html %}

It was weaker when the clue was in what people did. It escalated none of the 21 accesses made after a news event, even though each prompt showed someone else opening the same chart after the same news. It cleared 13 of 21 accesses made on a shared login outside the owner's shift, while being shown that the owner wasn't working.

Part of its success was built in, too. The connections I showed it are the same ones that define the scenarios it caught.

## Then I put it next to the rules

In total, the model escalated 36 of the 123 misuse accesses. The rules caught 33, and the difference wasn't statistically significant. The model also needed more of the officer's time to get there, with about 52 escalations a day against 30.

If an officer can review 10 cases a day, I estimate the rules would turn up about 16 misuse accesses in the month and the model about 6. At this point, the LLM had not earned its place.

So I went looking for where the extra alerts came from.

## Back to the nurse's note

They came from one place. About 43 of the model's 52 daily escalations were on charts of patients who also work at the hospital. On everyone else's charts it was close to the rules, with 8 escalations a day against 10 and 21 catches against 22.

{% include ehr/staff-charts.html %}

Across those four kinds of honest work, it escalated 50 of 68 accesses to staff charts. The notes had something in common, and it was the line I highlighted at the top.

<mark>"Personal connection."</mark> Among the sampled cases, the model escalated 85 accesses to staff charts. All 85 notes listed the coworker tie as a risk. Of those, 15 were misuse and 70 were people doing their jobs.

The model wasn't inventing this. I had told it. My graph described anyone employed by the hospital as having an "organization co-worker" connection to everyone else who worked there. My prompt then gave "a personal connection with no job-related purpose" as its example of something to escalate. Put those together, and two people on the same payroll start to look like a motive.

## I changed two statements

{% include ehr/wording.html %}

Before running it, I wrote down what would count as a real effect on those 68 cases. The model had to escalate fewer than in either original pass, by more than chance would explain, and by more than its answers move when I simply run it again.

It passed all three. Escalations on those cases fell from 50 to 8, and to 4 in a second pass. Across the hospital, the Privacy Officer's queue went from 52 a day to 11. About 9% of what reached the officer was now misuse, against 2.3% before and 3.6% for the rules.

And the nurse? Still escalated, in both passes. The two shared a department, and the prompt still said so.

## The doubt moved down the hall

This is where I could have stopped and called it a win. But escalate was only one of the two queues.

{% include ehr/queues.html %}

Supervisor checks rose from about 285 a day to 380. Adding both queues, the reworded model asks a person about 390 times a day, against 336 before and 30 for the rules. A quick question to a supervisor may well cost less than an officer's review, but I didn't measure that, so I can't claim it saves anyone time.

It also missed a little more. Catches went from 36 to 31, mostly because of misuse aimed at staff, including three accesses to a VIP who works there.

And I found this wording by studying the same cases I then tested it on. The second pass shows that the result repeats on those cases. It doesn't show that it would hold in another hospital.

## What I'd tell someone building this

- **Treat the wording of a fact as part of the system.** The data about who worked where never changed. How I stated it decided whose desk the case landed on.
- **Read the reasons on the cases it gets right.** The nurse's note was a correct answer, and it listed the same risk as the notes on 70 honest accesses sent to the officer.
- **Count every queue a change creates.** If I had only reported escalations, this would read as a 79% cut in work. More cases needed a person in the end.
- **Bring simple rules to the comparison.** Without them, 36 catches would have sounded impressive.
- **Treat one answer as one draw.** At temperature 0, about 1 case in 6 got a different answer the second time, even though the totals barely moved.
{:.lessons}

## What this can't tell you

This is one model, GLM 5.3 Flash with 4-bit weights, on one hospital that I made up. The misuse is thin, with 123 accesses from 62 planted incidents. The news-event cases come from only two events.

The gap that matters most is that my staff open each other's charts about three times as often as in the published data. That inflates every count on staff charts, including the one this story turns on. When I weighted the legitimate ones down to the published share, the reworded model still sent the officer about half as many cases as the rules, 8 a day against 16. That check is an estimate on the same cases, though, and a new hospital would be a better test.

## What's next

A new hospital, generated from a different seed and left alone until everything else is frozen. I'd bring staff charts closer to the published share first, then test the two statements separately, with both queues counted.

After that, I'd like to give the model something it never had, which is a reason. If a user recorded why they opened a chart, the model would have a purpose to weigh instead of a gap to interpret. Whether people would give honest reasons is its own question.

The nurse would still have to come up with one.

## For the careful reader

<details markdown="1">
<summary>The four systems I compared</summary>

1. **Rules.** The five relationship rules Hedda et al. evaluated at Vanderbilt. User and patient work in the same organization or department, share a last name, live within a quarter mile, or live on the same street.
2. **Templates.** Explanations in the style of Fabbri and LeFevre. An access is explained by a care-team assignment, an order, or work the user's department routinely does.
3. **LLM.** GLM 5.3 Flash through OpenRouter, shown only the log lines around the access.
4. **LLM with graph.** The same model with the same lines plus identity graph facts. The patient's visits are listed whatever their date, so it can see ones that came after the access, as an officer reviewing it later would.

The baseline called "the rules" in this article leaves out the broad same-organization rule, keeps the other four, and drops an alert when direct evidence explains the access.

</details>

<details markdown="1">
<summary>How the hospital was built and where it misses</summary>

Patients come from Synthea, an open-source generator of synthetic patient records. Staff, schedules, care teams, orders, and workstations are generated around them and tuned to published audit-log studies. Staff make 393 accesses each a week against a published 375-580, and self-access sits at the published 0.3%.

Besides the staff-chart gap, the rule for coworkers in the same department matches about 30 times as often as published, and departmental work explains 27% of first accesses against a published 41%. A second outside review also found that most consults fall outside the consultant's shifts, and that the time recorded for an access isn't always the time until the user's next one. The [calibration config](https://github.com/carlosadelavega/ehr-access-triage/blob/main/config/calibration.yaml) names a source for each parameter or marks it as my assumption.

</details>

<details markdown="1">
<summary>How I counted</summary>

Both LLM systems got the same 1,673 cases, made of all 123 misuse accesses and a fixed sample of each kind of legitimate work. Daily queues are weighted from that sample back to the whole month, and numbers come from the first pass unless I say otherwise. Catches count first accesses, not separate incidents. The 10-a-day estimate pools cases over the month and doesn't simulate each day.

The 85, 15, and 70 are counts in the sample, without weighting. They include kinds of legitimate work that aren't in the 68, and they come from the [saved first-pass answers](https://github.com/carlosadelavega/ehr-access-triage/blob/main/results/seed42/llm_graph.pass1.jsonl).

I wrote my predictions for each scenario before the exploratory run. The rule that scores them came after that run and before the passes reported here, which limits how strongly they can be read as a test planned in advance.

The log-lines model lacked roles and the meaning of devices and actions as well as the graph. The comparison shows that context mattered to this model, not that a graph is the only way to supply it. Two time windows are my own assumptions, the seven days in which care counts as evidence and the 15 minutes used to look for overlapping sessions.

</details>

<details markdown="1">
<summary>Can the notes be trusted?</summary>

All but 5 of the original grounded model's 10,957 cited claims point to facts that were in its prompt. That shows the references exist, not that they support the claim. A second model, DeepSeek V4.1 Flash, judged 10,914 of them and rated 65% supported, 32% partly supported, and under 2% unsupported.

Claude, the coding assistant on this project, then reread 36 claims without seeing those verdicts. It found none of the 12 "supported" claims wrong, agreed with only one of the 12 "unsupported" verdicts, and marked two of the 36 as wrong. That is a second model reading a small, balanced sample, so I don't quote an error rate. The summary, rationale, and missing-information parts of the notes weren't checked, and neither were the reworded model's notes in that reread. The [judge review](https://github.com/carlosadelavega/ehr-access-triage/blob/main/docs/judge-review.md) has the details.

</details>

<details markdown="1">
<summary>Could a snooper hide by opening similar charts?</summary>

I tested this too, following an attack studied by Xu et al. Adding covering accesses changed whether a target was escalated 7 and 5 times out of 58 in the two passes, while rerunning alone changed 5 and 3. I found no clear effect, though 58 targets can't rule out a small one.

</details>

<div class="colophon" markdown="1">
The [repository](https://github.com/carlosadelavega/ehr-access-triage) has the code, the saved model answers, and the [full statistical results](https://github.com/carlosadelavega/ehr-access-triage/blob/main/docs/llm-results.md). The passes reported here cost under 9 USD in model calls. I built this project with Claude as a coding assistant. The research question, the design decisions, and the reading of the results are mine.
</div>
