# Why these industries and technologies?

Physiological data is what first drew me in. At home, I'm figuring out how to use the sleep records from my wearable. At practice, I'm curious about the measurements staff use to decide when an injured athlete can train again and how much they can do. That interest has led me to biomechanics datasets and game analysis.

I studied physical education and sports medicine, then spent two years in business development in sports tech and digital health. Both PHASE and DLY grew out of that experience.

## PHASE

It took me a while to get over jet lag after a trip to the US for DLY. Back home in Korea, I still schedule calls around working hours in the US. I expect that to happen with teams in other English-speaking countries, too. Time zones shape my day even when I haven't been on a plane.

I've long been interested in Quantified Self and biohacking. My wearable records my sleep, but I rarely open the app or check the website. I'm interested in what an agent could do with those records when I'm deciding when to sleep or how to adjust my routine.

With PHASE, I'm exploring how an agent could use my recent sleep and upcoming commitments to suggest ways to get my body clock back on track before I even have to ask. Say I get home from a work trip and have a call with a US team that evening. The agent might suggest a short nap before the call or keeping the evening clear so I can get ready for bed as soon as we hang up. I'd choose what fits that day.

## DLY

My interest in the day-to-day work of sports teams led me to DLY. I like watching athletes train and talking with the people who work alongside them. When an athlete is coming back from an injury, how do staff decide which parts of today's practice that athlete can join? I ask staff to walk me through a recent case. Which records did they pull up, and what did they compare? I'm using what I learn to design the DLY API so staff can review that evidence in the software their team already uses.

I [look to Terra API](2026-12-08-terra-api-dly-benchmark-en.html) as I build DLY. Our customers and their needs are different, but I’m looking at what I can learn from how Terra found its first customers, helped them integrate, and grew through partnerships.

## VECTOR

Take an athlete landing after a jump. With DLY, I'm interested in how staff use what they see to plan the athlete's next session. With VECTOR, I'm looking at how to build a dataset that pairs video of each landing with the ground reaction force a force plate measures at that instant. A researcher could then compare landings and see both the footage and the forces for each one.

When I talk with researchers, I ask which movements they're studying and what they can't tell from the data they already have. Those conversations help me figure out which footage and measurements to include in a biomechanics dataset and how to supply it to the teams that need it.

## FRAME

I also watch sports for fun. The same things that interest me about player movement in VECTOR catch my eye during a game. When a basketball player gets a wide-open shot from the corner, I want to see how their teammates moved to open up that space. I'm looking at how to overlay player positions on game footage so I can follow off-ball movement I missed on the broadcast.

I think that kind of context can help with betting decisions, too. If a baseball team changes its starting pitcher just before a game, which pitcher do the player projections assume? Which one do the sportsbook odds reflect? I'm designing the FRAME API so sports services can answer questions like these by checking the game footage and player stats alongside what changed at the time.
