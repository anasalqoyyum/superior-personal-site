---
title: 'Have we abstracted technology too much?'
summary: 'Modern software hides complexity so well that everyday use rarely teaches how computers work, and AI agents push that gap further.'
publishedAt: '2026-12-01'
thumbnail: '/assets/have-we-abstracted-technology-too-much-cover.webp'
thumbnailAlt: 'The title "Have we abstracted technology too much?" and its subtitle in sans-serif type on a dark background'
thumbnailSource: 'Personal asset'
lang: EN
langInfo: EN | ID
isMultiLang: true
---

As a software engineer, I sometimes feel that we have abstracted too much. Modern hardware and software, especially tightly integrated ecosystems like Apple's, behave almost like magic from an ordinary user's perspective. A laptop unlocks because a watch is nearby, a file moves between devices with a tap, and nobody has to think about what happened underneath.

In engineering terms, that is an impressive achievement, and I enjoy it as much as anyone. Still, I keep wondering about the indirect consequences. Lately I have noticed younger people struggling with basic computer concepts I once assumed would become common knowledge. I used to hear "iPad kids" as a joke about screen time. Now I wonder if it describes something quieter, growing up comfortable consuming technology without knowing how to operate it outside predefined workflows.

Growing up surrounded by devices does not mean growing up understanding them.

## A screenshot of a document

A while ago, a middle school student sent me her assignment to print. Instead of a document file, she sent a screenshot of a Scribd preview.

The conversation went roughly like this:

> "Am I supposed to print this?"
>
> "Yes."
>
> "You do know it will be blurry since it's a photo?"
>
> "Yes, that's fine."

Missing the right way to prepare a file is an ordinary gap. What disappointed me was that even after hearing the page would print blurry, she seemed fine leaving it that way.

Instead of printing it, I asked her to redo how she prepared the assignment:

> "I don't care how you do your assignment, but please learn how to properly print your assignment by downloading it through Scribd or rewriting it in Word or even Google Docs. I don't mind."

I had no interest in forcing a particular app. I wanted her to see that she could get a better result and that output quality matters.

Looking back, a few habits overlapped in that moment. Knowing how a screenshot differs from a document is basic technical literacy. Realizing a preview screen is a dead end and finding another route to the same text is problem-solving. Caring enough about the finished page to fix it once someone points out a flaw is quality awareness.

I do not know why she took the screenshot, and one exchange proves nothing about an entire generation. It stayed with me anyway because I keep seeing similar habits elsewhere.

## When free software meets app-store habits

I see another version of this on social media whenever people look for free software. Someone recommends an open-source tool and points them to its GitHub Releases page, and soon replies appear:

> "I can't find it."
>
> "Just give me the exe."

GitHub's interface can be confusing if you do not write code. Accessible installers are worth building, and there is nothing wrong with a beginner asking which file fits their computer. Open-source software can also be commercial, funded by companies that provide polished distribution and support.

What feels ironic is seeking out free software maintained by one developer in their spare time, then expecting the one-click packaging and instant help of a commercial app store. An open-source license grants freedoms to use, inspect, and modify code. It does not promise free personal support or commercial packaging.

There is also something useful inside that small bit of friction. Navigating GitHub Releases exposes non-programmers to software versions, release notes, the difference between source code and executables, operating system and CPU architecture compatibility, and compressed archives. Asking for help with unfamiliar terms is reasonable. Expecting a volunteer to remove every inconvenience so you never have to learn them is another matter.

## Abstraction and opacity

As a developer, I rely on abstraction every day. When I write TypeScript or Go, I rarely think about kernel calls or memory pages. Nobody should need to understand printer drivers just to print homework.

The distinction I care about is between abstraction and opacity. Good abstraction hides unnecessary detail while still letting people form a useful mental model, enough to inspect, troubleshoot, and adapt when something goes off script. Opaque systems optimize for tapping the right button without showing what that button does. Everything works until a task steps outside the preset path.

I do not think older technology was better because it was harder to use. Fighting broken drivers was frustrating, and bad UX is not a teaching method. Good UX saves real time. My concern is letting convenience slide into opacity without noticing what disappeared along with the friction.

## What used to happen by accident

Earlier generations of computer users were not automatically more capable. Everyday tasks forced contact with how machines worked: choosing folders, recognizing file extensions, distinguishing local storage from remote storage, telling document formats apart from images, unpacking installers, reading error messages, and searching documentation when something broke.

Modern workflows smoothed those moments away. Files live inside apps, cloud sync blurs where data sits, and updates run silently. That is a real win for usability, yet it quietly removed the incidental learning that used to come bundled with using a computer.

Being fluent with a phone is digital familiarity. Knowing how files, formats, and systems behave is technological literacy. If everyday use no longer teaches those concepts by accident, we probably need to teach them on purpose.

## Delegating the steps to AI agents

AI agents add another layer on top of this. Over the decades, computing has moved from typing explicit commands in a terminal, to manipulating objects in graphical interfaces, to tapping predefined actions in mobile apps, and now to describing desired outcomes to an agent.

Return to that Scribd assignment. Soon a student could ask an agent to prepare and print the document. The page would come out sharp, while the student never learns what a document format, page layout, or resolution is.

I see the same risk in software engineering. Developers can ask an agent to generate working applications without understanding the systems underneath. When everything runs cleanly, the speed feels great. When something breaks quietly, you find out how much of it you can reason about.

Delegation separates four different skills: performing a task, delegating it, understanding it, and evaluating whether it was done well. Being able to delegate does not guarantee the ability to evaluate. When you stop touching the underlying steps, spotting subtle mistakes gets much harder.

AI is not harmful to learning by default. Used as a patient tutor that explains concepts and answers follow-up questions, it can make technology more approachable than ever. Used mainly to skip the work, it risks widening the gap between people who can inspect an output and people who can only accept whatever comes back.

## Teaching for autonomy

None of this is an argument for making technology clunky again. What needs to catch up is how we teach.

Instead of training students only on clicks inside one specific app, or assuming they already know enough because they grew up with screens, education should emphasize transferable concepts: files and formats, local versus cloud storage, reading errors, troubleshooting, verifying outputs, and caring about quality. Leaving room for curiosity and small experiments helps people stay steady when an interface changes.

Not everyone needs to become a software engineer. Technological literacy matters for future work, and it matters just as much for autonomy. When daily life depends on digital systems, people need enough understanding to work outside familiar workflows and keep meaningful control over the tools they rely on.

I still want us to build technology that people do not need to understand just to use, while making sure they have the education and room to understand it when it counts. Perhaps we have not abstracted technology too much after all. Perhaps we simply have not adapted how we teach to a world where understanding a tool is no longer required to use it.
