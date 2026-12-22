# Agentic Engineering in Practice — What I Check After Tests Pass

[한국어](2026-12-07-agentic-engineering-context-verification-authority.md)

Seokhee Lee · Published December 7, 2026 · Updated December 22, 2026

For me, agentic engineering means giving an AI agent a task, a way to check its work, and limits on what it can use. I’m comfortable delegating implementation, testing, and deployment. I still choose the problem, decide what counts as done, and check who can authorize access to the data.

[HoYeon Lee’s post](https://lnkd.in/p/gp_qKNkm) got me thinking about where I draw those lines. Here’s how I’d apply them to an API for DLY, the product I’m building.

## What would I ask the agent to build?

Imagine an athlete returning from injury. My first question for the practitioner is “Which records do you look at when you decide which drills this athlete can join tomorrow?”

Suppose they switch between a set of measurements and a coach’s notes. I’d ask the agent to draft an API response that puts both in view. The practitioner can tell me which details belong together.

## How do I verify the agent’s work?

I’d run one return-to-play case through the API twice. The second pass is the one I care most about.

1. Start with fictional measurements and a coach’s note that says “No concerns.” Read the response.
2. Remove the note and run the same request again. Can I tell the difference between a coach reporting no concerns and a coach leaving no record?
3. Once the difference is clear, show both responses to a practitioner. Ask what else they’d need to decide which drills the athlete can join tomorrow.

Both requests could succeed. If I can’t spot the missing note, I’d send the example back for another pass before showing it to a customer.

## Who can authorize the use of athlete records?

A partner might hold the records. I still need to know who can approve their use for development or a demo. Until that’s clear, I’d stick to fictional examples.

I wrote about [which decisions I delegate to AI](2026-11-24-ai-capability-and-decision-authority-en.md) in an earlier essay. What do you still check yourself after an agent’s tests pass? I’d love to compare notes over coffee.
