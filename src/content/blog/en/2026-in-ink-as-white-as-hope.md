---
title: "2026: Let's close this wretched year, in ink as white as hope"
summary: Locking in on AI across the full stack, worrying about the widening junior-senior gap, surviving a year of Indonesian political rage bait, and still walking away proud of what I shipped.
publishedAt: '2026-12-31'
thumbnail: '/assets/retro_2026.webp'
thumbnailAlt: 'The words "in ink as white as hope." in large serif type above "CLOSING 2026" on a dark background'
thumbnailSource: 'Personal asset'
lang: EN
langInfo: EN
isMultiLang: false
---

At the end of [2025](/blog/en/2025-what-a-year/), I barely had three paragraphs in me. I left myself one quiet wish for 2026. I wanted harder challenges and a higher bar.

2026 gave me plenty of both, though none of it arrived peacefully. Calling it a wretched year sounds dramatic, yet between how fast software engineering shifted and how exhausting Indonesian politics became, the label fits. At the same time, I am walking out of December more satisfied with my own work than I have been in years. That split is why I borrowed a line from _Trails of Cold Steel_ and flipped its ending. Instead of finishing in ink black as despair, let's close this year in ink as white as hope.

## Locking in on AI and moving across the stack

AI moved fast enough this year that staying in my old comfort zone stopped making sense. Instead of watching updates from the sidelines, I pivoted and locked in.

For most of my career, people knew me as a frontend-leaning TypeScript engineer. In 2026, my work at AccelByte stretched across the whole stack. I built and operated an internal analytics platform in Go and React over PostgreSQL, AWS S3, and Athena, paired with scheduled Python and Kubernetes ingestion pipelines and an OAuth Streamable HTTP MCP server so internal teams could query live business data in Claude. I also worked across the desktop UI and Go gateway on Amazon Bedrock for our developer AI assistant. On top of that, I shipped Ask AccelByte with a bounded streaming proxy on the marketing site, co-architected our zero-dependency TypeScript SDK v2 across 23 service packages, and picked up Rust to ship features in AccelByte's agent-first CLI.

That same pace carried into my nights and weekends. I built [folio](https://github.com/anasalqoyyum/folio), a self-hosted Go, SQLite, and TypeScript artifact library with CLI and MCP publishing. I wrote [pi-durable-subagents](https://github.com/anasalqoyyum/pi-durable-subagents) for persistent background agent orchestration with SQLite recovery and Git worktree isolation, and [eco-bot](https://github.com/anasalqoyyum/eco-bot) to drive remote coding-agent threads from Slack across my machines. I also built [parabolica](https://github.com/anasalqoyyum/parabolica) in Rust for lossless local FLAC playback, and put a coding agent inside Final Fantasy XIV with [Pi Chat for FFXIV](/blog/en/pi-chat-for-ffxiv/) just to see if the plumbing would hold.

None of that happened because I suddenly became superhuman. Working seriously with coding agents lowered the cost of stepping into unfamiliar languages and systems, as long as I stayed strict about reading every diff and testing failure modes myself.

## The widening gap between junior and senior engineers

That exact speedup is also what scared me most this year.

Once you use coding agents every day, one pattern becomes hard to ignore. AI multiplies whatever foundation you already have. If you have spent years debugging production failures and reviewing messy code, an agent expands what one person can ship. You spot fragile abstractions early, and you notice when a passing test proves nothing.

If you are earlier in your career, the equation is much harsher. Entry-level tasks used to give juniors safe space to build technical instincts. Those are the exact tasks teams now hand to agents first. Junior hiring tightens while expectations for experienced engineers climb. Even when juniors do land a role, delegating code before building fundamentals makes it easy to ship working software without developing the judgment needed to verify it.

I kept returning to this problem on this blog, both in [A clear is not mastery](/blog/en/a-clear-is-not-mastery/) and in [Have we abstracted technology too much?](/blog/en/have-we-abstracted-technology-too-much/). Delegation separates producing an output from knowing whether that output is sound. Watching that _kesenjangan_, the gap between senior engineers who can steer agents and newcomers who never get the room to build those instincts, grow wider month after month has been unsettling. Making experienced engineers faster does not fix what happens when the training ground disappears underneath them.

## Getting rage-baited at home

Outside of work, being Indonesian in 2026 meant getting rage-baited by our own government on a near-daily schedule.

Someone on r/WkwkwkLand summed up [a year under Prabowo](https://www.reddit.com/r/WkwkwkLand/comments/1ysezyo/setahun_terakhir_bersama_prabodoh_subiantolol/) in a dark-humor Wrapped thread, and laughing along felt like the only sane coping mechanism left. Flagship programs like Makan Bergizi Gratis stumbled through budget scrutiny and food poisoning reports. Major legislation moved in a rush with little meaningful public participation. Both the Rupiah and IHSG ended up in a bad state while everyday living costs kept pressing down on ordinary people and headlines chased loud political spectacles.

I wrote earlier this year in [Some Things Just Take Time](/blog/en/some-things-just-take-time/) about how loud displays of activity get mistaken for real impact, in tech and in Indonesian politics alike. Living through the rest of 2026 only made that fatigue heavier. You try to focus on your work and build something durable, and every few days another policy blunder or tone-deaf remark drags your mood right back down.

## Trade-offs, quiet wins, and shipping a game

Even with all of that noise, I cannot call 2026 a bad year for me personally. I am satisfied with what I achieved.

Locking in had real costs. I sacrificed slower weekends and a few personal plans here and there to keep up at work and finish what I started. Pushing at that pace always takes something out of another part of your life, and I felt that trade-off more than once.

Still, those bets paid off in ways I am proud of. One highlight that still feels surreal is helping release a game this year as both Programmer and Game Designer. I will leave the title out here. People who follow what I do can figure it out themselves. Taking a game all the way to release is a different kind of grind from web apps and backend services. You have to care about mechanics, pacing, feel, and edge cases at the same time, then keep fixing bugs long after the early excitement fades. Shipping it to real players made the late nights worth it.

I also wrote more on this site than I had in years, and kept putting steady sessions into rhythm games until my Arcaea Potential climbed past old plateaus. Compared to my three-paragraph 2025 wrap-up, when I barely felt anything at all, 2026 at least felt alive.

## Into 2027

Here we are again on December 31. AI will keep accelerating, and the junior-senior gap will stay uncomfortable until the industry takes mentorship and fundamentals seriously again. I also have no illusion that Indonesian politics will suddenly turn calm next year.

What I can control is my own craft and where my attention goes. In 2027, I want to keep building full-stack AI systems and developer tools while staying honest about what runs underneath the speed. I also want to give more time back to the parts of life I set aside this year.

2026 was tiring and often absurd. It also showed me what happens when I commit to hard work and finish what I start. That is enough to close the year cleanly and take the next step.

Happy New Year, everyone. See you in 2027.
