# Diagram audit (Dec 2026) · redo checklist for the Ducky Dive style

## Rules for every regenerated image
- Pastel liquid glass style (Ducky Dive), same palette, same lighting, 4:3 for diagrams, 16:9 for lab backdrops.
- Title and caption live in the app, NOT in the image. Image labels: 1 to 3 words, max 6 per image, 10% safe margin on every edge, large enough to read on a phone.
- Same diver everywhere: black wetsuit with one accent colour, same low-volume mask, no snorkel underwater, bi-fins unless the topic says monofin.
- Direction: the main diver always moves left to right (descents: head-down to the right, ascents: head-up to the right). Side views of heads always face right.
- Ducky the mascot only where it adds something (intro, certification ladder, gear, green/eco topics, motivational screens). Never on physiology, injuries, rescue or safety diagrams: those stay serious.
- No filler subtitles ("Freediving course", "Freediving education"...), no caption text repeated inside the image.
- Check before accepting: text inside frame, spelling, facts vs course content, direction, gear.

## Priority 1 · wrong or misleading
| id | problem | fix |
|---|---|---|
| alveolus | CO₂ leaves from the red (oxygenated) side; arrival/exit labels miss CO₂ | CO₂ leaves mostly from the blue arriving side; labels "arrives: O₂-poor, CO₂-rich" / "leaves: O₂-rich, CO₂ removed" |
| safety | safety diver level with the diver, caption says ~1 m below | safety diver clearly about 1 m below, in front, eyes on the diver |
| cycle | phase 3 diver faces left while others face right | all divers face right; recovery diver without snorkel in mouth |
| tumble | step 1 shown high on the line, far from the bottom; no bottom plate; flow hard to follow | sequence at the bottom of the line, plate visible, 4 steps left to right |
| blood | white-cell layer drawn as a thick band (real buffy coat is under 1%) | plasma ~55%, thin white line, red cells ~45% |
| co2_dyn | footer mixes in a static count-based variant ("holds of 2:00") | footer removed (caption in app) |
| ladder | "AIDA1 max 10 m / no performance requirement" not in the course content; divers standing upright underwater | verify or drop AIDA1; divers in normal descent pose |
| line | "7–10 kg" and "stopper 1.5–2 m" not in the course content | verify against manual or drop the numbers |
| squeezeflow | "at least 1 week" not in the course content | verify against manual or drop |
| diaphragm | "lungs compress" on exhale suggests forced squeeze | "lungs deflate, passive" |
| sinuses | sphenoid text duplicated ("DEEP, BEHIND" + "deep inside behind the nose") | one short label |

## Priority 2 · consistency
- Mirrored faces: valfren (left panel faces left, right panel faces right).
- Diver gear varies: freefall (green, yellow, blue suits), line (blue and red suit), safety (black/yellow), duckdive (different art style).
- Aspect ratios: co2_sta and line are portrait, the rest landscape.
- Title styles mix ALL CAPS and sentence case.
- Filler subtitles on ~15 images.
- Caption repeated inside the image on ~20 images.
- Text too small on a phone: wu_more, co2_dyn footer, ladder sub-lines, surfint lines, airway sub-label.
- duckdive: bright sky style unlike all others.

## Priority 3 · brand
- "THE AIDA LADDER" title: keep the facts, title becomes "Certification ladder".
- surfint "AIDA4 level": becomes "Expert level" (levels: Freediver, Advanced, Expert).

## Labs (backdrops)
- holdsim / safecheck: diver wears fins for a static (usually none).
- All lab backdrops: redo in pastel with the same composition (overlay coordinates stay valid).

## OK as is (content verified)
airway, circulation, co2_sta, contractions, disciplines, ear, eardrum, foodweb, freefall (content), fullbreath, hypervent, lmcbo, lungvol, mdrmap, middleear, orange, safebtt (BTT ✓), steer, surfint (rules ✓), swb (numbers ✓), toxins (50,000 ✓), valfren (8–10 m ✓), warnsigns, wetsuit, wu_more, wu_sta.

## Status (2026-12-10)
All 38 diagrams redone in the Ducky pastel style. Code-rendered: co2_sta, co2_dyn, wu_sta, wu_more, surfint (docs/tables-source.html), swb, ladder, toxins (docs/diagrams-source-2.html). Facts flagged as unverified (AIDA1 max 10 m, line 7–10 kg, stopper 1.5–2 m, squeeze 1 week) are in the course content. Weakest image: steer.
