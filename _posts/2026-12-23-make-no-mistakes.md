---
layout: article
title: "You are a world-class prompt engineer. Make no mistakes."
description: "Prompting lessons from Anthropic, Lauren Tan, and xQc yelling at his agents"
date: 2026-12-23
read_time: 3
evidence:
  source: A reused prompt
  status: Before
  label: What a lot of us still paste in
  quote: CRITICAL. You MUST. Double check everything. Make no mistakes.
  caption: Give it a test to pass, too.
image:
  path: /assets/img/make-no-mistakes-share.png
  width: 1200
  height: 630
  alt: "You are a world-class prompt engineer. Make no mistakes."
---

> "generational prompter"
>
> Lauren Tan, sharing a clip of xQc talking to his AI agents

## Zero lines of code, maximum yelling

This month xQc, a streamer with no coding background, started making video games by yelling at AI agents. He announced the plan as ["Zero knowledge, Zero lines of code"](https://www.netinfluencer.com/xqc-vibe-coding-live-show-ai-companies-join-stream/) and called his method rage prompting. A clip of it passed 12 million views on X.

I wouldn't copy his setup (or his token bill). But watch what's missing: he doesn't open by telling the AI it's a senior game architect with 20 years of experience. [He talks, looks at what came back, and says what's wrong with it](https://www.datacamp.com/blog/lessons-from-xqc-vibe-coding-sessions).

Meanwhile, a lot of us are still pasting in prompts that read like a hostage note. `CRITICAL. You MUST. Double check everything. Make no mistakes.`

## Delete the pep talk

Anthropic cut [more than 80% of Claude Code's system prompt](https://claude.dev/blog/unhobbling-agent-harnesses/) for Opus 5 and Fable 5 and measured no loss on its coding tests. Their engineer Lance Martin calls the post *Unhobbling agent harnesses*. A harness is everything wrapped around the model, meaning the rules, tools, and checks.

Many of those rules were written for older, weaker models. Now they mostly cost money.

{% include prompting/cost.html %}

The re-check and the reviewer bought no better performance. Cutting is only half of it, though. The same post says to <mark>give the model your goal, your reasons, and what finished looks like</mark>. Keep the approvals and hard limits that protect people.

If the deleted rules were really background knowledge, give them a home instead. Jake Van Clief has people hooked on [organizing that in plain folders](https://github.com/RinDig/Interpretable-Context-Methodology) and leaving context breadcrumbs for their agents to pick up when needed.

## Then ask for something ridiculous

Less instruction doesn't mean a smaller ask. Lauren Tan, an engineer who works on Grok, went viral for saying prompts should [feel a little delusional](https://www.mindstudio.ai/blog/delusional-prompting-ai-agents). Her examples include making something 100x faster, or deleting half a codebase without breaking anything.

Nobody expects the full 100x. A huge target pushes the agent to rethink the design instead of polishing one slow line.

{% include prompting/loop.html %}

The catch is that [<mark>something <em>other</em> than the agent has to check the result</mark>](https://daily.dev/posts/delusional-prompting-works-but-only-if-something-checks-the-agent-yghfpi5tp). In one benchmark going around, a claimed 13.7x speedup came out to 2.8x on a fair rerun. Still a win, just a smaller one.

## Try this today

Take the prompt you reuse most and delete the pep talk. Then, add one line saying **why** you want the thing (so the agent can fill in what a person would pick up instinctively), and one saying **how** you'll know it's done (so it can tell whether it actually got there).

{% include prompting/before-after.html %}

You can still type "make no mistakes" if it makes you feel better. <mark>Just give it a test to pass, too.</mark>

## Sources

- [Lance Martin, Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/)
- [Net Influencer on xQc's streams](https://www.netinfluencer.com/xqc-vibe-coding-live-show-ai-companies-join-stream/)
- [DataCamp on xQc's vibe coding sessions](https://www.datacamp.com/blog/lessons-from-xqc-vibe-coding-sessions)
- [MindStudio on delusional prompting](https://www.mindstudio.ai/blog/delusional-prompting-ai-agents)
- [daily.dev on checking the agent's work](https://daily.dev/posts/delusional-prompting-works-but-only-if-something-checks-the-agent-yghfpi5tp)
- [Jake Van Clief's folder method](https://github.com/RinDig/Interpretable-Context-Methodology)
