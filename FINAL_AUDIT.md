# Final project audit — December 2, 2026

Official rubric: https://dsc106.com/projects/final_project/ . Video guidance: https://dsc106.com/projects/video_guide/ . Course website: https://dsc106.com/ . Source eligibility context: https://dsc106.com/projects/project3/ (CMIP6 is listed). The city series is a World Bank processed CMIP6 subset; the separately preserved PM2.5 view is supporting context.

## Scope and starting state

Built on `pndo06/FinalProject`, main branch, after fetching and fast-forwarding to teammate Phuong Do’s December 2 commit `af4de02` (“city map added”). No shared history was rewritten. The existing D3 line chart, three SSPs, scenario toggles, slider, hover/tap values, sourced city selector, PM2.5 chart, data files, extraction script, and map were retained. No replacement repository, framework, build process, or new runtime dependency was introduced. The only new chart answers the complementary question of temperature **change** across cities; the first chart continues to show absolute temperature over time.

No proposal or additional staff-feedback document was available in the inspected repository/materials. The supplied feedback about geographic comparison guided the changes; no additional staff endorsement or feedback is claimed.

## Initial audit used to prioritize implementation

This baseline assessment came from the existing code, data, history, and public deployment. “Satisfactory” and “Excellent” below are design judgments, not official grades.

| Criterion | Initial condition | Priority |
|---|---|---|
| Public page/repository/video (1) | Existing public Pages/repository; no video link | Preserve deployment; prepare integration location |
| Hook (1) | General global-temperature title, mixed local-air-quality introduction | Sharpen the research question |
| Storytelling (3) | Basic explanatory/prototype text; unrelated pollutant and climate views; below Excellent | Build connected context, complication, exploration, conclusion |
| Encodings (3) | Suitable line and PM2.5 bar marks; labels/dash patterns; Satisfactory candidate | Shared city scales and complementary change encoding |
| Interaction (3) | Year/scenario/location controls present; map listened for an event the selector did not emit | Fix linkage, add keyboard map/bar selection and linked comparison |
| Annotations (1) | No finding-specific temperature annotation | Calculate and annotate late-century gap |
| Takeaway (2) | Conclusion concerned pollution; no numerical climate synthesis | Derive a climate finding from sourced records |
| Laptop viewing (1) | Basic readable white page; long prototype sections and tall plot | Tighten chart height and reading order; browser test |
| Video URL/length (1) | No recorded/uploaded video | Team action required |
| Video explanation (2) | No recorded video | Prepare insight-focused narration/actions |
| Video takeaway (2) | No recorded video | Prepare a numeric, visually explained ending |
| Creativity (+1) | Geographic exploration existed but no focused creative comparison | Same-place, same-year low/high scenario comparison |

## Final audit

Estimated points are an assessment of the implemented design, subject to instructor judgment. No points are awarded here for an unrecorded video. The website-only rows total **14 possible points**; the combined accessibility/video row and video-specific rows account for the remaining **6**. This is not a prediction of a guaranteed course grade.

| Rubric Criterion | Maximum Points | Estimated Points | Status | Evidence | Remaining Action |
|---|---:|---:|---|---|---|
| Public webpage, repository, linked video | 1 | 0 pending video | Partially verified; integration ready | Public repository, existing Pages URL, top-level D3 source, actual `#video` section | Add and test the real public YouTube link |
| Opening hook | 1 | 1 | Implemented | “How do temperature projections differ by city and emissions scenario?” | None for website |
| Storytelling | 3 | 3 candidate | Excellent candidate; subjective | Climate context → city differences and absolute temperature versus change → exploration → numerical conclusion; personal city choice and same-place surprise | Practice an unfamiliar-reader walkthrough |
| Visual encodings | 3 | 3 candidate | Excellent candidate; subjective | Chronological lines, redundant scenario strokes/colors, fixed city temperature scale; grouped bars use length/position, shared zero/domain, explicit units/reference and direct scenario labels | None identified in tested laptop layouts |
| Interaction | 3 | 3 candidate | Excellent candidate; tested states | City/scenario/year linked across both climate views; hover/tap, keyboard slider, focusable bars/map; exact same-place differences and independent failure handling | Other browsers/accessibility devices not exhaustively tested |
| Annotations | 1 | 1 | Implemented and calculation checked | Shaded 2081–2100 window; city-specific computed gap; full annual subtraction on bar hover/focus | None |
| Takeaways | 2 | 2 | Implemented and calculation checked | Shanghai late-century high-minus-low 3.03 °C; high-pathway changes 2.48–3.79 °C across these grid cells; explains why lines and bars reveal the finding | None |
| Viewing experience | 1 | 1 | Laptop layouts tested | 1280×800 and 1440×900; readable labels and no page overflow; narrow-screen chart scroll contained | Check the exported video remains sharp |
| Video URL and length | 1 | 0 pending | Not completed | No fake URL/embed; integration instructions in DEMO_GUIDE.md | Record, upload Public, confirm ≤120 seconds |
| Video explanation | 2 | 0 pending | Script prepared, video absent | Timed narration demonstrates encodings, linked controls, geographic contrast and design challenge | Record the actual website walkthrough |
| Video takeaway | 2 | 0 pending | Script prepared, video absent | Closing distinguishes annual 3.57 °C gap from late-century 3.03 °C gap and explains visual effectiveness | Deliver the closing in the final video |
| Creativity/originality bonus | +1 | 0–1 discretionary | Candidate, not awarded | low/high scenario comparison holds place/year constant and quantifies conditional low/high contrast; it strengthens the same-place narrative | Instructor decides originality and presentation quality |

Website-only design target: **14/14** applicable website points if the evaluator agrees with the Excellent assessments. Completed assignment score is **not 20/20**: six points depend on the actual video and its integration. Site readiness and score completeness are different.

## Implementation evidence

- Main narrative now focuses on climate, rather than implying PM2.5 predicts warming. Earlier air-quality/map work remains in a user-openable details section, with the original data and sources.
- The initial prototype answers remain on the page in an explicitly archived details section and in PROTOTYPE.md. Both retain at least four full sentences.
- The main chart uses the original annual series. The new comparison subtracts each scenario’s own modeled 2015–2034 mean; the reference is visible above/below the chart and in exact-value labels. Negative values retain their sign and true zero.
- Two Possible Futures uses actual low/high annual medians for the selected city/year. It stays explicitly independent of hidden lines. When Global Average is selected, no unsupported creative comparison is displayed.
- The original global file is unchanged. Its provider/model/baseline remain unverified, prominently disclosed, and excluded from the derived city claims. The sourced city data have documented provider, grid coordinates, units, years, models, source URLs, and extraction method.
- No uncertainty interval was invented. The article explains that medians are conditional, model memberships differ, and grid cells are not neighborhood forecasts.
- The map’s original D3/topojson geography is preserved. Missing selection events and keyboard activation were corrected. Blank PM2.5 values now fail validation rather than becoming zero.
- Short bar-width transitions track quantitative changes; reduced-motion preferences disable them. No decorative chart animation was added.

## Verification performed

Automated:

- `python3 tests/check_data.py`: passed. Three cited PM2.5 values, 258 unchanged global records, 774 complete unique city/scenario/year records, source coordinates/units, selector structure, and archived four-sentence answers.
- `node --test tests/climate.test.mjs`: three tests passed. Independent narrative arithmetic, every annual subtraction/reference mean, and rejection of missing/duplicate/nonnumeric averaging inputs.
- Existing workspace DOM/D3 harness (`../test-runtime/finalproject-check.mjs`): passed after adapting it to the final article. Checked exact city/year values, 2015/2050/2100, all four locations, scenario empty/repeated states, fixed scales, linked bar/PM2.5 selections, no accumulating SVGs/bars, unchanged global CSV, and independent malformed/missing dataset failures. This harness uses already-installed development tools outside the deployed repository; no dependency was added to the website.
- JavaScript syntax and `git diff --check`: passed.

Browser:

- Local preview served with Node; Python preview servers were not usable in this environment. The local application itself was rendered and tested in the in-app browser.
- Actual control actions verified Shanghai/Los Angeles/Reykjavík/legacy Global, slider Home/End/arrow keys, scenario toggles, hover/tap line tooltip, bar keyboard activation, preserved map keyboard selection and PM2.5 linkage.
- Tested laptop viewports 1280×800 and 1440×900 and a 390×844 narrow screen. No document-level horizontal overflow. The grouped bar chart scrolls within its own container on narrow screens.
- Preserved map rendered 177 country paths and three city markers. PM2.5 retained three bars and one selected city. Repeated climate selections retained one SVG per visualization.
- Deployment: implementation commit `14b9a1c` pushed to existing `main`; GitHub Pages reported `built` without an error. The deployed title, default Shanghai/2100 selection, three lines and nine warming bars were verified in the browser.
- Live browser combinations: Los Angeles/2050 with the intermediate scenario hidden (two lines, six bars); Reykjavík/2100 exact values 5.07/6.15/7.90 °C and a 2.19 °C late-century annotation; bar activation to Shanghai; keyboard map activation to Los Angeles; line hover/tap changed the inspected year and showed a tooltip; refresh restored Shanghai/2100 with one SVG per view and no console errors/warnings.
- Live laptop checks: 1280×800 and 1440×900 had no document overflow. Saved actual screenshots of the main chart and comparison. Temporary viewport overrides were reset after testing.
- HTTP asset checks: homepage, stylesheet, all five visualization/helper modules, all three CSVs, source JSON and prototype archive returned 200 with usable content types. The repository API confirmed `private: false`. World Bank documentation and the D3/topojson/world-atlas CDN links returned 200.
- External-source limitation: IQAir returned HTTP 429 to the automated report-link request. Its report URL was retained as the documented official source, but that external report’s availability was not independently confirmed by this request. The local PM2.5 CSV and visualization loaded and were tested successfully.

Known limits: no recorded video, measured narration timing, audio/export-quality review, Gradescope submission, showcase attendance/delivery, full screen-reader evaluation, or cross-browser matrix. The team confirmed the complete roster as Phuong Do, Saketh Birru, and Randall Bassig. Any unprovided staff feedback remains outside this audit. No known blocking website bug was found in the tested states. External D3/topojson/world-atlas CDN availability remains an existing runtime dependency.

## Demo and showcase readiness

The exact approximately 110-second narration and matching UI actions are in DEMO_GUIDE.md. The demo-specific rubric is prepared for: hook (1), motivation (2), explanation (2.5), takeaway (2.5), and clear viewing (1), with Public URL/≤2-minute validation (1) still requiring the team's upload. All **10 video points remain unverified until the actual video exists**; a script alone earns none.

The showcase outline reserves five minutes for an engaging pitch, data justification, first-plot marks/channels/takeaway and linked comparison, then four minutes for audience interaction. The six showcase criteria remain team-delivery dependent: attendance (2), pitch (2), first-plot walkthrough (3), delivery (1), timing (1), audience interaction (1). Every member must speak without reading a script. Neither attendance nor a grade is inferred from a working website.

## Remaining team actions

1. Use the confirmed opening-frame roster: Phuong Do, Saketh Birru, and Randall Bassig.
2. Practice and record the supplied narration against the published page, then check the exported duration and clarity.
3. Upload a Public YouTube video, add its actual watch link in `#video`, and submit the required URLs on Gradescope.
4. Confirm the assigned showcase session; rehearse the cue-point outline with all speakers.

Website ready for final demo recording: YES. The opening-frame roster is confirmed.

Website ready for final deliverables, excluding video integration: YES. This verdict concerns the implemented website; final video scoring, course submissions, and showcase performance remain team actions.

## Files changed

- `index.html`: connected article, chart comparison area, annotations/readout, source limitations, real-video integration location, preserved collapsible air-quality and prototype sections.
- `vis.js`: shared city scale, state coordination, calculated same-place/year comparison and late-century findings, clear global warning.
- `comparison.js` (new): linked D3 warming-change bars and exact-value mouse/keyboard interaction.
- `climate.mjs` (new): shared, validated averaging/subtraction calculations.
- `cities.js`: bidirectional city selection events, preserving the original PM2.5 chart.
- `city_map.js`: preserve teammate map; add keyboard/click coordination and reject blank pollutant values.
- `style.css`: modest article spacing, readable chart labels, comparison and readout styling, contained narrow-screen scrolling.
- `SOURCES.md`: exact derived calculations and reference periods.
- `PROTOTYPE.md` (new): archived prior write-up, also retained on the webpage.
- `tests/check_data.py`: adapt prototype/selector checks to the final reading order.
- `tests/climate.test.mjs` (new): independently verify arithmetic and invalid inputs.
- `DEMO_GUIDE.md` (new): approximately 110-second narration/actions, actual supplied names, upload integration and unscripted showcase plan.
- `FINAL_AUDIT.md` (new): initial/final criterion assessment, verification evidence, limitations, remaining team actions.

All existing CSV data, extraction metadata, and extraction code were preserved.
