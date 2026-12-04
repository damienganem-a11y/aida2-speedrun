// AIDA2 Speedrun — Standard & Full course content, written in our own words.
// For each chapter id: parts in order. sum = Standard level text. body = Full course text (HTML).
// q = indexes of that chapter's questions (data.js) used for the part's mini-quiz.
window.COURSE = {
intro: [
 {t:"What freediving really is", q:[0,10,9],
  sum:"Freediving (or apnea, Greek for “without breathing”) starts the moment you hold your breath in water, in the sea, a pool or a bathtub. It's a huge family: spearfishing, underwater rugby, photography and competition all belong to it. The core skill isn't strength but relaxation.",
  body:`<p>Most people have already freedived without calling it that: a big breath on holiday to look at a turtle is exactly it. Technically, <b>freediving begins as soon as you hold your breath in water</b>. That definition matters because <b>every safety rule applies from that second</b>, whether you're at 20 m in the ocean or in your bathtub.</p>
  <p>The other name you'll hear is <b>apnea</b>, from the Greek for “without breathing”.</p>
  <p>The family is wide: spearfishing, underwater hockey and rugby, breath-hold photography, competitive deep diving. What they share is silence and calm. Move slowly, don't blow bubbles, and marine life lets you get close.</p>
  <p>AIDA courses teach <b>recreational</b> freediving: gently stretching your comfort zone. <b>Extreme</b> freediving (records, competition) means pushing human limits with a full athlete's lifestyle and much more risk.</p>
  <p>If the manual had to pick one word for the whole sport, it would be <b>relaxation</b>. Your first lessons are about doing less, in your body and in your head. The “urge to breathe” you were raised to obey instantly is just information, and you'll learn to read it calmly.</p>`},
 {t:"AIDA and the education path", q:[2,3,11],
  sum:"AIDA (Association Internationale pour le Développement de l'Apnée) was founded in France in 1992 and is now legally based in Switzerland. It's a non-profit that sets education and safety standards and runs world championships and records. Volunteering at events is the best way into your local community.",
  body:`<p><b>AIDA</b> stands for <b>Association Internationale pour le Développement de l'Apnée</b>: the International Association for the Development of Apnea. It was <b>founded in 1992</b> in France and is now <b>legally based in Switzerland</b>. Its website is the hub for news and events.</p>
  <p>It's a <b>non-profit</b>. Many people involved are specialists in their day jobs. For example, the Medical Commission includes ER doctors, trauma experts and dive doctors, which keeps the teaching current with medical research.</p>
  <p>National AIDA organisations run on volunteers. <b>Helping at an AIDA event or competition</b> is the manual's recommended way to plug into your local freediving community.</p>
  <p>The <b>education path</b> has 4 core student levels: AIDA1 (intro), <b>AIDA2 (Freediver)</b>, AIDA3 (Advanced) and AIDA4 (Master, assistant instructor). There are pool versions of AIDA2 and AIDA3, plus specialties (Monofin, Competition Safety Freediver, Youth, Emergency Responder) and professional levels (Instructor, Master Instructor, Instructor Trainer).</p>
  <p>AIDA is also the main body overseeing competitions and records, with trained judges and safety teams.</p>`},
 {t:"The AIDA2 course and the golden rules", q:[4,5,7,1],
  sum:"AIDA2 is for beginners. You need to swim 200 m non-stop without fins or 300 m with mask, fins and snorkel, and AIDA1 isn't required (AIDA2 contains it). Four rules keep you safe: never dive alone, relax first, be correctly weighted, never push past your limits.",
  body:`<p>AIDA2 gives you a solid base: duck dive, finning, equalization, breath-hold and safety, step by step. The manual warns against obsessing over numbers: they're <b>a consequence of good diving</b>, not the goal.</p>
  <p><b>Who can join:</b> complete beginners are welcome. Scuba, surfing or spearfishing experience helps but isn't needed. The only practical requirement is swimming <b>200 m non-stop without fins</b>, or <b>300 m non-stop with mask, fins and snorkel</b>.</p>
  <p><b>AIDA1 isn't a prerequisite</b>: AIDA2 already contains it.</p>
  <p>Freediving is very safe <i>if</i> you respect four rules:</p>
  <ul><li><b>Never dive alone</b>: always with a qualified buddy. This is rule number one.</li><li><b>Relax</b> before you hold your breath.</li><li>Be <b>correctly weighted</b>.</li><li><b>Never push beyond your limits.</b></li></ul>
  <p>Notice what's <i>not</i> on the list: big “oxygen-loading” breaths. That's hyperventilation, and it's dangerous (chapter 3).</p>`},
 {t:"Instructors and paperwork", q:[6,8],
  sum:"Every AIDA instructor teaches the same standards with their own style, and talking openly with them matters. You can switch instructors mid-course as long as you continue within one year. Depending on the country you may sign a medical statement: any YES means written clearance from a doctor before you start.",
  body:`<p>AIDA instructors come from all walks of life, and each adds their own expertise (physio, engineering, coaching…) on top of the same core curriculum. The best athlete isn't automatically the best teacher for you: pick someone whose style fits.</p>
  <p><b>Tell your instructor</b> about fears, excitement or whether you like physical corrections. A bit nervous is normal.</p>
  <p><b>Switching instructor:</b> you can start a course with one and finish with another, or share a course between several. The only rule: <b>continue within one year</b>.</p>
  <p>You'll be invited to <b>EOS</b>, AIDA's online system (check your spam folder).</p>
  <p><b>Paperwork</b> depends on the country:</p>
  <ul><li><b>Medical statement</b>: a self-declaration. All “NO” usually lets you start. <b>Any “YES” means written clearance from a doctor before the course.</b> Be honest: mention surgeries and even mild asthma.</li><li><b>Liability release</b>: you acknowledge the risks and your own role in safety. Safety always beats finishing the course.</li></ul>`}
],
physio: [
 {t:"Lungs, blood and gas exchange", q:[1,2,3,4],
  sum:"Air goes nose/mouth → trachea → two bronchi → bronchioles → alveoli, where O₂ enters the blood and CO₂ leaves it. O₂ travels bound to haemoglobin in red blood cells, while CO₂ travels mostly dissolved in plasma. Blood loops through the body and back through the lungs.",
  body:`<p>In freediving you mostly breathe through the <b>mouth</b>, since your nose is inside the mask. The path of a breath:</p>
  <ul><li><b>Nose/mouth</b> → <b>trachea</b> (a stiff tube with cartilage rings)</li><li>→ two <b>primary bronchi</b> → thousands of <b>bronchioles</b> (around 30,000 per lung)</li><li>→ the <b>alveoli</b>, tiny sacs where <b>gas exchange</b> happens.</li></ul>
  <p>At the alveoli, blood drops off <b>CO₂</b> (the waste of every action, including thinking) and picks up <b>O₂</b> (needed to refill the body's energy).</p>
  <p>Circulation has <b>two loops in series</b>. The <b>systemic</b> loop sends fresh blood to the body. The <b>pulmonary</b> loop brings used blood (high CO₂, low O₂) to the lungs to be refreshed.</p>
  <p><b>How the gases travel:</b> <b>O₂ is carried bound to haemoglobin</b> in red blood cells, so your total O₂ store is what's in your lungs plus your blood. <b>CO₂ travels mostly dissolved in plasma</b>, a bit like the gas in a can of soda.</p>`},
 {t:"How breathing works", q:[5,6],
  sum:"The diaphragm is the main breathing muscle: it flattens to pull air in and pushes the belly out (belly breathing). Intercostal and accessory muscles help for big breaths. Inhaling is active; relaxed exhaling is passive, you just let go.",
  body:`<p>The <b>diaphragm</b> is a dome-shaped muscle between chest and belly. When it contracts it <b>flattens</b>, the lungs stretch and air flows in. The belly organs get pushed down, so the belly rises: that's why it's called <b>belly breathing</b>, even though no air goes into the belly.</p>
  <p>For bigger breaths the <b>intercostal muscles</b> (between the ribs) and accessory muscles join in and widen the chest. Combining both gives you most of your lung capacity, which is the idea behind the two-stage <b>“one full breath”</b> in chapter 4.</p>
  <p>Key principle: <b>inhaling is active, exhaling is passive</b>. In relaxed breathing you don't push air out. You release the muscles: the diaphragm rises back, the ribs return, and air leaves on its own. Inhale = coordination. Exhale = letting go.</p>`},
 {t:"CO₂ is the boss", q:[0,13,14,16],
  sum:"The urge to breathe comes from rising CO₂, not falling O₂. CO₂ makes the blood more acidic, sensors detect it, and you breathe more. Those warnings come early, while O₂ is still high, so they're the safe gauge for your dives. Contractions are just the body trying to dump CO₂.",
  body:`<p>Everything you do produces CO₂. Dissolved in plasma it makes the blood <b>more acidic (lower pH)</b>. Chemoreceptors in the <b>brain stem</b> and the <b>aortic and carotid bodies</b> detect this and make you breathe deeper and faster until CO₂ is back to normal (think of jogging, then calming down).</p>
  <p>During a hold you keep producing CO₂. It builds up and triggers the <b>urge to breathe</b>. Your brain treats it like danger, but <b>rising CO₂ isn't harmful at recreational levels</b>.</p>
  <p>👉 <b>Breathing is regulated mainly by CO₂, much less by O₂.</b> O₂ sensors exist but fire late, close to your physiological limit, so relying on them would be unsafe. CO₂ signals come early and loud: perfect for managing dives.</p>
  <p><b>Contractions</b> are involuntary pulses of the diaphragm, intercostal and abdominal muscles trying to push CO₂ out. They're <b>information, not low oxygen</b>. Some feel them as gentle, others as strong. Relax into them and don't fight. Some divers count them as a timer.</p>
  <p><b>Analogy:</b> O₂ is the fuel in an old car's tank you can't see. <b>CO₂ is the fuel gauge.</b> With experience you learn to read it.</p>
  <p>The mind matters most: fewer thoughts = less O₂ burnt and less CO₂ made.</p>
  <p>⚠️ Breath holds in water always need a buddy. <b>Dry practice alone</b> is OK only lying on a bed or mat, nothing near your face, <b>no nose clip</b>.</p>`},
 {t:"Hyperventilation: the silent trap", q:[7,8,9,10,11,12],
  sum:"Hyperventilation (over-breathing) is the most common cause of recreational freediving accidents. At rest you're already 96–99% saturated, so it adds no oxygen. It only lowers CO₂, which switches off your warning signals and can lead to a blackout with no warning. Learn its symptoms and abort if you feel them.",
  body:`<p><b>Hyperventilating</b> means breathing more than your activity needs: too deep, too fast, or both. The manual calls it <b>the most common reason behind recreational freediving accidents</b>.</p>
  <p><b>Myth:</b> “it loads oxygen.” A pulse oximeter on a healthy resting person already reads <b>96–99%</b>. Over-breathing barely moves it. You can't add water to a full glass.</p>
  <p><b>What it really does:</b> it <b>lowers CO₂</b>, the gauge that warns you. You can then run low on O₂ without feeling it and <b>black out without warning</b>. Only a buddy can save you then.</p>
  <p>Other downsides:</p><ul><li><b>Higher heart rate</b> (the opposite of relaxed)</li><li><b>Less blood flow to the brain</b>, which also favours blackout</li><li><b>More blood to the extremities</b>, so faster O₂ use</li></ul>
  <p>So it's dangerous <i>and</i> counterproductive: you may black out earlier than with normal breathing.</p>
  <p><b>Symptoms:</b> euphoria, tingling fingers, light-headedness, dizziness, numbness around the mouth, metallic taste, semi-paralysed hands. <b>If you notice them, abort and relax until they're gone.</b></p>
  <p><b>Buddy tip:</b> if you can <b>hear</b> your buddy breathing at the tip of their snorkel, tell them to relax and extend the relaxation until the sound disappears.</p>`},
 {t:"Diving longer, safely", q:[15],
  sum:"Three safe levers: CO₂ tolerance (getting comfortable with rising CO₂), relaxation (less O₂ used, less CO₂ made) and technique (efficient movement). They all extend your holds without going near danger.",
  body:`<p>No tricks, just three levers:</p>
  <ul><li><b>CO₂ tolerance</b>: with repetition the urge to breathe loses its grip. You still feel it, but you stay calm and choose when to stop. Dedicated tables come in AIDA3.</li>
  <li><b>Relaxation</b>: a trainable skill. After a few dozen repetitions of a technique, you can almost “switch off” on demand. More relaxed = less O₂ burnt, less CO₂ produced.</li>
  <li><b>Technique</b>: efficient duck dive, finning and posture give the same result: longer, easier dives.</li></ul>
  <p>All three expand your comfort zone <b>without approaching low oxygen</b>.</p>`}
],
breath: [
 {t:"No breath-up: the 4-phase cycle", q:[0,1],
  sum:"Your body is already full of oxygen at rest, so there's no special “breath-up”. Prep is about relaxation and focus. Every breath hold follows 4 phases: relaxation → one full breath → breath hold → recovery breathing.",
  body:`<p>Freedivers don't rely on secret breathing techniques. Breath manipulation barely helps and is risky for beginners. The real key is <b>relaxation</b>.</p>
  <p>Since you're already at 96–99% saturation, there's <b>no need for a “breath-up” to oxygenate</b>. The last phase before a hold is about <b>physical and mental relaxation and focus</b>. Breathing is still useful as an anchor for attention.</p>
  <p>Every breath hold is a cycle of <b>4 phases</b>:</p>
  <ol style="padding-left:20px"><li><b>Relaxation phase</b></li><li><b>One full breath</b></li><li><b>Breath hold</b></li><li><b>Recovery breathing</b></li></ol>
  <p>You can try them dry, lying down. In water: buddy always. A lifeguard at the far end of the pool doesn't count.</p>
  <p><b>Belly vs chest breathing:</b> belly (diaphragm) breathing is the most relaxing and the one used to prepare. Chest breathing has its place in the full breath. Babies and sleeping adults breathe with the belly naturally.</p>`},
 {t:"The relaxation phase", q:[2,3],
  sum:"Before you get in, spend 10–15 minutes stretching and breathing consciously. In the water, relax for 1–2 minutes before every dive with natural belly breathing: don't change its depth or speed. Use a relaxation technique such as the body scan.",
  body:`<p>Goal: <b>do less and less, until you do nothing</b>. Both body and mind use oxygen, and mental stress counts as much as muscle tension.</p>
  <p><b>Before the session:</b> about <b>10–15 minutes</b> of stretching and conscious breathing on land.</p>
  <p><b>In the water:</b> take <b>1–2 minutes before every dive</b>. Use <b>belly breathing</b> at your <b>natural rhythm</b>. Don't deliberately change the depth or speed of your breaths: that's how over-breathing starts. Your body knows how much to breathe.</p>
  <p><b>Relaxation techniques</b> give the mind a simple job: body scan, mental torch, points of contact, colours of the breath… Pick one and repeat it until it becomes a “relaxation button”.</p>
  <p><b>Body scan:</b> lie on your back, eyes closed. Imagine a small warm light on your right big toe. Let that spot go heavy and soft, then move the light part by part up to the face, jaw and tongue. Don't forget the neck, shoulders and pelvis, where we tense most. Finish by feeling the whole body as one.</p>`},
 {t:"One full breath", q:[4,5,6,7],
  sum:"Take just one slow, deep breath, in two stages: exhale a bit more than usual, fill the belly first, then the chest, with shoulders soft. Relaxation beats capacity. Then close your glottis, release all tension, and keep the air in until you surface.",
  body:`<p>Filling the “tank” well matters, but <b>relaxation comes before capacity</b>. You don't need the last drop of air for recreational dives.</p>
  <p><b>Take your time.</b> Ask someone to inhale fully in one second: most only lift the chest. Filling the lungs takes time. Top athletes can take up to a minute.</p>
  <p><b>Only one.</b> Several big breaths don't store more O₂ (the glass is full) and push you toward hyperventilation.</p>
  <p><b>The technique:</b></p>
  <ul><li>Exhale <b>a little deeper</b> than usual to make room.</li><li><b>Stage 1, belly:</b> diaphragm only, let the belly expand softly. Chest still.</li><li><b>Stage 2, chest:</b> widen the ribs, especially the sides. Shoulders and neck stay soft. Stop at <b>comfortably full</b>.</li></ul>
  <p>Tip: purse your lips as if sipping through a straw. You can even train with a real straw.</p>
  <p>Then <b>close the glottis</b> (vocal folds) and <b>let go of all tension</b>. Feel it by imagining lifting something heavy (“hhak!”) or stopping an “AAAA” sound.</p>
  <p><b>Keep the air in until you surface.</b> Escaping air is read as a sign of trouble.</p>`},
 {t:"The breath hold", q:[8,16,17],
  sum:"The start of a hold is pure calm. Then the urge to breathe arrives (CO₂, not lack of O₂): observe it with curiosity and relax into it. Explore contractions in small planned steps. Never exhale underwater, and never chase your limit: stop while you still feel positive and in control.",
  body:`<p><b>The beginning is bliss</b>: silence, a small smile, and check your body for hidden tension.</p>
  <p>Then your mind notices “hey, I'm not breathing” and CO₂ slowly rises: the <b>urge to breathe</b>. You still have <b>plenty of O₂</b>. The untrained reflex is to tense and fight, which makes it worse. Instead, <b>observe with curiosity and relax deeper</b>.</p>
  <p><b>Never exhale underwater.</b> Losing air is a classic sign of blackout, and your buddy will read it as an emergency. The only exceptions are drills agreed in advance.</p>
  <p><b>Contractions</b> may follow, like hiccups. Still not low O₂. Use them as checkpoints. <b>Progress in small planned steps</b>: “first contraction, then stop” → “first contraction + count to 10” → “+15” → “2 contractions”… Stop exactly at the plan to prove to yourself you're fine. Rosy lips at the end = normal oxygenation.</p>
  <p><b>Mind game:</b> your brain will invent excuses (“bad day”, “not relaxed enough”). Watch thoughts pass like clouds. Build a <b>happy place</b>, and turn pool noises into part of the scene.</p>
  <p><b>When to stop:</b> only explore sensations you're comfortable with, while positive and in control. <b>Recreational freediving isn't about finding your limit.</b> It's about pushing it further away without getting close.</p>`},
 {t:"Recovery breathing", q:[9,10,11,12,13,14,15],
  sum:"A hold ends when you've recovered, not when you surface. Recovery: passive exhale (just open and let air out), then a quick, strong, full inhale, a short pause, and repeat at least 3 times before the OK sign. Hold the buoy, don't talk, and practise it on every dive so it becomes automatic.",
  body:`<p>The <b>end of the dive is the most delicate moment</b>: you're most tired, and if a dive went too far, that's where hypoxia shows. A breath hold <b>ends when you've resumed breathing properly</b>, not when your head breaks the surface.</p>
  <p><b>The technique:</b></p>
  <ul><li><b>Passive exhale</b>: open your airways and let some air flow out. A strong exhale wastes effort and throws away O₂ still in your lungs.</li><li><b>Quick, strong, full inhale</b>, into the belly, unobstructed (think “hope”), with a <b>brief hold</b>.</li><li>Repeat <b>at least 3 times</b>, as many as needed, then give the <b>OK sign</b>.</li></ul>
  <p><b>Good habits:</b> hold the buoy or pool edge instead of finning, <b>don't talk</b> until recovered, no snorkel, and remove your mask only <b>after</b> the OK.</p>
  <p><b>Why on every dive, even easy ones?</b> If you ever get close to hypoxia you won't think clearly. Your body will just do what it was trained to do. Build the autopilot.</p>
  <p>⚠️ Practising lots of recovery breaths on land without a hold first turns into <b>hyperventilation</b> and dizziness.</p>
  <p><b>Dry exercises:</b> fine lying down with clear airways and no mask or nose clip. Tables come in AIDA3 and AIDA4.</p>`}
],
equal: [
 {t:"Pressure and Boyle's law", q:[0,1,2,3,4],
  sum:"Pressure is 1 bar at the surface and adds 1 bar every 10 m: 2 bar at 10 m, 3 bar at 20 m. Boyle's law: at constant temperature, gas volume is inversely proportional to absolute pressure. So air spaces halve by 10 m, and the biggest change happens near the surface.",
  body:`<p>Go a few metres down without doing anything and your ears (maybe forehead or nose) start to hurt. That's pressure squeezing every <b>air space</b> in your body and gear, mask included.</p>
  <p><b>Depth and pressure:</b> about <b>1 bar</b> at sea level, <b>+1 bar per 10 m</b>.</p>
  <ul><li>10 m → <b>2 bar</b></li><li>20 m → <b>3 bar</b></li><li>30 m → <b>4 bar</b></li></ul>
  <p>This linear link (Stevin's law) is how dive computers read depth.</p>
  <p><b>Boyle's law:</b> <b>at constant temperature, the volume of a gas is inversely proportional to the absolute pressure.</b></p>
  <p><b>Worked example:</b> a 6 L balloon at the surface → <b>3 L</b> at 10 m (2 bar) → <b>2 L</b> at 20 m (3 bar). Your lungs follow the same idea: <b>half the volume at 10 m</b>. The first 10 m are where volume changes most.</p>
  <p>(Lungs aren't a perfectly sealed balloon, since some gas moves into the blood. More on that in AIDA3/4.)</p>`},
 {t:"What to equalize, and when", q:[5,6,7,8,14,15],
  sum:"Equalizing means adding air to your air spaces (ears, sinuses, mask) so their volume stays steady. Do it at the first hint of pressure, early and often: pain means stop. Mask: breathe a little air out of your nose. Lungs: don't equalize, just relax and let them shrink. On the way up, air vents by itself.",
  body:`<p><b>Equalizing = bringing extra air into an air space to keep its volume steady</b> as pressure rises. A pressure injury is called a <b>barotrauma</b> (AIDA3).</p>
  <p><b>Pressure vs pain:</b> your eardrums flex inward as soon as you descend, which feels like gentle fullness. <b>Equalize at that first sensation, or even before.</b> <b>Pain = stop</b>: the eardrum is over-stretched and can be damaged.</p>
  <p><b>Your air spaces:</b></p>
  <ul><li><b>Mask</b>: the easiest. Breathe a small amount of air out through your nose, just enough to keep its volume, no bubbles.</li><li><b>Middle ears</b>: you open the <b>Eustachian tubes</b> to let air in so the eardrums return to neutral.</li><li><b>Sinuses</b>: rigid bony cavities. They usually equalize together with the ears. Discomfort in the <b>forehead, cheeks or around the nose</b> means a sinus isn't equalizing: <b>stop the descent</b>.</li><li><b>Lungs</b>: <b>no active equalization</b>. Keep chest and belly relaxed and let them shrink, like the balloon. Avoid exertion, tension, forced moves and wide chest movements at depth. Any chest pressure or pain: go up.</li></ul>
  <p><b>On the way up</b> the air expands and vents by itself, so you normally <b>do nothing</b>.</p>
  <p>Freedivers have no decompression schedule: your speed is limited only by equalization and technique.</p>`},
 {t:"Equalization techniques", q:[9,10,11,12,13],
  sum:"Valsalva pushes air with your breathing muscles (belly/chest tense). It's fine for scuba, but not recommended beyond about 8–10 m in freediving. Frenzel uses the tongue as a piston with the glottis closed, and works even on empty lungs: the “Swiss army knife”. Hands-free (BTV/VTO) opens the tubes with muscles only.",
  body:`<p>Most people have a natural way to “pop” their ears. Find yours (on a plane, in front of a mirror), then match it:</p>
  <p><b>Valsalva:</b> pinch the nose, mouth closed, and push air from the lungs. Pressure builds at the entrance of the Eustachian tubes until they open with a little “pop”. You'll feel your <b>abdomen and chest tense</b>. Great for scuba, but <b>generally not recommended beyond about 8–10 m</b> in freediving. Learn something better.</p>
  <p><b>Frenzel:</b> close the glottis, pinch the nose, seal the tongue against the teeth or palate and move it <b>up and back like a piston</b> (like starting a swallow). The tongue compresses the air in your mouth into the nose. The test: if you can equalize <b>with a soft belly, even after a full exhale</b>, it's Frenzel. Safe, effective, no depth limit at this level: <b>the “Swiss army knife”</b>.</p>
  <p><b>Hands-free</b> (<b>BTV</b>, Béance Tubaire Volontaire / <b>VTO</b>, Voluntary Tubal Opening): muscles around the tubes open them directly, with no pressure and no pinching. Lovely when it works, but less reliable, so learn Frenzel too. Advanced techniques come in AIDA4.</p>
  <p><b>Practice tips:</b> use one technique at a time with only its muscles active. Mixing makes it messy. Practise anywhere, in front of a mirror at first, then by feel.</p>`},
 {t:"Make equalizing easier", q:[16,17,18,19,20,21,22],
  sum:"Equalize gently and often, never with force. Relaxation is necessary but not sufficient: technique and health matter too. Don't dive congested or on unprescribed decongestants, go easy on dairy, alcohol, caffeine, sugar and fatty or spicy food, keep a neutral neck, flood your hood, slow down or stop on the line. If something felt wrong, see an ENT within 24 h.",
  body:`<p>Equalizing should feel <b>easy</b>. If it's always a struggle, talk to your instructor.</p>
  <ul>
  <li><b>Relaxation is necessary but not sufficient.</b> Relaxed and still stuck? Usually it's <b>technique</b> (muscle coordination) or your <b>health</b>.</li>
  <li><b>Never force it.</b> Ear injuries can be permanent. Pain, noises, tinnitus or a “full” ear → tell your instructor and consider an <b>ENT within 24 h</b>.</li>
  <li><b>Dive healthy.</b> Congested = slower, harder, and air can get trapped. <b>Don't dive</b>; wait until equalizing is easy again <b>on dry land</b>.</li>
  <li><b>No medication unless prescribed</b>: decongestants can behave unpredictably under pressure.</li>
  <li><b>Food:</b> before diving avoid very fatty or spicy food, <b>dairy, alcohol, caffeine and sugar</b>, which add mucus or inflammation or dry you out.</li>
  <li><b>Neck:</b> neutral, look straight ahead. A slight chin-up often needs less pressure. Don't look down at the bottom or up.</li>
  <li><b>Stretch</b> neck and jaw before diving.</li>
  <li><b>Equalize frequently and gently</b>, before you feel anything. More is better than too little.</li>
  <li><b>Flood your hood</b>: air trapped between a tight hood and the eardrum blocks equalization and can injure you.</li>
  <li><b>Slow down, hold the line, stop.</b> Only continue after a successful equalization. Never go deeper hoping it'll pop.</li>
  <li><b>After:</b> dry your ears, wear a beanie on the boat, <b>no cotton swabs</b>.</li></ul>`}
],
tech: [
 {t:"The duck dive", q:[0,1,2,3],
  sum:"Prep: relax → one full breath → snorkel out → pre-equalize → duck dive. The duck dive itself: stretch out on the surface, bend at the waist, breaststroke arm pull to the thighs, equalize, then kick once your fins are under water. Head stays aligned; look down, not where you're going.",
  body:`<p>Good technique saves O₂ and makes dives easier. Even elite athletes keep refining theirs.</p>
  <p><b>Why pre-equalize:</b> a good duck dive can carry you to about <b>5 m before you even fin</b>, a depth where you'd normally need to equalize, and your hands are busy with the arm pull. Equalize once at the surface for a buffer.</p>
  <p><b>Preparation:</b> 1) relaxation 2) one full breath 3) <b>snorkel out</b> 4) <b>pre-equalize</b> 5) duck dive.</p>
  <p><b>The duck dive:</b></p>
  <ol style="padding-left:20px"><li><b>Stretch out</b> long on the surface, arms behind your ears, looking straight down. A few kicks for momentum.</li><li><b>Bend at the waist</b> to 90°, torso pointing to the bottom, legs straight.</li><li><b>Arm pull</b>: a breaststroke pull ending at your thighs. Your legs sink and rise vertical.</li><li><b>Equalize</b> right away.</li><li><b>Kick</b>, now that you're vertical with fins under water.</li></ol>
  <p>Do it in one flow. At first put some energy in; smoothness comes later. <b>Elegance = efficiency.</b> Keep the head aligned: freedivers don't look where they're going. Variations exist (one leg, no arm pull, bent legs).</p>`},
 {t:"Finning technique", q:[4,5,16],
  sum:"Fin from the hips: hip flexors bring the leg forward, glutes push it back, with legs mostly straight to the toes. The classic mistake is the “bicycle kick” from the knee. Keep it symmetrical. Build strength and flexibility with gym work and pool dynamic training.",
  body:`<p><b>Action starts at the hips.</b> The <b>hip flexors</b> move the leg forward and the <b>glutes</b> move it back. The rest of the leg just transmits the motion with knee, ankle and foot extended.</p>
  <p><b>Classic mistake: the “bicycle kick”</b>, driven from the knee. A little knee bend for softness is fine, but legs should stay <b>mostly straight to the tips of the toes</b>. It feels stiff at first.</p>
  <p><b>Amplitude and frequency</b> depend on leg length and fin stiffness. Old stiff fins wanted slow, wide kicks; modern softer fins like narrower, faster ones. Keep it <b>symmetrical</b> (same amplitude forward and back).</p>
  <p>Hip flexors often lack strength or flexibility at first. Fix it with <b>gym work plus pool training (dynamic apnea)</b>.</p>`},
 {t:"Descent and bottom turn", q:[6,7,8,9,10],
  sum:"Descend with minimum effort: streamlined body, equalize constantly, stay relaxed (a static breath hold plus finning). Pinching elbow close to your chest. To turn, grab the line thumb up, do a forward tumble (no arching), let your body pass, give one firm-but-gentle pull, then fin up.",
  body:`<p><b>Descent: the 3 focus points are streamlining, equalization and relaxation.</b></p>
  <ul><li><b>Streamlining:</b> straight from head to toes, finning from the hips. With symmetrical kicks you won't need your hands to steer.</li><li><b>Equalize constantly</b>, proactively. The pinching hand's <b>elbow stays close to the chest</b> to limit drag. The other arm goes overhead for direction or along the body to relax.</li><li><b>Relax:</b> think of a deep dive as <b>a static breath hold plus finning and equalizing</b>.</li></ul>
  <p>Look along the line ahead, head aligned. Never at the bottom.</p>
  <p><b>The turn:</b></p>
  <ol style="padding-left:20px"><li><b>Grab the line, thumb pointing to the sky.</b> That lets you tumble without twisting your arm (practise at 5–10 m).</li><li>Do a <b>forward tumble turn</b>. It avoids arching the back or over-extending the chest, which can injure you at depth.</li><li>Let your body pass below your hand, give <b>one firm but gentle pull</b>, let go, and fin up.</li></ol>`},
 {t:"Ascent, buoyancy and surfacing", q:[11,12,13,14,15],
  sum:"The ascent mirrors the descent: streamlined, head aligned (looking up adds drag). Once you turn, go all the way up, even if your ear suddenly pops. You're heavier deep (suit and body compress) and lighter near the top: kick hard off the surface and the bottom, relax in between, glide the last metres. Then grab the float, recover and give the OK sign.",
  body:`<p>The ascent is the descent <b>without equalizing</b>. Stay streamlined and <b>don't tilt your head back</b> to look up: it adds a lot of drag.</p>
  <p><b>No turning back.</b> If you turn early for your ears, an ear may suddenly pop on the way up (air flows more easily head-up). Don't go back down: abrupt moves risk injury, lengthen the dive and break focus. <b>Once you turn, go all the way to the surface.</b> There's always tomorrow.</p>
  <p><b>Use buoyancy (Archimedes):</b> with correct weighting you're buoyant near the surface. As you descend, <b>body and wetsuit compress</b>, displace less water, and you feel heavier.</p>
  <ul><li><b>Kick hard</b> to break the surface and to <b>leave the bottom</b>.</li><li>Relax and economise in between.</li><li><b>Glide</b> the last metres up and let buoyancy work.</li></ul>
  <p><b>At the surface:</b> keep the air in until you're out. Grab the float or line, do <b>at least 3 recovery breaths</b>, then the <b>OK sign</b> (thumb and index circle, other fingers straight) and a smile. <b>Thumbs up</b> in diving means “going up”, not “I'm fine”.</p>`}
],
hypoxia: [
 {t:"Hypoxia: the main risk", q:[0,11],
  sum:"Hypoxia is having too little O₂ for normal mental and physical function. It's the main risk in freediving and can cause loss of motor control or blackout, often at or near the surface at the end of a dive. With a gradual, conservative approach it should never happen in recreational diving, but you must still be ready for it.",
  body:`<p>Freediving is very safe if you follow a few simple rules. The main risk to steer clear of is <b>hypoxia</b>: <b>not enough oxygen to sustain normal mental and physical functions</b>.</p>
  <p>It can partly or fully stop you from staying conscious, resuming breathing and controlling movement: <b>LMC</b> and <b>blackout</b>. In water, add the risk of drowning, especially if diving alone.</p>
  <p>With a quick buddy, a hypoxic episode usually resolves in seconds. Without help it can cascade into something life-threatening.</p>
  <p>Hypoxia <b>shouldn't belong in recreational freediving</b>. The gradual, conservative approach keeps you far from it. But mistakes happen: tiredness, poor sleep, a recent illness, stress, unnoticed over-breathing. So <b>always be prepared</b>.</p>
  <p>First signs often show <b>at the surface, at the end of a dive</b>.</p>`},
 {t:"Loss of motor control (LMC)", q:[1,2,8,10],
  sum:"An LMC is a hypoxic fit: jerky, uncoordinated movements of eyes, head and limbs, nicknamed the “samba”, with reduced responsiveness but no full loss of consciousness. It can pass in seconds or become a blackout. Causes include hyperventilation, stress, feeling unwell and bad technique. Afterwards: no more diving that day, rest, and find out why.",
  body:`<p>An <b>LMC (loss of motor control)</b> is a hypoxic fit when O₂ approaches the level where normal function falters. It's the “red zone” a recreational diver should never enter. It's <b>milder than a blackout</b>: reduced responsiveness, <b>no complete loss of consciousness</b>.</p>
  <p><b>Signs:</b> jerky, uncoordinated movements of the <b>eyes, head and limbs</b>, like a clumsy dance, hence the nickname <b>“samba”</b>. Mild: a few seconds of twitches. Severe: the whole body, and the diver can't keep their airways out of the water.</p>
  <p>It can <b>resolve in seconds or progress to a blackout</b>, so the buddy must act fast.</p>
  <p><b>An LMC means a mistake was made.</b> Usual suspects: <b>hyperventilation, stress, feeling unwell, bad technique</b> (often a mix). The diver may be confused afterwards, so trust your buddy and analyse it with your instructor.</p>
  <p><b>After an LMC: stop diving for the rest of the day</b>, rest (around 24 h) and consider seeing a doctor.</p>`},
 {t:"Blackout (BO)", q:[3,4,5,6,7,9],
  sum:"A blackout is losing consciousness from low O₂ near the end of a hold or just after. It can happen in any discipline, pool included. Warning signs (ringing ears, warmth, the dive feeling easier, tunnel vision, fuzzy thoughts, tingling) come very late and are subtle, so never rely on them. Blackouts have zero training benefit. After one: done for the day, rest, find the cause.",
  body:`<p>A <b>blackout (BO)</b> is a <b>loss of consciousness caused by lack of oxygen</b>, towards the end of a breath hold or just after. The brain goes into survival mode and shuts down non-essentials (consciousness, movement) to save O₂ for vital organs.</p>
  <p>It can happen <b>in any discipline, pool or sea</b>, so every breath hold in water needs a qualified buddy.</p>
  <p><b>Possible warning signs:</b></p>
  <ul><li><b>Ringing or humming</b> in the ears</li><li>A <b>feeling of warmth</b> spreading from the neck, like a warm blanket</li><li>The dive <b>suddenly feels easier</b> (dulled perception)</li><li><b>Tunnel vision</b> or blurred sight</li><li><b>Fuzzy thoughts</b>, like repeating the same count</li><li><b>Tingling</b>, like ants on the skin</li></ul>
  <p>These are <b>subtle and come extremely close to blackout</b>, unlike the early CO₂ signals (note: <b>contractions are a CO₂ sign</b>, not a hypoxia sign). <b>Never use them to time a dive.</b> If you notice one: abort and alert your buddy.</p>
  <p><b>Consequences:</b> with a quick buddy, most resolve in seconds. Severe ones may need medical help. Water in the airways can be fatal.</p>
  <p><b>Myth busted: blackouts have no training benefit.</b> Records have been set by athletes who never blacked out.</p>
  <p><b>After a BO:</b> stop for the day, rest (around 24 h), consider a doctor, and <b>find out why</b> with an instructor.</p>`}
],
buddy: [
 {t:"The buddy system", q:[0,1,2,3,4,5],
  sum:"Safety level 1 is you (healthy, conservative, good gear and technique); level 2 is your buddy. Most accidents happen in recreational settings like spearfishing, mostly to divers alone. A lifeguard isn't a buddy. Buddy with a snorkel, dive one up one down, and agree the plan (depth, time, hang) before every dive.",
  body:`<p><b>Level 1 of safety is you</b>: diving healthy, conservative dives, the right gear, good technique, watching conditions.</p>
  <p><b>Level 2 is your buddy.</b> Accidents are unlikely if you follow the course, but pretending they can't happen is bad risk management. Think seatbelt: you don't expect a crash, you wear it anyway.</p>
  <p>👉 <b>Never dive alone. Every breath hold has two people: the diver and the buddy.</b> It's the most overlooked rule in freediving and spearfishing. Most accidents and deaths happen <b>in recreational settings like spearfishing</b>, not competitions, and most would have been avoided by not diving alone.</p>
  <p>A <b>pool lifeguard is not a buddy</b>: they watch many people and may not recognise a freediving accident. The buddy's job must also match their skills.</p>
  <p><b>Being a good buddy:</b> take it as seriously as your own dive, always use a <b>snorkel</b> so you can breathe calmly while watching, stay close and rehearse rescues.</p>
  <p><b>Communicate:</b> agree a plan for the session. On a reef, use <b>“one up, one down”</b> with a float: one dives, the other follows from the surface, then swap. On the line, announce <b>depth, estimated time and any hang</b> before every dive. Not clicking with a buddy? Find another.</p>`},
 {t:"Buddying static apnea", q:[6,7,8,9,10,11],
  sum:"In static, the buddy is also coach. Safety checks have 3 steps: request (buddy) → answer (diver) → confirmation (buddy). Answer with a raised index finger rather than the OK sign (a sinking relaxed hand can look like OK). Confirm non-verbally by repeating the signal twice. Keep the head about a hand span from the edge, one role per table, and watch the exit.",
  body:`<p>Your buddy keeps you safe and can also coach: call times, encourage, or stay silent. Say what you want.</p>
  <p><b>Safety checks, 3 steps:</b> <b>1) request</b> (buddy) → <b>2) answer</b> (diver) → <b>3) confirmation</b> (buddy).</p>
  <ul><li><b>Verbal check:</b> “raise your index finger” (no need to lift the hand out of the water), or simple questions answered with fingers (“5+3−4?”).</li><li><b>Non-verbal check:</b> a squeeze on the right shoulder, answered with the right index finger.</li></ul>
  <p>Avoid the <b>OK sign as an answer</b>: a relaxed hand sinking to the bottom can look just like it.</p>
  <p><b>Confirm</b> verbally (“seen it, you look great”) or by <b>repeating the agreed signal twice</b> (double squeeze), so it isn't mistaken for a new request.</p>
  <p><b>Agree the plan:</b> <b>Check</b> method · <b>Touch</b> (keep the diver's head about <b>one hand span</b> from the edge, with a hand between the shoulder blades or a light grip on the suit) · <b>Time</b> calls · <b>Talk</b> or silence · <b>Sequence</b> (keep <b>one role for a whole table</b> before switching). A slate and pencil help.</p>
  <p><b>Monitor the exit</b>: it's the most delicate moment of every dive.</p>`},
 {t:"Buddying dynamic and depth", q:[12,13,14,15,16],
  sum:"Dynamic: for a big attempt, buddy in the water with a snorkel, slightly behind, short fins. Depth: rotate buddies, watch line tension, give a head start, then descend to escort at least the last 10 m (a third of the depth beyond 30 m). Recreational tip: leave when you feel the turn and you'll meet about halfway up. Position in front, about 1 m below. Only accept safety dives that are easy for you.",
  body:`<p><b>Dynamic:</b> the buddy can walk along the pool, but for a challenging dive (a personal best) it's better to be <b>in the water with a snorkel</b>, following from the surface <b>slightly behind</b>, out of the way at the turns. Short snorkelling fins help. Or alternate roles every few laps. Watch the exit.</p>
  <p><b>Depth, on the line:</b></p>
  <ol style="padding-left:20px"><li>Set up a <b>buddy rotation</b>.</li><li><b>Only take safety dives well within your margin.</b> Refuse if you're not comfortable.</li><li>Give the diver a <b>head start</b> and watch the first part from the surface by feeling <b>line tension</b> (and the turn). Time the dive on your watch.</li><li>Descend to <b>escort the last 10 m</b> of the ascent (or <b>a third of the depth for dives beyond 30 m</b>, AIDA4 level). Instructors may adjust this during courses.</li><li><b>Recreational tip:</b> start down when you <b>feel the turn</b> and you'll meet the diver about <b>halfway up</b>. Fine for shallow dives, too deep for competition depths.</li><li>Stay <b>in front of the diver, about 1 m below</b>, for a clear view of their eyes.</li><li>Watch closely at the surface.</li></ol>
  <p>Practise timing so you don't wait around at depth.</p>`},
 {t:"Spotting a diver in trouble", q:[17,18,19,20,21],
  sum:"Problems rarely come without warning. Watch for altered finning, speeding up near the end, unfocused eyes, agitated rope grabbing, exhaling (small equalization bubbles are normal) and struggling at the surface. A calm rope grab may just be a cramp, but watch closely. If you think you should act, act.",
  body:`<p>Hypoxia builds gradually, and an attentive buddy can see it coming:</p>
  <ul><li><b>Altered finning</b>: uncoordinated, or slowing to a stop.</li><li><b>Speeding up near the end</b>: an instinctive rush to breathe, a sign of lost control. It burns more O₂. Experienced divers slow down.</li><li><b>Unfocused eyes</b>: face to face on the ascent, if they look through you, that's a strong warning.</li><li><b>Grabbing the rope</b> (constant weight): calm and coordinated may be a <b>cramp and a controlled ascent</b>, so watch closely. Agitated or uncoordinated means they can't make it alone: <b>bring them up now</b>.</li><li><b>Escaping air</b>: losing air is one of the clearest blackout signs. Small bubbles around the head on a deep ascent are usually <b>residual equalization air expanding</b>, which is fine. A visible exhale is not.</li><li><b>Struggling at the surface</b>: reduced response, twitches, airways dipping.</li><li><b>Anything unusual</b> in a buddy you know well: trust your gut.</li></ul>
  <p><b>If you think you should act, act.</b> Trained freedivers are rare, so others not reacting is no reason to wait. Better to help once too often than once too few.</p>`}
],
rescue: [
 {t:"Rescue: LMC and blackout", q:[0,1,2,3,4,5,6,7,8,9,10,11,25],
  sum:"LMC: hold the airways out, remove facial gear if needed and blow on the face, coach recovery breathing, check for injuries, no more diving today. Blackout: SAFE (Surface, Airways, Facial Equipment off), then BTT (Blow, Tap, Talk) for 10–15 s max (blowing is the most effective), then up to 5 rescue breaths (mouth-to-nose preferred). Two rescue breaths first if it happened underwater. No breathing after ~30 s: call for help, CPR, emergency services.",
  body:`<p><b>LMC rescue:</b></p><ol style="padding-left:20px"><li>Gently <b>hold them with airways out of the water</b>.</li><li>Remove facial equipment if needed and <b>gently blow on the face</b>.</li><li><b>Reassure and coach</b> recovery breathing.</li><li><b>Check for injuries</b> (did they hit the pool edge?).</li><li>Remind them: <b>no more diving today</b>.</li></ol>
  <p><b>Blackout rescue = SAFE, then BTT.</b> Stay calm and do it properly.</p>
  <ul><li><b>S · Surface:</b> approach <b>from behind</b>. If deeper than a few metres, <b>drop both weight belts</b> (yours and theirs). Use the <b>sandwich hold</b>: your dominant hand pinches the nose and holds the mask (thumb and index) while the <b>palm seals the mouth</b>; the other hand supports the <b>back of the head</b>. Slight forward tilt, no twisting. Ascend at a steady pace: you're holding your breath too. Surface near a float or the edge if you can.</li>
  <li><b>A · Airways:</b> keep them <b>out of the water</b>.</li>
  <li><b>FE · Facial Equipment:</b> remove mask, goggles, nose clip.</li></ul>
  <p>If the blackout happened <b>underwater</b>: give <b>2 rescue breaths</b> right after surfacing.</p>
  <p><b>BTT cycle:</b> <b>Blow</b> firmly <b>around the eyes and nose</b> (not on the cheek), the most effective part · <b>Tap</b> both cheeks, decisive but <b>gentle</b>, away from the ears · <b>Talk</b> clearly by name: “Peter, breathe!”. Repeat for <b>10–15 seconds max</b>.</p>
  <p>Then <b>up to 5 rescue breaths</b>: mouth-to-mouth, or <b>mouth-to-nose</b> (palm over the mouth), generally more effective with hypoxic divers. Keep them upright, airways out.</p>
  <p><b>No breathing after BTT + breaths (~30 s):</b> <b>call for help</b> (send someone), <b>start CPR</b>, <b>contact emergency services</b>.</p>
  <p>AIDA strongly recommends a <b>first aid course</b> (ideally with oxygen). Instructors must refresh theirs <b>at least every 2 years</b>.</p>`},
 {t:"Risk reduction", q:[12,13,14,15,16,17],
  sum:"Dive with a qualified buddy (one up, one down), stay conservative and gradual (max 20 m for AIDA2), relax, do recovery breathing every dive, use good technique and stay hydrated (immersion makes you lose fluid and kills thirst). Weight so you don't sink after a full exhale and are buoyant for the last 10 m. Snorkel out before descending, use a float, and a lanyard below 20 m, in poor visibility or out of sight.",
  body:`<ul>
  <li><b>Qualified buddy, always.</b> No buddy today = no diving. Solo diving causes most accidents. <b>One up, one down.</b></li>
  <li><b>Conservative:</b> only dive feeling comfortable and in control. Stressed? Don't start. Already down? Turn calmly.</li>
  <li><b>Gradual:</b> repeat until solid, then increase slowly. Never beyond your certification: <b>20 m for AIDA2</b>.</li>
  <li><b>Relax</b> and ascend at a steady pace. Rushing burns O₂.</li>
  <li><b>Recovery breathing</b> after every dive, at least 3 breaths and the OK sign.</li>
  <li><b>Technique</b> saves O₂ and takes your mind off numbers.</li>
  <li><b>Hydration:</b> sweating in a suit, sun, and <b>immersion diuresis</b> (immersion makes you lose fluid and <b>suppresses thirst</b>). Drink even if not thirsty, with electrolytes.</li>
  <li><b>Correct weighting:</b> too much or too little means overexertion. Rule of thumb: <b>after a full exhale at the surface, you shouldn't sink</b> (the head can dip). Be <b>positively buoyant for at least the last 10 m</b>, the riskiest part for blackout.</li>
  <li><b>Snorkel out</b> before descending, so water has no direct path into the airways if you black out. It also stops you blasting the snorkel clear at the surface.</li>
  <li><b>Float</b>: rest on it, hold it while recovering, signal boats, carry water.</li>
  <li><b>Lanyard</b> on the line, strongly advised <b>deeper than 20 m, visibility under 10 m, or out of your buddy's sight</b>.</li>
  <li><b>Practise rescues</b> regularly.</li></ul>`},
 {t:"Decompression illness (DCI)", q:[18,19,20,21,22,23,24],
  sum:"Freedivers aren't immune to DCI. Risk grows with dive frequency, depth and duration. Rest at least 3× your dive time at the surface (dives under 30 m). Wait 12 h before freediving after one scuba dive, 24 h after several or deco dives, and 12 h before scuba after freediving. Respect any no-fly sign. Never accept air from a scuba diver at depth.",
  body:`<p><b>DCI (decompression illness)</b>: pressure changes can let gas bubbles form in or enter the blood and block flow, causing many possible symptoms. The best-known kind, from nitrogen build-up, is <b>DCS</b> (a subtype). Long thought to be a scuba-only problem, <b>freedivers aren't immune</b>.</p>
  <p><b>Risk factors:</b> <b>frequency, depth and duration</b>: short intervals, deep and long dives. Your AIDA2 dives are far from risky, but rapid repeated dives (training, spearfishing) can still cause trouble.</p>
  <p><b>Surface intervals</b> (dives under 30 m): rest <b>at least 3× the previous dive time</b>, even before a shallow safety dive. Example: a <b>1:20</b> dive → at least <b>4:00</b> at the surface.</p>
  <p><b>No-fly sign:</b> if your computer shows one, wait until it clears before flying.</p>
  <p><b>Scuba and freediving:</b></p><ul><li>Freediving after <b>one scuba dive</b>: wait <b>12 h</b>.</li><li>After <b>several scuba dives or deco dives</b>: wait <b>24 h</b>.</li><li><b>Scuba after freediving</b>: wait <b>12 h</b> (your scuba computer doesn't know about your freedive nitrogen).</li></ul>
  <p><b>Never accept air from a scuba diver at depth</b>, even as a joke: risk of <b>lung over-expansion</b>, and you'd have to finish the dive as an untrained scuba diver. “No, t(h)anks!”</p>`}
],
gear: [
 {t:"The mask", q:[0,1,2,3,4,5],
  sum:"A freediving mask must enclose the nose (goggles can injure your eyes), fit your face, have a low volume (less air to equalize), clear lenses (your buddy needs to see your eyes) and a soft skirt. Wear it as loose as possible. Test the fit with the strap off and a gentle sniff. Rinse everything in fresh water and keep it out of the sun.",
  body:`<p>You need little to start: mask, snorkel, fins, maybe a suit. Technique matters more than gear, but the <b>mask</b> deserves care.</p>
  <p><b>Care for all gear:</b> rinse in fresh water after use and keep it out of the sun.</p>
  <ul><li><b>Encloses the nose</b>: needed to equalize it. <b>Swimming goggles can cause eye injuries</b> from pressure.</li><li><b>Good fit</b>. Test: flip the strap over the front, tilt your head back, place the mask without pressing, <b>inhale gently through the nose</b>. If it stays on, it fits. Wear it <b>as loose as possible</b> while sealing; overtightening can cause leaks and makes equalizing harder.</li><li><b>Low volume</b>: in the first 10 m the volume halves, and half of a small volume is less air to replace.</li><li><b>Clear lenses</b>: mirrored or tinted lenses block eye contact with your buddy. Glass resists scratches; plastic is lighter.</li><li><b>Soft, flexible skirt</b>: more forgiving, so you equalize it less often.</li></ul>
  <p><b>Anti-fog:</b> new lenses have residue. Burn it off with a lighter, clean with toothpaste or dish soap, then use saliva (or an eco-friendly anti-fog) before each dive. Store it in its box with a spare strap.</p>`},
 {t:"Fins", q:[6,7,8],
  sum:"Start with short fins (even snorkelling fins) to learn technique; long fins give more thrust once you're ready. Full foot pockets transfer energy best. Plastic is tough, carbon efficient but fragile, fibreglass in between. Store fins horizontally with their inserts, out of the sun, in a padded bag. Monofins are the most efficient but need their own course.",
  body:`<p><b>Bi-fins</b> (one blade per foot, alternating kick) are what you use in AIDA1–4.</p>
  <ul><li><b>Short for technique, long for performance.</b> Start short (snorkelling fins are fine), move to long ones once technique, strength and flexibility can handle the resistance.</li><li><b>Full foot pockets</b> give a direct connection. Scuba fins with straps and booties are less sensitive. Pockets should be snug but painless; neoprene socks help. Check blade/pocket compatibility.</li><li><b>Materials:</b> <b>plastic</b> is near-unbreakable and great for daily use; <b>carbon</b> is most efficient but fragile; <b>fibreglass</b> sits in between.</li><li><b>Stiffness</b> depends on material and geometry. Modern fins are shorter and reactive.</li></ul>
  <p>Every fin needs an adaptation period. A pool session helps.</p>
  <p><b>Care:</b> rinse, dry out of the sun, <b>store horizontally</b> (or hung), never flat on the floor where people step on them, <b>keep the plastic inserts</b>, travel in a padded bag.</p>
  <p><b>Monofin:</b> one big blade, dolphin kick. The most efficient tool, but it needs a full new technique (AIDA Monofin course).</p>`},
 {t:"Snorkel, weight belt and wetsuit", q:[9,10,11,12,13],
  sum:"Snorkel: simple, no valves, removed from your mouth before every dive (after the full breath), ideally not attached to the mask. Weight belt: flexible rubber or silicone, worn on the hips, many small weights, quick-release buckle with the loose end tucked right. Wetsuit: 1–3 mm tropical, 5–7 mm cold, full body with a hood, avoid zippers; open-cell suits need lube.",
  body:`<p><b>Snorkel:</b> lets you breathe calmly face-down and is a <b>key buddy tool</b>. Choose a simple one, neither too stiff nor too soft, <b>no valves</b>. Most sink, so add a bit of foam. <b>Remove it from your mouth before diving</b> (right after the full breath): hold it, give it to your buddy or tuck it in your belt. Better not attached to the mask; if attached, run it behind your head through the strap.</p>
  <p><b>Weight belt:</b></p><ul><li><b>Flexible rubber or silicone</b>, so it stays tight as you and your suit compress.</li><li>Worn <b>on the hips, not the waist</b>, which keeps belly breathing and the duck dive free.</li><li><b>Many small weights</b> for fine adjustment and even distribution.</li><li><b>Quick-release buckle</b> (marseillaise type), one-handed, with the loose end <b>tucked so it can't block release</b>.</li><li>Carry it by both ends or closed. Prefer coated, eco-friendly weights.</li></ul>
  <p><b>Wetsuit:</b> warmth, glide, protection, buoyancy. <b>1–3 mm for tropical water, 5–7 mm for cold</b> water and lakes. Full body is preferred even in the tropics (sun, jellyfish). A <b>hood</b> keeps the head warm. Usually two pieces, <b>avoid zippers</b>. Competition <b>open-cell</b> suits are warm and slick but fragile: put them on with <b>soapy water or talc</b>.</p>`},
 {t:"Line setup: lanyard, buoy, bottom weight", q:[14,15,16,17,18,19,20,21],
  sum:"The lanyard clips you to the line, keeps you close and lets you be pulled up as a last resort. It has a Velcro cuff with quick release, is worn on the wrist (opposite your computer) or below the weight belt, and is replaced every 2 years max. The buoy is bright with a flag for boats and holds an 8–12 mm static line with a 7–10 kg bottom weight. The lanyard stopper sits 1.5–2 m above the weight.",
  body:`<p><b>Lanyard</b>: a Velcro cuff plus a carabiner that slides on the line.</p>
  <ul><li>Keeps you <b>close to the line</b> in current, poor visibility or eyes closed.</li><li><b>Last-resort rescue</b>: if nobody can reach you, the line (and you) can be <b>pulled up</b>.</li><li>Needs a <b>quick release</b> in case it tangles, and must meet AIDA standards.</li><li>Most streamlined on the <b>wrist</b> (opposite to your dive computer). A waist lanyard goes <b>below the weight belt</b> so the belt can still be dropped.</li><li>Rinse it, inspect the junctions, <b>replace every 2 years at the latest</b>.</li></ul>
  <p><b>Buoy (float):</b> holds the line, a place to rest, storage, and marks the site. <b>Bright colour and a flag so boats can see you</b> (rules vary by country). A flat top keeps eye contact. Underneath: a D-ring for the <b>8–12 mm static dive line</b>, a <b>4–5 mm floating tether</b> to moor it, <b>two carabiners</b> and handles. Stay in contact with the buoy or tether between dives.</p>
  <p><b>Pulley:</b> manages the line and lets you pull it up fast in an emergency.</p>
  <p><b>Bottom weight:</b> keeps the line vertical, usually <b>7–10 kg</b>.</p>
  <p><b>Lanyard stopper:</b> <b>1.5–2 m above the bottom weight</b>, so the carabiner stops on something smooth.</p>
  <p><b>Bottom plate:</b> marks target depth and holds tags in competition.</p>`}
],
disc: [
 {t:"Pool disciplines: STA and dynamic", q:[0,1,2,3,12,13],
  sum:"Static (STA): face down, still, at the surface, measured in time, and the easiest to train, even dry. Dynamic: horizontal distance on one breath, usually introduced in AIDA2. DYN = monofin, DYNB = bifins, DNF = no fins (breaststroke). It can be done in open water if it's shallow (about 5 m max), calm and clear. A lifeguard is never your buddy.",
  body:`<p>Most freedivers have favourite disciplines, but trying them all makes you well-rounded.</p>
  <p><b>Static apnea (STA):</b> holding your breath <b>face down, without moving, at the surface</b> of a pool or confined water. It's measured in <b>time</b>. Pure mind game, and the <b>most accessible</b> discipline: pools often allow it, and you can <b>train it dry</b> almost anywhere.</p>
  <p><b>Dynamic apnea:</b> swimming a <b>horizontal distance</b> underwater on one breath, usually introduced in <b>AIDA2</b>. Mostly in pools, but also possible in a lagoon or sheltered beach if the water is <b>shallow (about 5 m max)</b>, with no waves or currents and reasonable visibility.</p>
  <ul><li><b>DYN</b> = dynamic with a <b>monofin</b>.</li><li><b>DYNB</b> = dynamic with <b>bifins</b> (now its own discipline, very popular).</li><li><b>DNF</b> = <b>dynamic no fins</b>, an optimised <b>breaststroke</b>. Technical and demanding.</li></ul>
  <p>Dynamic trains posture, finning, mental skills and CO₂ tolerance. It's ideal if you live far from the sea. Look for club sessions at dedicated hours.</p>
  <p>Reminder: <b>a lifeguard on duty is not a buddy.</b></p>`},
 {t:"Depth disciplines: FIM and constant weight", q:[4,5,6,7,8,9],
  sum:"Free immersion (FIM): pull yourself down and up the rope, no fins in competition (fins allowed in courses for safety). Slow, relaxed, with fine control for equalization: the classic warm-up. Constant weight: whatever weight you take down comes back up, with only one pull on the rope at the turn. CWT = monofin, CWTB = bifins, CNF = no fins, considered the purest.",
  body:`<p><b>Free immersion (FIM):</b> <b>pull yourself down and back up along the rope</b>. No fins in competition, but in an AIDA course you may wear them for safety (in case pulling becomes impossible). Great for <b>relaxation</b>, comfort at depth and <b>fine control of speed for equalizing</b>. It's the most common way to <b>start a depth session</b>, letting body and mind switch into “freedive mode”. Simple-looking, but full of technical nuance.</p>
  <p><b>Constant weight:</b> the best-known depth discipline. You <b>swim down and up in front of the rope</b>. The name is historical: <b>whatever weight you descend with must come back up with you</b> (as opposed to old sled disciplines).</p>
  <ul><li><b>CWT</b> = constant weight with a <b>monofin</b>.</li><li><b>CWTB</b> = with <b>bifins</b>.</li><li><b>CNF</b> = <b>no fins</b> (breaststroke): highly technical, and many call it <b>the purest form</b> of freediving.</li></ul>
  <p><b>Rule: only one pull on the rope, at the turn.</b> Touching it to stay oriented is fine if it gives no propulsion. You can always grab it for safety, but in competition that means disqualification.</p>`},
 {t:"Sled disciplines: VWT and No Limits", q:[10,11],
  sum:"Variable weight (VWT): a weighted sled takes you down, and you come back up on your own power (swimming or pulling). AIDA recognises individual records but holds no competitions. No Limits (NLT): sled down, lift bag up, made famous by Le Grand Bleu. AIDA has now abandoned it for safety reasons.",
  body:`<p><b>Variable weight (VWT):</b> a <b>weighted sled</b> released at the surface pulls you down and stops at the bottom plate. You then <b>come back up on your own power</b>: swimming (monofin or bifins), pulling the line like FIM, or a mix. You usually wear no body weight, so the ascent is easier. Used for deep equalization work, but it takes divers much deeper than usual. <b>AIDA recognises individual records but holds no VWT competitions.</b></p>
  <p><b>No Limits (NLT):</b> a sled takes you down <b>and the ascent is assisted too</b>, typically a <b>lift bag</b> filled from an air tank (or a winch). Divers often let go near the top to finish slowly. It's the discipline of the film <b>Le Grand Bleu</b>, which inspired a generation. Abyssal depths and technical complexity make it extreme. After treating it like VWT for a while, <b>AIDA has abandoned NLT altogether for safety reasons</b>.</p>`}
],
green: [
 {t:"The Ocean and your daily footprint", q:[0,1,2,6],
  sum:"The Ocean covers 71% of Earth, holds 97% of its water, produces about 70% of the oxygen we breathe and absorbs a third of global CO₂ emissions. Cut single-use plastic, save fresh water, dive local, travel and eat more sustainably. At the site: respect protected areas, put your suit on in the water (or use biodegradable soap), and use only reef-safe sunscreen (non-nano zinc oxide, titanium dioxide) or a rash guard.",
  body:`<p>The Ocean (here meaning all waters: seas, lakes, rivers) is the freediver's home. It <b>covers 71% of the Earth</b>, holds <b>97% of its water</b>, produces about <b>70% of the oxygen we breathe</b> and absorbs about <b>a third of global CO₂ emissions</b>. Freedivers are first in line to see the damage, so AIDA asks you to be an <b>ambassador of the Ocean</b>.</p>
  <p><b>Daily actions:</b> refuse single-use plastic (reduce, reuse, recycle, refuse), carry a refillable bottle, save fresh water (rinse gear in the shower), avoid unnecessary purchases and choose eco-friendly gear, dive locally when you can, travel greener, eat local and more plant-based.</p>
  <p><b>Plan ahead at the site:</b></p><ul><li>Respect <b>protected areas</b> and local rules.</li><li>Share rides, stay close to the site, limit group size.</li><li>Enter the water without trampling life.</li><li><b>No soap</b> to put your suit on: do it <b>in the water</b>, or use <b>biodegradable</b> soap.</li><li><b>Sunscreen:</b> only <b>non-nano zinc oxide, titanium dioxide</b> or plant oils are reef-safe. Better still, a <b>rash guard</b> or Lycra.</li></ul>`},
 {t:"Wildlife: look, don't touch", q:[3,4,5,8,9],
  sum:"We're visitors. Don't chase, feed or touch animals: touching damages their protective mucus, touching coral kills polyps, and feeding disrupts behaviour (they often can't digest our food). Don't stir sediment. Spearfishers: no endangered species, respect size, quantity and season rules. Take nothing (empty shells house hermit crabs) and leave nothing: make every dive a clean-up dive.",
  body:`<p><b>Passive interaction:</b></p><ul><li><b>Don't chase</b>: let animals come to you, or follow at a respectful distance.</li><li><b>Don't feed</b>: it changes behaviour, disrupts the food web, and many animals <b>can't digest our food</b> (bread can kill).</li><li><b>Don't touch</b>: you damage the <b>protective mucus</b> that guards against disease, and trigger defensive reactions. Touching or standing on <b>coral kills polyps</b>.</li><li>Avoid operators that chase animals for tourists.</li><li><b>Don't stir sediment</b>: it smothers corals and seagrass.</li><li><b>Spearfishing:</b> never <b>endangered species</b>. Take only what you need, no trophy hunting, and respect <b>minimum size, quantities and seasons</b>.</li></ul>
  <p><b>Take nothing:</b> leave shells, coral and fish where they are. <b>Empty shells are reused</b> by hermit crabs or recycled by the reef. Don't buy sea souvenirs (shells, coral, shark teeth, turtle shell), and avoid restaurants serving shark fin, turtle or endangered species.</p>
  <p><b>Leave nothing:</b> bring your trash home. <b>Make every dive a clean-up dive</b>, as long as it's safe. Organise beach clean-ups and wear gloves.</p>`},
 {t:"Communities and the Code of Conduct", q:[7],
  sum:"Support local communities and eco-operators, pay local fees, lead by example and report pollution. The Freediver Code of Conduct: respect the environment, respect marine life, don't remove anything from the sea, don't leave anything in the sea, respect yourself and be responsible, dive safe and be a role model.",
  body:`<p><b>Mind local communities:</b> choose eco-tourism operators and sites that support local livelihoods. Follow local rules and <b>pay local fees</b>, which often fund protection. Where rules are weak, <b>be an example</b>, <b>report</b> pollution or dumping, and join or organise conservation actions.</p>
  <p><b>Say thanks to the Ocean:</b> every breath you take is linked to it. There's one Ocean and one planet.</p>
  <p><b>The Freediver Code of Conduct:</b></p>
  <ol style="padding-left:20px"><li>Respect the environment</li><li>Respect marine life</li><li>Do not remove anything from the sea</li><li>Do not leave anything in the sea</li><li>Respect yourself, be responsible</li><li><b>Dive safe and be a role model</b></li></ol>`}
]
};
