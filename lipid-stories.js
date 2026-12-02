/*
  Lipid stories for Essay Jar (Learn + On call). Same format as spicy.js / clean.js / hints.js:
  one short story per essay part, **bold** = key terms she ticks on the call.
  Spicy is 18+ and opt-in; clean is the default. Hints: [question for her, "answer;keywords"].
  Made by Ibad Siddiqui.
*/
(function () {
  "use strict";
  var SP = window.SPICY = window.SPICY || {};
  var SPT = window.SPICY_TITLES = window.SPICY_TITLES || {};
  var SPX = window.SPICY_TEASE = window.SPICY_TEASE || {};
  var CL = window.CLEAN = window.CLEAN || {};
  var CLT = window.CLEAN_TITLES = window.CLEAN_TITLES || {};
  var CLX = window.CLEAN_TEASE = window.CLEAN_TEASE || {};
  var H = window.CALL_HINTS = window.CALL_HINTS || {};
  var add = function (id, spTitle, sp, spTease, clTitle, cl, clTease, hints) {
    SPT[id] = spTitle; SP[id] = sp; SPX[id] = spTease;
    CLT[id] = clTitle; CL[id] = cl; CLX[id] = clTease;
    H[id] = hints;
  };

  /* L1 Digestion + chylomicrons */
  add(201, "The lube factory", [
    "Fat (**TAG**) is too thick to take in raw. The **mouth and stomach lipases** only nibble the short ones (big in **babies** on milk). The real action is the **small intestine**: **bile acids** are the lube that **emulsify** the fat into tiny drops, **bicarbonate** kills the acid, and **pancreatic lipase** with his wingman **colipase** pulls out the fatty acids at **positions 1 and 3** → **2-monoacylglycerol + 2 fatty acids**.",
    "The bits slide in a **micelle** (bile-acid condom) to the **brush border** and into the gut cell.",
    "Inside, they get glued back into **TAG** and packed into a huge creamy load: the **chylomicron**, mostly **TAG**, tagged with **apoB-48**.",
    "It shoots out through the **lymph**, skipping the liver. **HDL** slips it **apoC-II** and **apoE**; **lipoprotein lipase** on the **capillaries** of **muscle and adipose** milks out the fatty acids. The empty **remnant** crawls to the **liver** via **apoE**."
  ], [
    "Babe, bile acids are lube: they spread the fat thin so lipase can get in. Positions 1 and 3, never the middle.",
    "A chylomicron is a huge load of TAG with an apoB-48 tag. LPL milks it, the remnant goes home to the liver."
  ], "The cargo ship", [
    "Fat (**TAG**) is too chunky to absorb. The **mouth and stomach lipases** only handle short chains (important in **babies** on milk). The main work is in the **small intestine**: **bile acids** **emulsify** the fat like washing-up liquid, **bicarbonate** neutralises the acid, and **pancreatic lipase** with its helper **colipase** cuts at **positions 1 and 3** → **2-monoacylglycerol + 2 fatty acids**.",
    "The pieces ride in a **micelle** to the **brush border** and into the gut cell.",
    "Inside, they are rebuilt into **TAG** and loaded onto a giant cargo ship: the **chylomicron**, mostly **TAG**, flying the **apoB-48** flag.",
    "It leaves through the **lymph**, skipping the liver. **HDL** hands it **apoC-II** and **apoE**; **lipoprotein lipase** on the **capillaries** of **muscle and adipose** unloads the fatty acids. The empty **remnant** sails to the **liver** via **apoE**."
  ], [
    "Bile acids are washing-up liquid: they break the fat into drops so lipase can cut at positions 1 and 3.",
    "Chylomicron = cargo ship of TAG with an apoB-48 flag. LPL unloads it, the remnant docks at the liver."
  ], [
    [["Fat can't be digested in big lumps. What breaks it into drops first?", "bile acids;emulsify"], ["Which enzyme does the main cutting, and who helps it?", "pancreatic lipase;colipase"], ["Where does lipase cut, and what's left?", "positions 1 and 3;2-monoacylglycerol"], ["Who neutralises the stomach acid?", "bicarbonate"]],
    [["How do the pieces travel to the gut cell?", "micelle"]],
    [["What does the gut cell rebuild them into, and what is the package called?", "chylomicron"], ["Which apoprotein tags it?", "apob-48"]],
    [["Which way does the chylomicron leave the gut? Blood or something else?", "lymph"], ["What does HDL give it?", "apoc-ii;apoe"], ["Which enzyme unloads its fat, and where?", "lipoprotein lipase;capillaries"], ["What's left, and where does it go?", "remnant"]]
  ]);

  /* L2 VLDL, LDL, HDL */
  add(202, "Delivery boys and the cleanup boy", [
    "**Lipoproteins**: greasy **core** (**TAG + cholesterol esters**), **phospholipid** skin with **apoproteins**. The more fat, the lower the **density**.",
    "The liver's own delivery boy is **VLDL**, loaded with **endogenous TAG** and wearing **apoB-100**. **HDL** gives him **apoC-II** so **lipoprotein lipase** can strip his TAG, and he shrinks into **IDL**; **hepatic lipase** finishes the job.",
    "What's left is **LDL**: just **cholesterol** and **apoB-100**, delivering to **tissues** through the **LDL receptor**. Too much and he sticks to your arteries: the **bad cholesterol**.",
    "**HDL** is the cleanup boy: born flat (**discoidal**, **apoA-I**) in the **liver**, he swallows **cholesterol** from cells, **LCAT** locks it into **esters** so he gets round and full, and he dumps it back at the **liver**: **reverse cholesterol transport**, the **good cholesterol**. **CETP** lets him swap loads with LDL."
  ], [
    "VLDL is the liver's delivery boy, strip off his TAG and he becomes LDL, all cholesterol, apoB-100.",
    "HDL is the cleanup boy: swallows cholesterol, LCAT makes it stay down, back to the liver. Good boy."
  ], "Delivery vans and the bin lorry", [
    "**Lipoproteins**: oily **core** (**TAG + cholesterol esters**), **phospholipid** shell with **apoproteins**. More fat means lower **density**.",
    "The liver's own delivery van is **VLDL**, carrying **endogenous TAG** with an **apoB-100** licence plate. **HDL** gives it **apoC-II** so **lipoprotein lipase** can unload the TAG, and it shrinks into **IDL**; **hepatic lipase** trims it further.",
    "What's left is **LDL**: only **cholesterol** and **apoB-100**, delivering to **tissues** through the **LDL receptor**. Too much and it parks in your arteries: the **bad cholesterol**.",
    "**HDL** is the bin lorry: built flat (**discoidal**, **apoA-I**) in the **liver**, it collects **cholesterol** from cells, **LCAT** seals it into **esters** so the lorry fills up round, and it empties at the **liver**: **reverse cholesterol transport**, the **good cholesterol**. **CETP** swaps loads with LDL."
  ], [
    "VLDL is the liver's van; unload the TAG and it becomes LDL, a cholesterol van with apoB-100.",
    "HDL is the bin lorry: picks up cholesterol, LCAT packs it, back to the liver."
  ], [
    [["What sits in the core of a lipoprotein, and what's on the surface?", "core;tag + cholesterol esters;phospholipid"], ["How are they classified?", "density"]],
    [["Which lipoprotein carries the liver's own TAG, and what's its apo?", "vldl;endogenous tag;apob-100"], ["What gets him unloaded, and what does he shrink into?", "lipoprotein lipase;idl"]],
    [["What's left after VLDL is unloaded, and what does it carry?", "ldl;cholesterol"], ["How do cells take it in?", "ldl receptor"], ["Good or bad cholesterol?", "bad cholesterol"]],
    [["Where is HDL made and what shape is it at first?", "discoidal;apoa-i"], ["Which enzyme makes HDL keep the cholesterol?", "lcat;esters"], ["Where does HDL take it? What's that called?", "reverse cholesterol transport"]]
  ]);

  /* L3 Enzymes */
  add(203, "The strip club staff", [
    "**Lipoprotein lipase (LPL)** is the stripper on the **capillary walls** (held by **heparan sulfate**), in muscle and fat, not the adult liver. She only unloads the **TAG** of **chylomicrons and VLDL** when **apoC-II** waves money; **apoC-III** and **apoA-II** cockblock her. **Insulin** is the manager who makes her work.",
    "**Hepatic lipase** works the back room in the **liver**: she ignores the big guys and finishes the **remnants**, **IDL** and **HDL**.",
    "**LCAT** is HDL's personal toy: made in the **liver**, she moves a fatty acid from **lecithin** onto **cholesterol** → **cholesterol ester** + **lysolecithin**. Only turned on by **apoA-I**.",
    "**CETP** is the swinger: swaps **cholesterol esters** out of HDL for **TAG**."
  ], [
    "LPL is the stripper on the capillary wall. No apoC-II tip, no show. Insulin is her manager.",
    "LCAT: lecithin gives cholesterol a fatty acid, apoA-I turns her on."
  ], "The harbour workers", [
    "**Lipoprotein lipase (LPL)** is the crane on the **capillary walls** (anchored by **heparan sulfate**), in muscle and fat, not the adult liver. It unloads the **TAG** of **chylomicrons and VLDL** only when **apoC-II** shows the pass; **apoC-III** and **apoA-II** block it. **Insulin** is the foreman who switches it on.",
    "**Hepatic lipase** is the liver's own crane in the **liver**: it ignores the big ships and finishes the **remnants**, **IDL** and **HDL**.",
    "**LCAT** is the packer on HDL: made in the **liver**, it moves a fatty acid from **lecithin** onto **cholesterol** → **cholesterol ester** + **lysolecithin**. Only switched on by **apoA-I**.",
    "**CETP** is the trader: swaps **cholesterol esters** out of HDL for **TAG**."
  ], [
    "LPL is the crane on the capillary wall: apoC-II is the pass, insulin the foreman.",
    "LCAT: fatty acid from lecithin onto cholesterol, apoA-I switches it on."
  ], [
    [["Where does LPL sit, and what holds it there?", "capillary walls;heparan sulfate"], ["Whose fat does it unload?", "chylomicrons and vldl"], ["What switches it on, what blocks it?", "apoc-ii;apoc-iii"], ["Which hormone boosts it?", "insulin"]],
    [["Where is hepatic lipase, and what does it work on?", "hepatic lipase;remnants;idl"]],
    [["What does LCAT do to cholesterol?", "lecithin;cholesterol ester"], ["What's the by-product?", "lysolecithin"], ["What activates LCAT?", "apoa-i"]],
    [["What does CETP swap?", "cetp;cholesterol esters"]]
  ]);

  /* L4 Apoproteins */
  add(204, "Wristbands at the sex club", [
    "**Apolipoproteins** are the wristbands on every fat boat: they give **structure**, turn **enzymes** on or off, and open **receptors**.",
    "**apoA-I**: HDL's VIP band, turns on **LCAT**. **apoA-II**: also on HDL, pumps up **hepatic lipase**, blocks LCAT.",
    "**apoB-48**: chylomicrons only, made by **RNA editing**, can't open the LDL door. **apoB-100**: VLDL, IDL and **LDL**, the key to the **LDL receptor**.",
    "**apoC-II** turns on **LPL**, **apoC-III** turns it off (**inhibits**). **apoD** is **CETP**. **apoE** gets remnants into the **liver**; carry **E4** and **Alzheimer's** comes later."
  ], [
    "C-II turns LPL on, C-III turns it off. B-100 is the key to LDL's door, B-48 can't open it.",
    "A-I turns on LCAT. E is the liver's guest list. E4 = Alzheimer's."
  ], "The festival wristbands", [
    "**Apolipoproteins** are the wristbands on every lipoprotein: they give **structure**, switch **enzymes** on or off, and open **receptors**.",
    "**apoA-I**: HDL's VIP band, switches on **LCAT**. **apoA-II**: also on HDL, boosts **hepatic lipase**, blocks LCAT.",
    "**apoB-48**: chylomicrons only, made by **RNA editing**, can't open the LDL gate. **apoB-100**: VLDL, IDL and **LDL**, the key to the **LDL receptor**.",
    "**apoC-II** switches on **LPL**, **apoC-III** switches it off (**inhibits**). **apoD** is **CETP**. **apoE** gets remnants into the **liver**; the **E4** version is linked to **Alzheimer's**."
  ], [
    "C-II on, C-III off (for LPL). B-100 opens the LDL receptor, B-48 can't.",
    "A-I switches on LCAT. E is the liver's guest list; E4 is linked to Alzheimer's."
  ], [
    [["What are the three jobs of apoproteins?", "structure;enzymes;receptors"]],
    [["Which apo is HDL's main one, and which enzyme does it turn on?", "apoa-i;lcat"], ["What does apoA-II do?", "apoa-ii;hepatic lipase"]],
    [["Which apo is only on chylomicrons, and how is it made?", "apob-48;rna editing"], ["Which apo opens the LDL receptor?", "apob-100;ldl receptor"]],
    [["Which apo switches LPL on, which switches it off?", "apoc-ii;apoc-iii"], ["Which apo is CETP?", "apod"], ["Which apo gets remnants into the liver, and which allele is bad news?", "apoe;e4;alzheimer"]]
  ]);

  /* L5 Activation + carnitine shuttle */
  add(205, "Getting into the dungeon", [
    "A **fatty acid** can't play until it's ready: **acyl-CoA synthetase** puts a **CoA** on it using **ATP → AMP + PPi** (**2 high-energy bonds**). Now it's **acyl-CoA**.",
    "The dungeon (mitochondrial matrix) has a strict **inner membrane**. At the door **CPT I** swaps the CoA for a **carnitine** collar → **acylcarnitine**; the **translocase** walks him through; inside, **CPT II** gives him back his **CoA**.",
    "The bouncer is **malonyl-CoA**: after a meal (**insulin**) he blocks **CPT I** so you don't burn the fat you're making. When you're **fasting** (**glucagon**) the door is open."
  ], [
    "Fatty acid pays ATP to become acyl-CoA. CPT I puts a carnitine collar on him, CPT II takes it off inside.",
    "Malonyl-CoA is the bouncer at CPT I: after dinner nobody gets in."
  ], "The airport security", [
    "A **fatty acid** can't fly until it checks in: **acyl-CoA synthetase** attaches a **CoA** using **ATP → AMP + PPi** (**2 high-energy bonds**). Now it's **acyl-CoA**.",
    "The departure lounge (mitochondrial matrix) is behind the **inner membrane**. At security **CPT I** swaps the CoA for a **carnitine** pass → **acylcarnitine**; the **translocase** carries it through; on the other side **CPT II** gives back the **CoA**.",
    "The guard is **malonyl-CoA**: after a meal (**insulin**) he closes **CPT I** so you don't burn the fat you're making. When **fasting** (**glucagon**) the gate opens."
  ], [
    "Check-in costs ATP (to AMP + PPi). CPT I gives the carnitine pass, CPT II takes it back inside.",
    "Malonyl-CoA guards CPT I: fed = closed, fasting = open."
  ], [
    [["Which enzyme activates a fatty acid, and what does it cost?", "acyl-coa synthetase;atp → amp + ppi"], ["How many high-energy bonds?", "2 high-energy bonds"]],
    [["Which membrane is the problem?", "inner membrane"], ["Who swaps CoA for carnitine at the outer side?", "cpt i;acylcarnitine"], ["Who carries it through, and who gives the CoA back inside?", "translocase;cpt ii"]],
    [["What inhibits CPT I?", "malonyl-coa"], ["When is CPT I off and when is it on?", "insulin;fasting"]]
  ]);

  /* L6 Disorders */
  add(206, "Whiskey dick", [
    "When you're **fasting** your liver and muscles run on **fatty acid oxidation**. Block it anywhere and there's no fuel: **hypoglycemia** with **no ketones** (**hypoketotic**). Can't get it up.",
    "No **carnitine** (**newborns**, **dialysis**): weak, **cramping muscles** and low sugar. **CPT I** broken in the **liver**: low sugar, no ketones. **CPT II** broken in **muscle**: pain and **myoglobinuria** after a hard session.",
    "**Acyl-CoA dehydrogenase** broken: **coma**, **fatty liver**. **MCAD** is the most common: **vomiting**, **lethargy**, coma, **dicarboxylic acids** in the piss.",
    "Odd chains stall without **vitamin B12**: **methylmalonic aciduria**. **Very long chains** need **peroxisomes** first."
  ], [
    "Fat burning blocked = low sugar AND no ketones. CPT I liver, CPT II muscle with brown piss after the gym.",
    "MCAD: the common one. Puking, sleepy, dicarboxylic acids in urine."
  ], "The broken fuel line", [
    "When **fasting**, liver and muscle run on **fatty acid oxidation**. Block the fuel line anywhere: **hypoglycemia** with **no ketones** (**hypoketotic**).",
    "No **carnitine** (**newborns**, **dialysis**): weak, **cramping muscles** and low sugar. **CPT I** broken in the **liver**: low sugar, no ketones. **CPT II** broken in **muscle**: pain and **myoglobinuria** after exercise.",
    "**Acyl-CoA dehydrogenase** broken: **coma**, **fatty liver**. **MCAD** is the most common: **vomiting**, **lethargy**, coma, **dicarboxylic acids** in urine.",
    "Odd chains get stuck without **vitamin B12**: **methylmalonic aciduria**. **Very long chains** need **peroxisomes** first."
  ], [
    "Block fat burning: low sugar with no ketones. CPT I = liver, CPT II = muscle + dark urine after exercise.",
    "MCAD is the common one: vomiting, lethargy, dicarboxylic acids in urine."
  ], [
    [["What happens to blood sugar and ketones when fat burning is blocked?", "hypoglycemia;no ketones"]],
    [["Who gets carnitine deficiency, and what do their muscles do?", "carnitine;cramping muscles"], ["CPT I deficiency: which organ?", "cpt i;liver"], ["CPT II deficiency: which organ, and what's in the urine after exercise?", "cpt ii;myoglobinuria"]],
    [["Which dehydrogenase deficiency is most common?", "mcad"], ["What shows up in the urine?", "dicarboxylic acids"]],
    [["Which vitamin do odd chains need, and what's the disease?", "vitamin b12;methylmalonic aciduria"]]
  ]);

  /* L7 Ketosis */
  add(207, "Her keto diet", [
    "**Ketone bodies**: **acetoacetate**, **β-hydroxybutyrate** and **acetone**, made in the **liver** (which can't use them) for **muscle, heart** and the **brain** when starving.",
    "She's starving (or **diabetic**): **glucagon** high, **insulin** low → **hormone-sensitive lipase** dumps **fatty acids** on the liver; **malonyl-CoA** drops so **CPT I** is wide open; **oxaloacetate** is busy making glucose, so **acetyl-CoA** can't get into Krebs and turns into ketones.",
    "Ketones in blood (**ketonemia**) and piss (**ketonuria**) = **ketosis**. **Acetone** leaves on her **breath**: fruity.",
    "They're **acids**: they use up the **buffers**, **Na+ and K+** leak out in urine, **pH** falls → **ketoacidosis** (**metabolic acidosis**). Judge it by **blood**. **Starvation** = mild. **Type 1 diabetes** = severe, up to **20 mmol/l**, **coma**; fix with **insulin**."
  ], [
    "Starving or diabetic: glucagon up, fat floods the liver, acetyl-CoA can't get into Krebs, so it becomes ketones.",
    "Too many ketones = acid. Buffers gone, pH down: ketoacidosis. Insulin fixes it."
  ], "The pantry on the stranded island", [
    "**Ketone bodies**: **acetoacetate**, **β-hydroxybutyrate** and **acetone**, made in the **liver** (which can't use them) for **muscle, heart** and the **brain** when food runs out.",
    "Stranded and starving (or **diabetic**): **glucagon** high, **insulin** low → **hormone-sensitive lipase** sends **fatty acids** to the liver; **malonyl-CoA** drops so **CPT I** is open; **oxaloacetate** is busy making glucose, so **acetyl-CoA** can't enter Krebs and is turned into ketones.",
    "Ketones in blood (**ketonemia**) and urine (**ketonuria**) = **ketosis**. **Acetone** leaves on the **breath**: fruity.",
    "They're **acids**: they use up the **buffers**, **Na+ and K+** are lost in urine, **pH** falls → **ketoacidosis** (**metabolic acidosis**). Judge it by **blood**. **Starvation** = mild. **Type 1 diabetes** = severe, up to **20 mmol/l**, **coma**; treat with **insulin**."
  ], [
    "Starving or diabetic: fat floods the liver, acetyl-CoA can't enter Krebs, ketones are made.",
    "Ketones are acids: buffers run out, pH falls, ketoacidosis. Insulin is the fix."
  ], [
    [["Name the three ketone bodies.", "acetoacetate;β-hydroxybutyrate;acetone"], ["Who makes them, and can it use them?", "liver"]],
    [["Which hormones are up and down?", "glucagon;insulin"], ["Which lipase dumps fat on the liver?", "hormone-sensitive lipase"], ["Why can't acetyl-CoA just go into Krebs?", "oxaloacetate"]],
    [["What's it called with ketones in blood and urine?", "ketonemia;ketonuria;ketosis"], ["Which one comes out on the breath?", "breath"]],
    [["Why does pH fall?", "buffers;na+ and k+"], ["What's the condition called, and how do you judge it?", "ketoacidosis;blood"], ["Mild in what, severe in what?", "starvation;type 1 diabetes"], ["What's the treatment?", "insulin"]]
  ]);

  /* L8 Citrate shuttle */
  add(208, "Sneaking him past her parents", [
    "**Acetyl-CoA** is made inside the **mitochondria**, but the party (**fatty acid synthesis**) is in the **cytosol**, and the **inner membrane** won't let him out.",
    "So he hides inside **citrate** (**citrate synthase** joins him to **oxaloacetate**), climbs out through the **citrate transporter**, and **ATP-citrate lyase** pulls him out of hiding. The **oxaloacetate** goes home the long way: **malate**, then **malic enzyme** turns it into **pyruvate** and leaves a tip: **NADPH**.",
    "The party needs **NADPH**: **14** for one **palmitate**. It comes from the **pentose phosphate pathway** (the main one), **malic enzyme**, and cytosolic **isocitrate dehydrogenase**."
  ], [
    "Acetyl-CoA can't leave the mitochondria, so he hides in citrate. ATP-citrate lyase lets him out.",
    "NADPH: pentose phosphate pathway, malic enzyme, isocitrate dehydrogenase. 14 for one palmitate."
  ], "The smuggler at the border", [
    "**Acetyl-CoA** is made inside the **mitochondria**, but **fatty acid synthesis** happens in the **cytosol**, and the **inner membrane** won't let it through.",
    "So it's smuggled inside **citrate** (**citrate synthase** joins it to **oxaloacetate**), crosses through the **citrate transporter**, and **ATP-citrate lyase** unpacks it. The **oxaloacetate** returns the long way: **malate**, then **malic enzyme** turns it into **pyruvate** and pays a toll: **NADPH**.",
    "Synthesis needs **NADPH**: **14** for one **palmitate**. It comes from the **pentose phosphate pathway** (the main one), **malic enzyme**, and cytosolic **isocitrate dehydrogenase**."
  ], [
    "Acetyl-CoA is smuggled out inside citrate; ATP-citrate lyase unpacks it in the cytosol.",
    "NADPH sources: pentose phosphate pathway, malic enzyme, cytosolic isocitrate dehydrogenase."
  ], [
    [["Where is acetyl-CoA made, and where are fatty acids made?", "mitochondria;cytosol"], ["What's stopping it?", "inner membrane"]],
    [["What does acetyl-CoA hide inside to get out?", "citrate synthase;oxaloacetate"], ["Which enzyme releases it in the cytosol?", "atp-citrate lyase"], ["How does oxaloacetate get back, and what's the bonus?", "malic enzyme;pyruvate"]],
    [["How many NADPH for one palmitate?", "14"], ["Name the three sources of NADPH.", "pentose phosphate pathway;isocitrate dehydrogenase"]]
  ]);
})();

(function () {
  "use strict";
  var add = function (id, spTitle, sp, spTease, clTitle, cl, clTease, hints) {
    window.SPICY_TITLES[id] = spTitle; window.SPICY[id] = sp; window.SPICY_TEASE[id] = spTease;
    window.CLEAN_TITLES[id] = clTitle; window.CLEAN[id] = cl; window.CLEAN_TEASE[id] = clTease;
    window.CALL_HINTS[id] = hints;
  };

  /* L9 ACC regulation */
  add(209, "The chastity cage", [
    "**Acetyl-CoA carboxylase (ACC)** is the lock on fat-making: **acetyl-CoA + CO2 + ATP → malonyl-CoA**, with **biotin**. The **committed step**, so it's watched closely.",
    "**Citrate** (lots of fuel) makes the units grab each other into a long hard **polymer**: active. **Palmitoyl-CoA** (the finished product) makes them go soft as **monomers**.",
    "The cage: **glucagon** and **adrenaline** (via **PKA**) and **AMPK** lock it with a **phosphate** → less active. **Insulin** sends a **phosphatase** with the key → unlocked, active.",
    "Long term: **carbs**, **insulin** and **thyroid hormones** build more ACC (**induction**); **starvation**, **fat-rich diet** and **diabetes** build less."
  ], [
    "Citrate makes ACC hard (polymer), palmitoyl-CoA makes it go soft (monomer).",
    "Glucagon puts the phosphate cage on, insulin's phosphatase takes it off."
  ], "The factory switch", [
    "**Acetyl-CoA carboxylase (ACC)** is the main switch of fat-making: **acetyl-CoA + CO2 + ATP → malonyl-CoA**, with **biotin**. The **committed step**, so it's tightly controlled.",
    "**Citrate** (lots of fuel) links the units into a long **polymer**: active. **Palmitoyl-CoA** (the finished product) breaks them into **monomers**: inactive.",
    "The safety lock: **glucagon** and **adrenaline** (via **PKA**) and **AMPK** add a **phosphate** → less active. **Insulin** sends a **phosphatase** to remove it → active.",
    "Long term: **carbs**, **insulin** and **thyroid hormones** make more ACC (**induction**); **starvation**, **fat-rich diet** and **diabetes** make less."
  ], [
    "Citrate links ACC into an active polymer; palmitoyl-CoA splits it into monomers.",
    "Phosphate on = off (glucagon, AMPK). Insulin's phosphatase turns it back on."
  ], [
    [["What reaction does ACC do, and with which vitamin?", "malonyl-coa;biotin"], ["Why is it the one that's regulated?", "committed step"]],
    [["What activates it allosterically, and what shape does it take?", "citrate;polymer"], ["What inhibits it?", "palmitoyl-coa;monomers"]],
    [["Which hormones switch it off, and how?", "glucagon;pka;phosphate"], ["Which other kinase turns it off when energy is low?", "ampk"], ["How does insulin switch it on?", "insulin;phosphatase"]],
    [["What makes the body build more ACC?", "thyroid hormones;induction"], ["When is less made?", "starvation;fat-rich diet"]]
  ]);

  /* L10 FAS */
  add(210, "The 69", [
    "**Fatty acid synthase** is a big **multienzyme complex** in the **cytosol**: **two identical subunits**.",
    "Each guy has **7 enzymes** (catalytic domains) plus one long arm, the **acyl carrier protein (ACP)**: **ketoacyl synthase**, **reductase**, **dehydratase**, **thioesterase**…",
    "The tip of the ACP arm is **4'-phosphopantetheine** (from **pantothenic acid**, vitamin B5) with an **–SH** that holds the chain.",
    "They lie **head-to-tail** (69): the **ACP-SH** of one meets the **cysteine-SH** of the other, that's one **functional unit**. Acetyl on the cysteine, **malonyl** on ACP, they join (**CO2** pops out), reduce with **NADPH**, and after **7 cycles** the **thioesterase** releases **palmitate**."
  ], [
    "Fatty acid synthase is two identical guys in a 69: ACP of one meets cysteine of the other.",
    "ACP's tip is 4'-phosphopantetheine. Seven laps and thioesterase pops out palmitate."
  ], "The two-person relay team", [
    "**Fatty acid synthase** is a big **multienzyme complex** in the **cytosol**: **two identical subunits**.",
    "Each runner has **7 enzymes** (catalytic domains) plus one long arm, the **acyl carrier protein (ACP)**: **ketoacyl synthase**, **reductase**, **dehydratase**, **thioesterase**…",
    "The tip of the ACP arm is **4'-phosphopantetheine** (from **pantothenic acid**, vitamin B5) with an **–SH** that holds the chain like a baton.",
    "They stand **head-to-tail**: the **ACP-SH** of one faces the **cysteine-SH** of the other, that's one **functional unit**. Acetyl on the cysteine, **malonyl** on ACP, they join (**CO2** leaves), reduce with **NADPH**, and after **7 cycles** the **thioesterase** releases **palmitate**."
  ], [
    "Two identical runners head-to-tail: ACP of one, cysteine of the other = one working unit.",
    "ACP holds the chain on 4'-phosphopantetheine. Seven laps, thioesterase, palmitate."
  ], [
    [["What kind of enzyme is it and how many subunits?", "multienzyme complex;two identical subunits"]],
    [["How many enzyme domains, plus what?", "7 enzymes;acyl carrier protein"], ["Name some of the domains.", "ketoacyl synthase;thioesterase"]],
    [["What's the prosthetic group on ACP?", "4'-phosphopantetheine"], ["Which vitamin is it from?", "pantothenic acid"]],
    [["How do the two subunits lie?", "head-to-tail"], ["What makes one functional unit?", "acp-sh;cysteine-sh;functional unit"], ["What's the final product and after how many cycles?", "7 cycles;palmitate"]]
  ]);

  /* L11 Eicosanoids */
  add(211, "The group chat after the party", [
    "**Eicosanoids** come from **20-carbon** **arachidonic acid**, which **phospholipase A2** pulls out of membranes. They're **local hormones**: made on the spot, **short-lived**, gossip only to the neighbours.",
    "Two routes: **cyclooxygenase** makes **prostaglandins**, **prostacyclin** and **thromboxane**; **lipoxygenase** makes **leukotrienes** and **lipoxins**. **Omega-6** gives the inflammatory ones, **omega-3** (EPA) the chilled ones.",
    "**Thromboxane A2** from **platelets**: clump and squeeze (**aggregation**, **vasoconstriction**). **Prostacyclin** from the **endothelium**: relax and don't stick. **PGE2**: **fever**, **pain**, less stomach acid. **LTB4** calls in the **leukocytes**. **LTC4, D4, E4** squeeze the **bronchi** in **asthma** and **allergy**."
  ], [
    "Thromboxane says clot and squeeze, prostacyclin says relax and don't stick. They're opposites.",
    "Leukotrienes C4, D4, E4 tighten the bronchi. Asthma."
  ], "The office gossip", [
    "**Eicosanoids** come from **20-carbon** **arachidonic acid**, released from membranes by **phospholipase A2**. They're **local hormones**: made on the spot, **short-lived**, only talk to neighbours.",
    "Two routes: **cyclooxygenase** makes **prostaglandins**, **prostacyclin** and **thromboxane**; **lipoxygenase** makes **leukotrienes** and **lipoxins**. **Omega-6** gives the inflammatory ones, **omega-3** (EPA) the calm ones.",
    "**Thromboxane A2** from **platelets**: stick and squeeze (**aggregation**, **vasoconstriction**). **Prostacyclin** from the **endothelium**: relax and don't stick. **PGE2**: **fever**, **pain**, less stomach acid. **LTB4** calls in the **leukocytes**. **LTC4, D4, E4** tighten the **bronchi** in **asthma** and **allergy**."
  ], [
    "Thromboxane: clot and squeeze. Prostacyclin: relax, don't stick.",
    "LTB4 calls white cells; LTC4/D4/E4 tighten the airways."
  ], [
    [["Where do eicosanoids come from, and who releases it?", "arachidonic acid;phospholipase a2"], ["What kind of hormones are they?", "local hormones"]],
    [["Which enzyme makes prostaglandins and thromboxane?", "cyclooxygenase"], ["Which enzyme makes leukotrienes?", "lipoxygenase"], ["Omega-6 or omega-3: which is more inflammatory?", "omega-6;omega-3"]],
    [["What does thromboxane do, and where is it made?", "thromboxane a2;platelets"], ["What's its opposite?", "prostacyclin;endothelium"], ["Which leukotrienes cause asthma?", "ltc4, d4, e4;bronchi"], ["What does LTB4 do?", "ltb4;leukocytes"]]
  ]);

  /* L12 COX, drugs, LOX */
  add(212, "The twin brothers at the bar", [
    "**Cyclooxygenase** (**prostaglandin H synthase**) has two hands: **cyclooxygenase** and **peroxidase**, making **PGH2**. Then each tissue's own **synthase**: **thromboxane synthase** in platelets, **prostacyclin synthase** in the endothelium. Twins: **COX-1** is always around (**constitutive**: platelets, stomach, kidney); **COX-2** only shows up when things get hot (**inducible**, **inflammation**).",
    "**Aspirin** cockblocks both forever (**irreversible**, **acetylation**); **platelets** can't make more, so no clotting for their whole life. **Ibuprofen** and **indomethacin** just stand in the way (**competitive**). **Coxibs** only block **COX-2**. Block COX-1 and the stomach gets **ulcers**. **Glucocorticoids** block **phospholipase A2**, killing the whole party.",
    "The other bar: **5-lipoxygenase** → **5-HPETE** → **LTA4**; **LTA4 hydrolase** → **LTB4**. **12-** and **15-lipoxygenase** make their own HPETEs."
  ], [
    "COX-1 is always there, COX-2 only when you're inflamed. Aspirin cockblocks both forever.",
    "5-lipoxygenase makes 5-HPETE, then LTA4, then LTA4 hydrolase makes LTB4."
  ], "The twin firefighters", [
    "**Cyclooxygenase** (**prostaglandin H synthase**) has two activities: **cyclooxygenase** and **peroxidase**, making **PGH2**. Then each tissue's own **synthase**: **thromboxane synthase** in platelets, **prostacyclin synthase** in the endothelium. Twins: **COX-1** is always on duty (**constitutive**: platelets, stomach, kidney); **COX-2** only called out to fires (**inducible**, **inflammation**).",
    "**Aspirin** blocks both for good (**irreversible**, **acetylation**); **platelets** can't make more, so the block lasts their whole life. **Ibuprofen** and **indomethacin** only compete (**competitive**). **Coxibs** block only **COX-2**. Block COX-1 and the stomach gets **ulcers**. **Glucocorticoids** block **phospholipase A2**, stopping everything upstream.",
    "The other station: **5-lipoxygenase** → **5-HPETE** → **LTA4**; **LTA4 hydrolase** → **LTB4**. **12-** and **15-lipoxygenase** make their own HPETEs."
  ], [
    "COX-1 always on duty, COX-2 only at the fire. Aspirin blocks both for good.",
    "5-lipoxygenase: 5-HPETE, LTA4, then LTA4 hydrolase makes LTB4."
  ], [
    [["What is cyclooxygenase's other name and its two activities?", "prostaglandin h synthase;peroxidase"], ["What's the difference between COX-1 and COX-2?", "constitutive;inducible"], ["Which synthases follow?", "thromboxane synthase;prostacyclin synthase"]],
    [["How does aspirin block COX?", "aspirin;irreversible;acetylation"], ["Why does aspirin stop clotting so long?", "platelets"], ["How do ibuprofen and indomethacin work?", "competitive"], ["Which drugs hit only COX-2?", "coxibs"], ["What do glucocorticoids block?", "glucocorticoids;phospholipase a2"]],
    [["Which enzyme starts the leukotriene path, and what does it make?", "5-lipoxygenase;5-hpete;lta4"], ["Which enzyme makes LTB4?", "lta4 hydrolase"]]
  ]);

  /* L13 TAG breakdown */
  add(213, "The sugar daddy's vault", [
    "**TAG** gets broken into **fatty acids + glycerol** in three places: the gut (**pancreatic lipase**), the blood vessels (**lipoprotein lipase** on chylomicrons and VLDL) and inside the **adipocyte** (**lipolysis**).",
    "In the fat cell three lipases take one fatty acid each: **ATGL** (TAG → DAG), **hormone-sensitive lipase** (DAG → MAG), **monoacylglycerol lipase** (→ glycerol). **Perilipin** guards the fat drop.",
    "The robbers: **glucagon**, **adrenaline**, **ACTH** → **cAMP** → **PKA** **phosphorylates** the lipase: **active**. The cop: **insulin** sends a **phosphatase**, lipase goes soft (**dephosphorylated**).",
    "The fatty acids ride **albumin** to muscle and liver for **β-oxidation**. **Glycerol** goes to the **liver** (**glycerol kinase**) to make **glucose**."
  ], [
    "Glucagon and adrenaline phosphorylate hormone-sensitive lipase: vault open. Insulin locks it.",
    "Fatty acids ride albumin. Glycerol goes to the liver to make glucose."
  ], "The bank vault heist", [
    "**TAG** is broken into **fatty acids + glycerol** in three places: the gut (**pancreatic lipase**), the blood vessels (**lipoprotein lipase** on chylomicrons and VLDL) and inside the **adipocyte** (**lipolysis**).",
    "In the fat cell three lipases each take one fatty acid: **ATGL** (TAG → DAG), **hormone-sensitive lipase** (DAG → MAG), **monoacylglycerol lipase** (→ glycerol). **Perilipin** guards the fat drop.",
    "The robbers: **glucagon**, **adrenaline**, **ACTH** → **cAMP** → **PKA** **phosphorylates** the lipase: **active**. The police: **insulin** sends a **phosphatase**, the lipase is **dephosphorylated** and stops.",
    "Fatty acids ride **albumin** to muscle and liver for **β-oxidation**. **Glycerol** goes to the **liver** (**glycerol kinase**) to make **glucose**."
  ], [
    "Glucagon and adrenaline: cAMP, PKA, phosphorylated lipase, vault open. Insulin closes it.",
    "Fatty acids on albumin; glycerol to the liver for glucose."
  ], [
    [["What does TAG break into?", "fatty acids + glycerol"], ["Which lipase in the blood vessels?", "lipoprotein lipase"], ["What's it called inside the fat cell?", "lipolysis"]],
    [["Name the three lipases in the fat cell.", "atgl;hormone-sensitive lipase;monoacylglycerol lipase"]],
    [["Which hormones turn lipolysis on?", "glucagon;adrenaline"], ["Through which messenger and kinase?", "camp;pka"], ["Is the active lipase phosphorylated or not?", "phosphorylates"], ["Who switches it off, and how?", "insulin;phosphatase"]],
    [["How do fatty acids travel in the blood?", "albumin"], ["Where does glycerol go, and what does it become?", "glycerol kinase;glucose"]]
  ]);

  /* L14 Cholesterol synthesis regulation */
  add(214, "The porn studio boss", [
    "**HMG-CoA reductase** directs the cholesterol studio: **HMG-CoA → mevalonate** with **2 NADPH**, the **rate-limiting** step. Short-lived, so four bosses control him.",
    "Boss 1, hormones on the spot: **glucagon** → **PKA** → **phosphorylated** = he's off. **Insulin** → **phosphatase** → **dephosphorylated** = he's on.",
    "Boss 2, the casting call: when cholesterol is low, **SREBP-2** is released from the **ER** by **SCAP**, cut in the **Golgi** by **S1P and S2P**, and runs to the **nucleus** to hire more reductase and more **LDL receptors**. Lots of **cholesterol** keeps SREBP stuck in the ER.",
    "Boss 3: too much sterol and he's fired: **ubiquitin**, **proteasome**. Boss 4: **insulin** and **thyroid** hire, **glucagon** and **glucocorticoids** fire. And **statins** just tie him up."
  ], [
    "HMG-CoA reductase is off when phosphorylated (glucagon), on when dephosphorylated (insulin).",
    "Low cholesterol: SREBP-2 escapes the ER, gets cut in the Golgi, hires more reductase and LDL receptors."
  ], "The bakery manager", [
    "**HMG-CoA reductase** runs the cholesterol bakery: **HMG-CoA → mevalonate** with **2 NADPH**, the **rate-limiting** step. He doesn't last long, so four bosses control him.",
    "Boss 1, hormones right now: **glucagon** → **PKA** → **phosphorylated** = off. **Insulin** → **phosphatase** → **dephosphorylated** = on.",
    "Boss 2, hiring: when cholesterol is low, **SREBP-2** is released from the **ER** by **SCAP**, cut in the **Golgi** by **S1P and S2P**, and goes to the **nucleus** to order more reductase and more **LDL receptors**. Lots of **cholesterol** keeps SREBP stuck in the ER.",
    "Boss 3: too much sterol and he's fired: **ubiquitin**, **proteasome**. Boss 4: **insulin** and **thyroid** hire, **glucagon** and **glucocorticoids** fire. And **statins** block him directly."
  ], [
    "Reductase: phosphorylated = off (glucagon), dephosphorylated = on (insulin).",
    "Low cholesterol: SREBP-2 goes ER to Golgi to nucleus and orders more reductase and LDL receptors."
  ], [
    [["What's the key enzyme and what does it make?", "hmg-coa reductase;hmg-coa → mevalonate"], ["What does it use?", "2 nadph"]],
    [["Which form is active, phosphorylated or dephosphorylated?", "phosphorylated;dephosphorylated"], ["Which hormone switches it off, and through which kinase?", "glucagon;pka"], ["How does insulin switch it on?", "phosphatase"]],
    [["Which transcription factor controls the gene?", "srebp-2"], ["Who escorts it and where is it cut?", "scap;golgi"], ["Which proteases cut it?", "s1p and s2p"], ["What genes does it switch on?", "ldl receptors"]],
    [["How is the enzyme destroyed when sterols are high?", "ubiquitin;proteasome"], ["Which hormones raise it, which lower it?", "thyroid;glucocorticoids"], ["Which drugs block it?", "statins"]]
  ]);

  /* L15 LDL receptors */
  add(215, "The glory hole", [
    "The **LDL receptor** is the hole in the cell wall, built for **apoB-100** (and **apoE**). It takes **LDL**, also **VLDL**, **IDL** and remnants.",
    "LDL slides in by **endocytosis** (clathrin-coated pit). In the **endosome** an **H+ pump** makes it **acidic**, LDL lets go, and the receptor is **recycled** back to the wall. The **lysosome** digests LDL and frees the **cholesterol**.",
    "Once the cell is full of cholesterol: it **inhibits HMG-CoA reductase**, makes **fewer LDL receptors** (via SREBP-2), and stores the rest with **ACAT** as **esters**. Cell runs low (**statins**) → **more receptors**.",
    "**LRP** also takes **apoE** remnants and doesn't care about cholesterol. The **scavenger receptor** on **macrophages** swallows **oxidised LDL** nonstop → **foam cells**. Broken LDL receptors = **familial hypercholesterolemia**."
  ], [
    "LDL receptor takes apoB-100. Acid in the endosome, LDL lets go, receptor goes back for more.",
    "Cell full of cholesterol: less HMG-CoA reductase, fewer receptors, ACAT stores the rest."
  ], "The revolving door", [
    "The **LDL receptor** is the revolving door in the cell wall, shaped for **apoB-100** (and **apoE**). It takes **LDL**, also **VLDL**, **IDL** and remnants.",
    "LDL comes in by **endocytosis** (clathrin-coated pit). In the **endosome** an **H+ pump** makes it **acidic**, LDL lets go, and the receptor is **recycled** back to the surface. The **lysosome** digests LDL and frees the **cholesterol**.",
    "Once the cell has enough cholesterol: it **inhibits HMG-CoA reductase**, makes **fewer LDL receptors** (via SREBP-2), and stores the rest with **ACAT** as **esters**. When the cell runs low (**statins**) → **more receptors**.",
    "**LRP** also takes **apoE** remnants and ignores cholesterol levels. The **scavenger receptor** on **macrophages** swallows **oxidised LDL** without stopping → **foam cells**. Broken LDL receptors = **familial hypercholesterolemia**."
  ], [
    "The LDL receptor binds apoB-100; acid in the endosome releases LDL and the receptor is recycled.",
    "Full of cholesterol: reductase down, fewer receptors, ACAT stores esters."
  ], [
    [["Which apo does the LDL receptor recognise?", "apob-100;apoe"]],
    [["How does LDL get in?", "endocytosis"], ["What makes LDL let go in the endosome?", "h+ pump;acidic"], ["What happens to the receptor?", "recycled"], ["Where is LDL digested?", "lysosome"]],
    [["What does the released cholesterol do to synthesis?", "inhibits hmg-coa reductase"], ["What does it do to the receptors?", "fewer ldl receptors"], ["Which enzyme stores it?", "acat"], ["What happens with statins?", "more receptors"]],
    [["Which other receptor takes apoE remnants?", "lrp"], ["Which receptor makes foam cells?", "scavenger receptor;oxidised ldl"], ["What disease comes from broken LDL receptors?", "familial hypercholesterolemia"]]
  ]);

  /* L16 Atherosclerosis */
  add(216, "The frat party in the artery wall", [
    "**Atherosclerosis**: **plaques** in the **intima** of big arteries. It starts when the door is kicked in: **endothelial injury** from **high blood pressure**, **high cholesterol**, **smoking**, **diabetes**. High **LDL**, low **HDL**.",
    "**LDL** crashes into the **intima** and goes off: **oxidised LDL**. It's **toxic** to the endothelium and calls the **monocytes**; the wall puts up sticky **adhesion molecules** (**VCAM-1**, **ICAM-1**).",
    "Monocytes become **macrophages** and eat oxLDL through the **scavenger receptor** with no 'I'm full': bloated **foam cells**, the **fatty streak**. **Smooth muscle cells** move in and build a **fibrous cap** over a **necrotic core**.",
    "The cap thins and **ruptures**, **platelets** pile on, a **thrombus** blocks the artery: **myocardial infarction**, **stroke**."
  ], [
    "LDL gets into the artery wall and goes off (oxidised). Macrophages eat it with no off-switch: foam cells.",
    "Fibrous cap cracks, platelets pile on, clot: heart attack."
  ], "The squatters in the wall", [
    "**Atherosclerosis**: **plaques** in the **intima** of big arteries. It starts with a damaged door: **endothelial injury** from **high blood pressure**, **high cholesterol**, **smoking**, **diabetes**. High **LDL**, low **HDL**.",
    "**LDL** squats in the **intima** and goes off: **oxidised LDL**. It's **toxic** to the endothelium and calls the **monocytes**; the wall puts up sticky **adhesion molecules** (**VCAM-1**, **ICAM-1**).",
    "Monocytes become **macrophages** and eat oxLDL through the **scavenger receptor** with no stop signal: bloated **foam cells**, the **fatty streak**. **Smooth muscle cells** move in and build a **fibrous cap** over a **necrotic core**.",
    "The cap thins and **ruptures**, **platelets** pile on, a **thrombus** blocks the artery: **myocardial infarction**, **stroke**."
  ], [
    "LDL squats in the wall and oxidises; macrophages eat it nonstop and become foam cells.",
    "Cap ruptures, platelets, clot: heart attack or stroke."
  ], [
    [["Where in the artery do plaques form?", "intima;plaques"], ["What starts it?", "endothelial injury"], ["Name some causes.", "high blood pressure;smoking"]],
    [["What happens to LDL in the wall?", "oxidised ldl"], ["Which cells get called in?", "monocytes"], ["What sticky molecules does the wall put out?", "adhesion molecules;vcam-1"]],
    [["What do monocytes turn into, and through which receptor do they eat?", "macrophages;scavenger receptor"], ["What are the bloated cells called, and the first lesion?", "foam cells;fatty streak"], ["Who builds the cap?", "smooth muscle cells;fibrous cap"]],
    [["What happens when the cap breaks?", "ruptures;thrombus"], ["What are the results?", "myocardial infarction;stroke"]]
  ]);
})();

(function () {
  "use strict";
  var add = function (id, spTitle, sp, spTease, clTitle, cl, clTease, hints) {
    window.SPICY_TITLES[id] = spTitle; window.SPICY[id] = sp; window.SPICY_TEASE[id] = spTease;
    window.CLEAN_TITLES[id] = clTitle; window.CLEAN[id] = cl; window.CLEAN_TEASE[id] = clTease;
    window.CALL_HINTS[id] = hints;
  };

  /* L17 Elimination of cholesterol + lowering */
  add(217, "Kicking him out the back door", [
    "You can't burn cholesterol: the **ring can't be broken**. The only way out is through the **liver** into **bile**. **HDL** drags it in from the tissues (**reverse cholesterol transport**). The liver turns half into **bile acids** (**7α-hydroxylase**) and dumps half as **free cholesterol**: about **1 g a day**. Gut **bacteria** make **coprostanol** and it leaves in your shit, but **95%** of bile acids sneak back in the **ileum** (**enterohepatic circulation**).",
    "Kicking it lower: **diet** and exercise (a little). **Statins** tie up **HMG-CoA reductase** → the liver grows **more LDL receptors** and sucks LDL out of the blood. **Bile acid sequestrants** stop bile acids coming back, so the liver burns more cholesterol. **Niacin** cuts **VLDL** and raises HDL. **Fibrates** boost **LPL** and drop **TAG**. **Ezetimibe** blocks gut **absorption**."
  ], [
    "Cholesterol only leaves through the back door: liver, bile, shit. 95% of the bile acids come back in the ileum.",
    "Statins block the reductase, so the liver grows more LDL receptors. Sequestrants make it burn more for bile."
  ], "The rubbish chute", [
    "You can't burn cholesterol: the **ring can't be broken**. The only exit is the **liver** into **bile**. **HDL** brings it in from the tissues (**reverse cholesterol transport**). The liver turns half into **bile acids** (**7α-hydroxylase**) and sends half out as **free cholesterol**: about **1 g a day**. Gut **bacteria** make **coprostanol** and it leaves in the stool, but **95%** of bile acids are reabsorbed in the **ileum** (**enterohepatic circulation**).",
    "Lowering it: **diet** and exercise (a little). **Statins** block **HMG-CoA reductase** → the liver makes **more LDL receptors** and pulls LDL out of the blood. **Bile acid sequestrants** stop bile acids coming back, so the liver uses more cholesterol. **Niacin** cuts **VLDL** and raises HDL. **Fibrates** boost **LPL** and lower **TAG**. **Ezetimibe** blocks gut **absorption**."
  ], [
    "Cholesterol only leaves via the liver into bile, about 1 g a day; 95% of bile acids come back.",
    "Statins block the reductase, the liver makes more LDL receptors, blood LDL falls."
  ], [
    [["Why can't the body burn cholesterol?", "ring can't be broken"], ["What's the only exit?", "bile"], ["Who brings cholesterol back from tissues?", "hdl;reverse cholesterol transport"], ["Two forms it leaves in?", "bile acids;free cholesterol"], ["How much comes back, and where?", "95%;ileum"]],
    [["How do statins lower LDL?", "statins;more ldl receptors"], ["How do sequestrants work?", "bile acid sequestrants"], ["What do niacin and fibrates do?", "niacin;fibrates"]]
  ]);

  /* L18 Bile acids */
  add(218, "The bubble bath", [
    "**Bile acids** are **C24** soap made from **cholesterol** in the **liver**. **Primary**: **cholic acid** and **chenodeoxycholic acid**. Clipped to **glycine** or **taurine** (**conjugated**) they're better soap: **bile salts**. Gut **bacteria** rough them up into **secondary**: **deoxycholic** and **lithocholic**.",
    "Jobs: the only real way to **get rid of cholesterol**, keep cholesterol dissolved so no **gallstones**, **emulsify** fat for lipase, make **micelles** to absorb fat and fat-soluble vitamins. **95%** come back (**enterohepatic circulation**).",
    "Making them: **7α-hydroxylase** (**CYP7A1**: **O2**, **NADPH**, **vitamin C**) is the slow step. **12α-hydroxylase** for cholic acid. The tail is trimmed (**propionyl-CoA** leaves) → **cholyl-CoA**, then glycine or taurine in the **peroxisomes**.",
    "Control: **cholesterol** turns the gene **on**, returning bile acids turn it **off** through **FXR**. And this enzyme is active when **phosphorylated**, the opposite of HMG-CoA reductase."
  ], [
    "Bile acids are soap from cholesterol: cholic and chenodeoxycholic, clipped to glycine or taurine.",
    "7α-hydroxylase is the slow step. Bile acids coming back tell FXR to stop it."
  ], "The soap factory", [
    "**Bile acids** are **C24** soap made from **cholesterol** in the **liver**. **Primary**: **cholic acid** and **chenodeoxycholic acid**. Joined to **glycine** or **taurine** (**conjugated**) they work better: **bile salts**. Gut **bacteria** change them into **secondary**: **deoxycholic** and **lithocholic**.",
    "Jobs: the only real way to **get rid of cholesterol**, keep cholesterol dissolved so no **gallstones**, **emulsify** fat for lipase, form **micelles** to absorb fat and fat-soluble vitamins. **95%** are recycled (**enterohepatic circulation**).",
    "Making them: **7α-hydroxylase** (**CYP7A1**: **O2**, **NADPH**, **vitamin C**) is the slow step. **12α-hydroxylase** for cholic acid. The side chain is trimmed (**propionyl-CoA** leaves) → **cholyl-CoA**, then glycine or taurine in the **peroxisomes**.",
    "Control: **cholesterol** turns the gene **on**, returning bile acids turn it **off** through **FXR**. This enzyme is active when **phosphorylated**, the opposite of HMG-CoA reductase."
  ], [
    "Primary bile acids: cholic and chenodeoxycholic, conjugated with glycine or taurine.",
    "7α-hydroxylase is the slow step; returning bile acids switch it off through FXR."
  ], [
    [["What are bile acids made from, and where?", "cholesterol;liver"], ["Name the primary bile acids.", "cholic acid;chenodeoxycholic acid"], ["What are they conjugated with?", "glycine;taurine"], ["Name the secondary ones.", "deoxycholic;lithocholic"]],
    [["What are their jobs?", "get rid of cholesterol;emulsify;micelles"], ["What disease do they prevent?", "gallstones"], ["How many are recycled?", "95%"]],
    [["Which enzyme is the slow step, and what does it need?", "7α-hydroxylase;nadph;vitamin c"], ["Which enzyme makes the cholic branch?", "12α-hydroxylase"], ["What leaves when the tail is trimmed?", "propionyl-coa;cholyl-coa"]],
    [["What turns the gene on, and what turns it off?", "cholesterol;fxr"], ["Is the active enzyme phosphorylated?", "phosphorylated"]]
  ]);

  /* L19 Adrenal steroids */
  add(219, "The three-floor brothel", [
    "Everything starts from **cholesterol**. In the **mitochondria** **desmolase** (**side-chain cleavage**) cuts the tail: **pregnenolone**, the slow step. Then **progesterone** and **hydroxylases** finish the job.",
    "Three floors, the deeper the sexier: **glomerulosa** = salt (**aldosterone**), **fasciculata** = sugar (**cortisol**), **reticularis** = sex (**androgens**, **DHEA**).",
    "Who calls them: **CRH** → **ACTH** → **cAMP** for cortisol and androgens, and cortisol shuts them up (**negative feedback**). Aldosterone is called by **angiotensin II** and high **potassium**.",
    "**Cortisol** raises **glucose** (**gluconeogenesis**), breaks down **muscle protein** and **fat**, and is **anti-inflammatory** (blocks **phospholipase A2**). **Aldosterone** keeps **sodium** (and water) and dumps **potassium** and H+. Adrenal **androgens** are weak."
  ], [
    "Salt, sugar, sex: glomerulosa aldosterone, fasciculata cortisol, reticularis androgens. Deeper = sexier.",
    "Desmolase cuts cholesterol to pregnenolone first. ACTH calls cortisol, angiotensin II calls aldosterone."
  ], "The three-floor department store", [
    "Everything starts from **cholesterol**. In the **mitochondria** **desmolase** (**side-chain cleavage**) cuts the tail: **pregnenolone**, the slow step. Then **progesterone** and **hydroxylases** finish each product.",
    "Three floors: **glomerulosa** = salt (**aldosterone**), **fasciculata** = sugar (**cortisol**), **reticularis** = sex hormones (**androgens**, **DHEA**).",
    "Who places the orders: **CRH** → **ACTH** → **cAMP** for cortisol and androgens, and cortisol cancels the orders (**negative feedback**). Aldosterone is ordered by **angiotensin II** and high **potassium**.",
    "**Cortisol** raises **glucose** (**gluconeogenesis**), breaks down **muscle protein** and **fat**, and is **anti-inflammatory** (blocks **phospholipase A2**). **Aldosterone** keeps **sodium** (and water) and gets rid of **potassium** and H+. Adrenal **androgens** are weak."
  ], [
    "Salt, sugar, sex: glomerulosa, fasciculata, reticularis.",
    "Desmolase makes pregnenolone first; ACTH for cortisol, angiotensin II for aldosterone."
  ], [
    [["What's the first and slow step?", "desmolase;pregnenolone"], ["Where does it happen?", "mitochondria"]],
    [["Which zone makes what?", "glomerulosa;fasciculata;reticularis"]],
    [["What controls cortisol?", "crh;acth"], ["How does cortisol stop itself?", "negative feedback"], ["What controls aldosterone?", "angiotensin ii;potassium"]],
    [["What does cortisol do to sugar and protein?", "glucose;gluconeogenesis;muscle protein"], ["Why is it anti-inflammatory?", "anti-inflammatory;phospholipase a2"], ["What does aldosterone do?", "sodium"]]
  ]);

  /* L20 Sex hormones */
  add(220, "The honeymoon", [
    "All sex hormones come from **cholesterol**: **desmolase** → **pregnenolone** → **progesterone** → **androgens** → **estrogens** (by **aromatase**).",
    "Him: **LH** hits the **Leydig cells** → **testosterone**; **5α-reductase** makes **DHT**, ten times stronger. Her: **LH** on the **theca cells** makes androgens, **FSH** lets the **granulosa cells**' **aromatase** turn them into **estradiol**. After ovulation the **corpus luteum** pumps **progesterone**; in pregnancy the **placenta** takes over.",
    "The bosses: **GnRH** from the hypothalamus → **LH** and **FSH**. Testosterone and estradiol shut them up (**negative feedback**), except mid-cycle: high estradiol → **LH surge** → **ovulation** (**positive feedback**).",
    "**Androgens**: **male** traits, **sperm**, muscle. **Estrogens**: **female** traits, the cycle. **Progesterone**: keeps the **pregnancy** going."
  ], [
    "LH on Leydig cells makes testosterone, 5α-reductase makes DHT. Aromatase turns his stuff into her estradiol.",
    "Mid-cycle estradiol flips the feedback to positive: LH surge, ovulation."
  ], "The orchestra and its conductor", [
    "All sex hormones come from **cholesterol**: **desmolase** → **pregnenolone** → **progesterone** → **androgens** → **estrogens** (by **aromatase**).",
    "In men: **LH** acts on the **Leydig cells** → **testosterone**; **5α-reductase** makes **DHT**, ten times stronger. In women: **LH** on the **theca cells** makes androgens, **FSH** lets the **granulosa cells**' **aromatase** turn them into **estradiol**. After ovulation the **corpus luteum** makes **progesterone**; in pregnancy the **placenta** takes over.",
    "The conductors: **GnRH** from the hypothalamus → **LH** and **FSH**. Testosterone and estradiol quieten them (**negative feedback**), except mid-cycle: high estradiol → **LH surge** → **ovulation** (**positive feedback**).",
    "**Androgens**: **male** traits, **sperm**, muscle. **Estrogens**: **female** traits, the cycle. **Progesterone**: keeps the **pregnancy** going."
  ], [
    "LH on Leydig cells: testosterone; 5α-reductase: DHT. Aromatase in granulosa cells: estradiol.",
    "Mid-cycle estradiol gives positive feedback: LH surge, ovulation."
  ], [
    [["What's the order from cholesterol to estrogens?", "pregnenolone;progesterone;androgens"], ["Which enzyme makes estrogens?", "aromatase"]],
    [["Which cells make testosterone, under which hormone?", "leydig cells;lh"], ["What makes DHT?", "5α-reductase;dht"], ["Which ovarian cells make estradiol, under which hormone?", "granulosa cells;fsh;estradiol"], ["Where does progesterone come from?", "corpus luteum;placenta"]],
    [["What's the hypothalamic hormone?", "gnrh"], ["How do testosterone and estradiol control LH and FSH?", "negative feedback"], ["What's the exception mid-cycle?", "lh surge;positive feedback"]],
    [["What does progesterone do?", "pregnancy"], ["What do androgens do?", "male;sperm"]]
  ]);

  /* L21 RAAS */
  add(221, "The cock pump", [
    "Pressure drops, he goes soft. The **kidney**'s **juxtaglomerular cells** notice (**low blood pressure**, low **sodium**, **sympathetic**) and release **renin**.",
    "**Renin** cuts **angiotensinogen** from the **liver** → **angiotensin I**; **ACE** in the **lungs** makes **angiotensin II**. Angiotensin II pumps him up: **vasoconstriction**, **aldosterone**, **ADH**, **thirst**.",
    "**Aldosterone** from the **zona glomerulosa** makes the **collecting duct** keep **sodium** and **water** (volume up, pressure up) and dump **potassium** and H+.",
    "Pressure back up → **renin** goes quiet (**negative feedback**). Too hard all the time? **ACE inhibitors** (-prils), **ARBs** (-sartans), **spironolactone**."
  ], [
    "Low pressure: kidney releases renin, angiotensinogen to angiotensin I, ACE in the lungs makes angiotensin II.",
    "Angiotensin II squeezes vessels and calls aldosterone: keep salt and water, lose potassium."
  ], "The garden hose", [
    "Water pressure drops. The **kidney**'s **juxtaglomerular cells** notice (**low blood pressure**, low **sodium**, **sympathetic**) and release **renin**.",
    "**Renin** cuts **angiotensinogen** from the **liver** → **angiotensin I**; **ACE** in the **lungs** makes **angiotensin II**. Angiotensin II squeezes the hose: **vasoconstriction**, **aldosterone**, **ADH**, **thirst**.",
    "**Aldosterone** from the **zona glomerulosa** makes the **collecting duct** keep **sodium** and **water** (volume up, pressure up) and get rid of **potassium** and H+.",
    "Pressure back up → **renin** falls (**negative feedback**). For high blood pressure: **ACE inhibitors** (-prils), **ARBs** (-sartans), **spironolactone**."
  ], [
    "Low pressure: renin, angiotensin I, ACE in the lungs, angiotensin II.",
    "Angiotensin II squeezes vessels and calls aldosterone: keep Na+ and water, lose K+."
  ], [
    [["Which cells release renin, and what triggers them?", "juxtaglomerular cells;low blood pressure"]],
    [["What does renin cut, and where is it made?", "angiotensinogen;angiotensin i"], ["Which enzyme makes angiotensin II, and where?", "ace;lungs"], ["What does angiotensin II do?", "vasoconstriction;aldosterone"]],
    [["Where is aldosterone made?", "zona glomerulosa"], ["What does it make the kidney keep and lose?", "sodium;potassium"]],
    [["What switches renin off?", "negative feedback"], ["Which drugs block the system?", "ace inhibitors;arbs"]]
  ]);

  /* L22 Adipose tissue */
  add(222, "Thick thighs and cuddles", [
    "**White fat**: big round cells with **one huge fat drop**, the **energy store**, **subcutaneous** and **visceral** (the visceral is more active). **Brown fat**: small cells, **many small drops**, packed with **mitochondria** carrying **thermogenin (UCP1)**, wired to **noradrenaline** nerves.",
    "**Thermogenin** **uncouples** the mitochondria so energy becomes **heat**, not ATP: the human hot-water bottle (**newborns**, cold). White fat fills up with **insulin** (**LPL**, **GLUT4**) and empties with **glucagon** and **adrenaline** (**hormone-sensitive lipase**). And it's an **endocrine organ**, not just padding.",
    "It talks through **adipokines**: **leptin** (I'm full), **adiponectin** (insulin-sensitive), **resistin** (**insulin resistance**), **adipsin**, **visfatin**, plus **TNF-α**, **IL-6** and **PAI-1**."
  ], [
    "White fat stores, brown fat burns: thermogenin uncouples, energy comes out as heat. That's why I'm warm.",
    "Fat talks: leptin, adiponectin, resistin, TNF-α. It's an organ."
  ], "The warehouse and the heater", [
    "**White fat**: big round cells with **one huge fat drop**, the **energy store**, **subcutaneous** and **visceral** (the visceral is more active). **Brown fat**: small cells, **many small drops**, packed with **mitochondria** carrying **thermogenin (UCP1)**, wired to **noradrenaline** nerves.",
    "**Thermogenin** **uncouples** the mitochondria so energy becomes **heat**, not ATP: a built-in heater (**newborns**, cold). White fat fills up with **insulin** (**LPL**, **GLUT4**) and empties with **glucagon** and **adrenaline** (**hormone-sensitive lipase**). And it's an **endocrine organ**, not just padding.",
    "It sends messages through **adipokines**: **leptin** (I'm full), **adiponectin** (insulin-sensitive), **resistin** (**insulin resistance**), **adipsin**, **visfatin**, plus **TNF-α**, **IL-6** and **PAI-1**."
  ], [
    "White fat is the warehouse, brown fat is the heater: thermogenin makes heat instead of ATP.",
    "Fat is an endocrine organ: leptin, adiponectin, resistin, TNF-α."
  ], [
    [["What do white fat cells look like?", "one huge fat drop"], ["What's special about brown fat cells?", "many small drops;mitochondria;thermogenin (ucp1)"]],
    [["What does thermogenin do?", "uncouples;heat"], ["Which hormone fills white fat, through what?", "insulin;lpl"], ["Which lipase empties it?", "hormone-sensitive lipase"], ["What kind of organ is it now considered?", "endocrine organ"]],
    [["Name the adipokines.", "leptin;adiponectin;resistin"], ["Which inflammatory cytokines?", "tnf-α;il-6"]]
  ]);

  /* L23 Leptin and adiponectin */
  add(223, "The 'I'm full' safeword", [
    "**Leptin** is the **adipocytes**' safeword to the **hypothalamus**: the more **fat**, the more leptin. It shuts up **neuropeptide Y** (hunger) and turns on **α-MSH** (satiety) → **eat less**, **burn more**. Its receptor **Ob-Rb** signals through **JAK2** and **STAT3**.",
    "Born with **no leptin**: endless hunger, **severe obesity**, fixed with **leptin injections**. Usually obese people have tons of leptin but the brain stops listening: **leptin resistance**, blocked by **SOCS3**.",
    "**Adiponectin** is the opposite: **less fat, more adiponectin**. It keeps you **insulin-sensitive** (**antidiabetic**) and your arteries clean (**antiatherogenic**). Low in **type 2 diabetes**, **atherosclerosis**, **fatty liver**."
  ], [
    "Leptin is your fat's safeword: enough. It shuts up neuropeptide Y. Obese brains ignore it: leptin resistance.",
    "Adiponectin goes down when fat goes up. It keeps you insulin-sensitive."
  ], "The food delivery app", [
    "**Leptin** is the **adipocytes**' 'order complete' message to the **hypothalamus**: more **fat**, more leptin. It switches off **neuropeptide Y** (hunger) and switches on **α-MSH** (satiety) → **eat less**, **burn more**. Its receptor **Ob-Rb** signals through **JAK2** and **STAT3**.",
    "Born with **no leptin**: endless hunger, **severe obesity**, treated with **leptin injections**. Usually obese people have lots of leptin but the brain ignores it: **leptin resistance**, blocked by **SOCS3**.",
    "**Adiponectin** is the opposite: **less fat, more adiponectin**. It keeps you **insulin-sensitive** (**antidiabetic**) and your arteries clean (**antiatherogenic**). Low in **type 2 diabetes**, **atherosclerosis**, **fatty liver**."
  ], [
    "Leptin says 'order complete': less neuropeptide Y, more α-MSH. Obese brains ignore it.",
    "Adiponectin falls as fat rises; it keeps you insulin-sensitive."
  ], [
    [["Who makes leptin and where does it act?", "adipocytes;hypothalamus"], ["What does it do to hunger signals?", "neuropeptide y;α-msh"], ["Which receptor and pathway?", "ob-rb;jak2"]],
    [["What happens with no leptin, and the treatment?", "severe obesity;leptin injections"], ["Why doesn't leptin work in most obese people?", "leptin resistance;socs3"]],
    [["How does adiponectin change with fat?", "less fat, more adiponectin"], ["What does it do?", "insulin-sensitive;antiatherogenic"], ["Where is it low?", "type 2 diabetes"]]
  ]);

  /* L24 Liver */
  add(224, "The madam who runs the house", [
    "The **liver** runs every lipid in the house. Fasting: it pulls in **30%** of the **free fatty acids**, sends them through **CPT I** (shut by **malonyl-CoA** after meals) into **β-oxidation**, and turns spare **acetyl-CoA** into **ketone bodies** for everyone else; she never uses them herself.",
    "Fed: she makes fat from sugar (**acetyl-CoA carboxylase**, **fatty acid synthase**), builds **TAG** and **phospholipids** on **glycerol-3-phosphate**, makes the **apoproteins**, ships TAG out in **VLDL**, sends out **HDL**, and takes back **remnants**, **IDL** and **LDL**.",
    "She makes **cholesterol** (**HMG-CoA reductase**) and turns it into **bile acids** (**7α-hydroxylase**), clipped to **glycine** and **taurine**, out through the **bile**.",
    "Too much **alcohol**: **NADH** piles up, more **glycerol-3-phosphate**, more fat. If VLDL can't leave (no **choline**/**methionine**, **acetaldehyde** damage) the fat stays: **fatty liver**, then **cirrhosis**."
  ], [
    "The liver makes ketones for everyone and never eats them. She ships TAG out in VLDL.",
    "Alcohol: NADH up, fat stuck inside, fatty liver."
  ], "The city hall", [
    "The **liver** is lipid headquarters. Fasting: it takes **30%** of the **free fatty acids**, sends them through **CPT I** (closed by **malonyl-CoA** after meals) into **β-oxidation**, and turns spare **acetyl-CoA** into **ketone bodies** for other tissues; it can't use them itself.",
    "Fed: it makes fat from sugar (**acetyl-CoA carboxylase**, **fatty acid synthase**), builds **TAG** and **phospholipids** on **glycerol-3-phosphate**, makes the **apoproteins**, ships TAG out in **VLDL**, sends out **HDL**, and takes back **remnants**, **IDL** and **LDL**.",
    "It makes **cholesterol** (**HMG-CoA reductase**) and turns it into **bile acids** (**7α-hydroxylase**), joined to **glycine** and **taurine**, out through the **bile**.",
    "Too much **alcohol**: **NADH** builds up, more **glycerol-3-phosphate**, more fat. If VLDL can't leave (no **choline**/**methionine**, **acetaldehyde** damage) the fat stays: **fatty liver**, then **cirrhosis**."
  ], [
    "The liver makes ketone bodies for others but can't use them. TAG leave in VLDL.",
    "Alcohol raises NADH and traps fat: fatty liver."
  ], [
    [["How much of the blood's fatty acids does the liver take?", "30%"], ["Which enzyme controls entry into mitochondria, and what blocks it?", "cpt i;malonyl-coa"], ["What does it make from spare acetyl-CoA?", "ketone bodies"]],
    [["Which enzymes make fat from sugar?", "acetyl-coa carboxylase;fatty acid synthase"], ["What does it build TAG on?", "glycerol-3-phosphate"], ["How does it ship TAG out?", "vldl"], ["What lipoproteins does it take back?", "remnants;ldl"]],
    [["Which enzyme makes cholesterol?", "hmg-coa reductase"], ["Which enzyme makes bile acids?", "7α-hydroxylase"], ["What are they joined to?", "glycine;taurine"]],
    [["What does alcohol do?", "alcohol;nadh"], ["Why does fat get stuck?", "choline;acetaldehyde"], ["What's the disease?", "fatty liver"]]
  ]);
})();
