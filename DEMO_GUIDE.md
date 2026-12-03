# Two Possible Futures — recording and submission guide

Live article: https://pndo06.github.io/FinalProject/
Public source: https://github.com/pndo06/FinalProject

## Before recording

Opening frame: **Two Possible Futures**; **Phuong Do · Saketh Birru** (names supplied by the team); **https://pndo06.github.io/FinalProject/**. Confirm the complete team roster before recording: these are the only names supplied explicitly; do not omit another team member. Randall Bassig has not been added to the credits without confirmation.

Use the published website at 1440 × 900 or 1280 × 800, browser zoom 100%. Refresh to start with Shanghai, 2100, and all three scenarios. Close the air-quality and data details. Keep the browser text sharp and narration clear. The timed outline below targets **110 seconds**, approximately 250 spoken words at a comfortable pace with short pauses. Time a practice read; the actual exported video must remain below 120 seconds. The timestamps are an editing plan, not a measured recording.

Official instructions: https://dsc106.com/projects/final_project/ and https://dsc106.com/projects/video_guide/ . The current page lists the demo as 7%, final deliverables as 9%, and showcase as 9% of the course grade. Demo deadline: December 2, 2026, 11:59pm; final deliverables: December 9, 2026, 11:59pm, without slip days. Verify your section’s assigned showcase session separately.

## Exact narration and on-screen actions

| Time | What to say | What to show and do |
|---|---|---|
| 0:00–0:09 | “How different could the same city feel under two climate futures? We’re exploring that question in Two Possible Futures.” | Initial title frame with the title, all confirmed team names, and URL. Transition to the published page’s opening question. |
| 0:09–0:24 | “For people trying to understand climate change locally, a global average leaves out regional differences. Our interactive article lets you hold the place and year constant and compare emissions pathways, instead of relying on one static headline.” | Briefly show the opening context, then scroll so the line chart and scenario controls fill the screen. Leave Shanghai selected. |
| 0:24–0:40 | “The lines show annual average temperature near Shanghai. Position shows year and temperature; color and line style distinguish low, intermediate, and high emissions. We use World Bank climate-grid projections, not neighborhood forecasts.” | Point once to each axis and the solid/dashed/dotted legend buttons. Hover or tap near the middle of the plot to show exact values. |
| 0:40–0:57 | “Move through time and the pathways separate. Hiding the intermediate line helps isolate the contrast without changing the scale. The year slider updates the exact values and the linked city comparison, so the same question stays connected across views.” | Hide Moderate, use the slider’s Home key and then End to move from 2015 to 2100. Restore Moderate. Avoid moving across the plot afterward, because hovering changes the inspected year. |
| 0:57–1:17 | “But hotter places and bigger temperature changes are different questions. These bars compare change from each city and scenario’s modeled twenty-fifteen to twenty-thirty-four average. The scale is shared, and selecting Reykjavík updates the line chart. A colder starting climate still experiences warming.” | Scroll to the grouped bars at 2100. Focus or hover the Reykjavík high bar to show its calculation, then click it or press Enter. Briefly scroll up to confirm the location changed, then select Shanghai again. |
| 1:17–1:36 | “Our Two Possible Futures readout holds Shanghai and twenty-one hundred constant: eighteen point six six degrees under low emissions, versus twenty-two point two three under high emissions. That’s a three point five seven degree difference between these scenario medians, not warming above preindustrial levels.” | Set Shanghai and slider End/2100; scroll to the readout. Keep both low and high scenarios active. Highlight the two temperatures and calculated difference with the pointer, without selecting text. |
| 1:36–1:50 | “Averaging the final twenty years gives a three point zero three degree gap near Shanghai. The lines reveal divergence, while the bars separate starting climate from change. Different places, substantial warming, and a pathway that matters.” | Show the shaded 2081–2100 annotation, then finish on the conclusion. End by 1:50 to leave a ten-second safety buffer. |

The low/high numbers are **annual 2100 values**; the 3.03 °C conclusion uses **2081–2100 averages**. Do not interchange them. The bars use a **modeled, scenario-specific 2015–2034 reference**, not preindustrial warming. The original global series is retained but unverified and should not be the basis of the narrated scientific claims. PM2.5 is a separate particle-pollution measurement; it does not determine a city's SSP temperature projection.

If the geographic round trip feels rushed, click Reykjavík and say that it updates the line chart, then return directly to Shanghai using the temperature selector. Cut navigation pauses during editing. The interesting content is the same-place contrast and absolute-temperature-versus-change distinction, not a tour of every interface feature. The preserved PM2.5/map view need not appear in the two-minute climate story.

## Record, upload, and integrate

1. Practice the narration aloud against the actual website. Check audio clarity and text legibility. Keep the pointer still except when directing attention or interacting.
2. Record and export an MP4 with clear narration. Verify the final duration is at most 120 seconds; aim for 110. Review it once without assuming the viewer has read the page.
3. Upload to YouTube as **Public**, with an appropriate title. Follow the course’s instruction about the YouTube Kids option. Test the watch URL signed out.
4. In `index.html`, find `<section id="video">`. Replace its single pending-video paragraph with an ordinary link such as `<p><a href="ACTUAL_PUBLIC_YOUTUBE_WATCH_URL">Watch our narrated demonstration (under 2 minutes)</a></p>`, substituting the real URL. No URL is present in this guide because no video has been uploaded.
5. Commit and push that small change to the existing main branch. Wait for Pages, open the live video link, and submit the requested URL(s) to Gradescope. No video has been recorded, uploaded, or submitted by the coding agent.

## Unscripted showcase outline — nine minutes total

Use these as cue points, not a script to read. Every actual team member must speak. Split the first five minutes across the confirmed roster; with three people, give one person the pitch/data, one the first plot, and one the comparison/takeaway. With two confirmed speakers, split those segments but confirm the official team roster before assigning the final plan.

- **0:00–0:45 — Pitch:** same place, same year, different pathway; why local climate context matters. Ask the audience which city they would explore first.
- **0:45–1:20 — Data choice:** comparable World Bank annual mean temperature grid cells, three SSPs, 2015–2100. Explain that the ensemble median is conditional and the grid is not a neighborhood forecast. Mention why the unverified global file is outside the findings.
- **1:20–3:05 — First visualization:** continuous line marks; horizontal year, vertical absolute °C; scenario color plus redundant solid/dashed/dotted strokes; fixed city scale. Demonstrate a scenario toggle, year inspection, tooltip, and city selector. First-plot takeaway: Shanghai’s modeled pathways separate, with a 3.57 °C low/high difference in 2100 and a 3.03 °C gap averaged over 2081–2100.
- **3:05–4:15 — Complementary comparison:** bar length/position encodes temperature change from each scenario’s own 2015–2034 mean. All groups share a zero and scale. Ask why Reykjavík can be cooler while still warming. Select a bar to show coordination.
- **4:15–5:00 — Takeaway and design challenge:** absolute heat differs from change; pathway differences matter. Explain the challenge of consistent baselines and separating air pollution from climate scenarios. Show the concise source/uncertainty notes if asked.
- **5:00–9:00 — Audience exploration/questions (at least four minutes):** invite someone to choose a city, year, and scenario; ask them to read a bar’s calculation, compare low/high pathways, and distinguish annual from late-century values. Invite questions about the reference period, ensemble medians, grid resolution, or the separate PM2.5 view. Keep the live site available throughout.

Check the official assignment sheet for your team's section/date/session. Individual attendance and delivery cannot be verified by website testing. Do not read the demo narration during the showcase.
