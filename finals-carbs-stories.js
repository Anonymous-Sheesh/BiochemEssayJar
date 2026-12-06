/*
  Carbohydrate stories (Learn + On call). **bold** = key words she ticks. Spicy is opt-in; clean is default.
  Hints: [question for the quizmaster, "keyword;keyword"] — each keyword is part of a bold term in both versions.
  Made by Ibad Siddiqui.
*/
(function () {
  "use strict";
  var add = function (id, spTitle, sp, spTease, clTitle, cl, clTease, hints) {
    window.SPICY_TITLES[id] = spTitle; window.SPICY[id] = sp; window.SPICY_TEASE[id] = spTease;
    window.CLEAN_TITLES[id] = clTitle; window.CLEAN[id] = cl; window.CLEAN_TEASE[id] = clTease;
    window.CALL_HINTS[id] = hints;
  };

  add(501, "Give and take", [
    "Every relationship has two moods. **Catabolism** is the breakup: big things get torn apart, it's **oxidative** and it releases energy as **ATP** and **NADH**. **Anabolism** is moving in together: building, **reductive**, paid with ATP and **NADPH**. It happens in **three stages**: polymers to monomers, monomers to **acetyl-CoA**, then the **TCA cycle** and chain burn it.",
    "A **metabolic pathway** is a chain of enzyme steps. Breaking up and getting back together are never the exact same road: the **irreversible steps** use **different enzymes**, so each direction can be controlled. The TCA cycle swings both ways: **amphibolic**.",
    "Different rooms for different moods: **cytosol** for glycolysis, PPP and fat building; **mitochondria** for PDH, TCA, β-oxidation and OxPhos. Some pathways use **two compartments** and need **shuttles**.",
    "Who's in charge? The **rate-limiting enzymes**. Fast control: **allosteric** signals and **phosphorylation** by hormones. Slow control: **induction** and **repression**. **Insulin** says 'build and store', **glucagon** and **adrenaline** say 'break and release'."
  ], ["Two moods: breaking up and building up. Which one makes NADPH?", "Ask him the three stages, then reward him."],
  "The city economy", [
    "A city's economy has two crews. **Catabolism** demolishes: big molecules broken down, **oxidative**, releasing **ATP** and **NADH**. **Anabolism** constructs: **reductive**, paid with ATP and **NADPH**. There are **three stages**: polymers to monomers, monomers to **acetyl-CoA**, then the **TCA cycle** and respiratory chain.",
    "A **metabolic pathway** is a sequence of enzyme steps. Demolition and construction never use exactly the same road: the **irreversible steps** use **different enzymes**, so each can be controlled. The TCA cycle serves both crews: **amphibolic**.",
    "Each crew has its district: **cytosol** for glycolysis, PPP and fatty acid synthesis; **mitochondria** for PDH, TCA, β-oxidation and OxPhos. Some pathways cross **two compartments** using **shuttles**.",
    "The managers are the **rate-limiting enzymes**. Fast control: **allosteric** effectors and **phosphorylation** after hormone signals. Slow control: **induction** and **repression** of enzyme amount. **Insulin** means build and store; **glucagon** and **adrenaline** mean break down and release."
  ], ["Ask him the three stages of catabolism.", "Ask why synthesis and breakdown can't use the same enzymes."], [
    [["Catabolism vs anabolism?", "catabolism;anabolism"], ["Three stages?", "three stages;acetyl-coa"]],
    [["Why aren't the two directions the same road?", "irreversible steps;different enzymes"], ["Which pathway serves both?", "amphibolic"]],
    [["Which pathways are in which compartment?", "cytosol;mitochondria"]],
    [["Fast vs slow control?", "allosteric;phosphorylation;induction"], ["Which hormones?", "insulin;glucagon"]]
  ]);

  add(502, "The merry-go-round", [
    "The **TCA cycle** spins in the **mitochondrial matrix**. **Acetyl-CoA** climbs on and leaves as **2 CO₂**. It's the final common road for sugar, fat and protein, and it's **amphibolic**: it also lends parts for building.",
    "**Citrate synthase** marries **oxaloacetate** and acetyl-CoA into **citrate**. **Aconitase** shifts the OH: **isocitrate**. **Isocitrate dehydrogenase** pulls the first CO₂ and NADH: **α-ketoglutarate**. The **α-ketoglutarate dehydrogenase** complex (TPP, lipoate, CoA, FAD, NAD⁺) pulls the second: **succinyl-CoA**. **Succinyl-CoA synthetase** pays a **GTP**. **Succinate dehydrogenase** hands over **FADH₂**: fumarate. **Fumarase** adds water: malate. **Malate dehydrogenase** pays the last NADH and oxaloacetate is free again.",
    "One ride pays **3 NADH**, **1 FADH₂** and **1 GTP**: **12 ATP**.",
    "Three bouncers control the ride: **citrate synthase**, **isocitrate dehydrogenase** (the boss) and α-KG dehydrogenase. Too much **ATP** and **NADH** and they slow down; **ADP** and **Ca²⁺** wake them up. When parts get borrowed, **pyruvate carboxylase** with **biotin** refills oxaloacetate: **anaplerosis**."
  ], ["One ride, 12 rewards. Ask him to count them.", "Name the three bouncers."],
  "The carousel", [
    "The **TCA cycle** turns in the **mitochondrial matrix**. **Acetyl-CoA** gets on and leaves as **2 CO₂**. It's the common final pathway for sugar, fat and protein, and it's **amphibolic**: it also supplies building blocks.",
    "**Citrate synthase** joins **oxaloacetate** and acetyl-CoA into **citrate**. **Aconitase** moves the OH: **isocitrate**. **Isocitrate dehydrogenase** releases the first CO₂ and NADH: **α-ketoglutarate**. The **α-ketoglutarate dehydrogenase** complex (TPP, lipoate, CoA, FAD, NAD⁺) releases the second: **succinyl-CoA**. **Succinyl-CoA synthetase** makes a **GTP**. **Succinate dehydrogenase** gives **FADH₂**: fumarate. **Fumarase** adds water: malate. **Malate dehydrogenase** makes the last NADH and oxaloacetate is back.",
    "One turn pays **3 NADH**, **1 FADH₂** and **1 GTP**: **12 ATP**.",
    "Three control points: **citrate synthase**, **isocitrate dehydrogenase** (main) and α-KG dehydrogenase. **ATP** and **NADH** slow them; **ADP** and **Ca²⁺** speed them up. When intermediates are used for synthesis, **pyruvate carboxylase** with **biotin** refills oxaloacetate: **anaplerosis**."
  ], ["Ask him to name all 8 stations in order.", "Ask how many ATP per turn and how."], [
    [["Where and what does it burn?", "tca cycle;mitochondrial matrix;acetyl-coa"], ["Why amphibolic?", "amphibolic"]],
    [["Name the stations in order.", "citrate;isocitrate;α-ketoglutarate;succinyl-coa"], ["Where are the two CO₂ released?", "isocitrate dehydrogenase;α-ketoglutarate dehydrogenase"], ["Which step makes FADH₂?", "succinate dehydrogenase"]],
    [["Energy balance?", "3 nadh;1 fadh₂;12 atp"]],
    [["Control points?", "citrate synthase;isocitrate dehydrogenase"], ["What activates and inhibits?", "adp;ca²⁺;atp"], ["What is anaplerosis?", "anaplerosis;pyruvate carboxylase;biotin"]]
  ]);

  add(503, "First date dinner", [
    "Dinner arrives: **starch**, **sucrose**, **lactose** and a bit of **fibre**. Fibre is the friend who never gets digested (**cellulose**, β-1,4): gut bacteria **ferment** it into **short-chain fatty acids**.",
    "**Salivary α-amylase** starts nibbling in the mouth (needs **Cl⁻**), **pancreatic α-amylase** does the heavy work. The **brush border** finishes: **sucrase-isomaltase**, **glucoamylase**, **lactase**.",
    "Only singles get through the door: **monosaccharides**. Glucose and galactose need a Na⁺ plus-one, **SGLT1**; fructose walks in alone through **GLUT5**. All leave through **GLUT2**. Muscle and fat only open **GLUT4** when **insulin** asks. Inside, **hexokinase** puts a ring on it: **glucose-6-phosphate**, trapped and ready.",
    "If **lactase** is missing (**lactose intolerance**), bacteria party on the lactose: gas, bloating, **diarrhoea**."
  ], ["Only singles get in. Which door does fructose use?", "Who's the Na⁺ plus-one?"],
  "From plate to cell", [
    "The meal contains **starch**, **sucrose**, **lactose** and **fibre**. Fibre (**cellulose**, β-1,4) isn't digested: bacteria **ferment** it into **short-chain fatty acids**.",
    "**Salivary α-amylase** starts in the mouth (activated by **Cl⁻**), **pancreatic α-amylase** does most of the work. The **brush border** finishes: **sucrase-isomaltase**, **glucoamylase**, **lactase**.",
    "Only **monosaccharides** are absorbed. Glucose and galactose enter with Na⁺ through **SGLT1**; fructose uses **GLUT5**. All exit through **GLUT2**. Muscle and fat use **GLUT4**, opened by **insulin**. Inside cells **hexokinase** makes **glucose-6-phosphate**, which traps glucose.",
    "Without **lactase** (**lactose intolerance**), bacteria ferment lactose: gas, bloating and **diarrhoea**."
  ], ["Ask which enzymes digest starch, in order.", "Ask him the three glucose transporters and where they are."], [
    [["What happens to fibre?", "cellulose;ferment;short-chain fatty acids"]],
    [["Which amylases?", "salivary α-amylase;pancreatic α-amylase"], ["Brush-border enzymes?", "brush border;sucrase-isomaltase;lactase"]],
    [["How are sugars absorbed?", "monosaccharides;sglt1;glut5;glut2"], ["Which transporter needs insulin?", "glut4"], ["What traps glucose?", "hexokinase;glucose-6-phosphate"]],
    [["Lactose intolerance mechanism?", "lactose intolerance;diarrhoea"]]
  ]);

  add(504, "Splitting the bill", [
    "**Glycolysis** happens in the **cytosol** of every cell; **red blood cells** live on it. First you invest: **hexokinase** spends an ATP (**glucose-6-phosphate**), **PFK-1** spends another (**fructose-1,6-bisphosphate**) and commits. **Aldolase** splits the bill in two and **triose phosphate isomerase** makes both halves equal.",
    "Now each half pays back: **GAPDH** gives an **NADH** and makes **1,3-bisphosphoglycerate**; **phosphoglycerate kinase** pays an ATP; **enolase** makes the hottest molecule, **PEP**; **pyruvate kinase** pays the last ATP. The bosses: **hexokinase**, **PFK-1** (loves **fructose-2,6-bisphosphate** and AMP) and **pyruvate kinase**.",
    "No oxygen in the room? **LDH** hands NADH to pyruvate: **lactate**, so NAD⁺ is free to keep going. With oxygen, pyruvate goes upstairs to the mitochondrion and the **PDH complex** turns it into **acetyl-CoA**: **TPP**, **lipoate**, CoA, **FAD**, NAD⁺. **PDH kinase** turns it off, the phosphatase turns it on.",
    "Quickie without oxygen: **2 ATP**. Full night with oxygen: **38 ATP**. Cytosolic NADH can't get through the inner membrane, so it uses the **glycerol-phosphate shuttle** (2 ATP) or the **malate-aspartate shuttle** (3 ATP)."
  ], ["Spend 2, earn 4. Ask him where.", "Without oxygen he gets only 2. With oxygen? 38."],
  "The chocolate bar", [
    "**Glycolysis** runs in the **cytosol** of every cell; **red blood cells** rely on it. Investment first: **hexokinase** spends ATP (**glucose-6-phosphate**), **PFK-1** spends a second (**fructose-1,6-bisphosphate**), the committed step. **Aldolase** breaks the bar in two and **triose phosphate isomerase** makes both halves the same.",
    "Each half pays back: **GAPDH** gives **NADH** and makes **1,3-bisphosphoglycerate**; **phosphoglycerate kinase** gives ATP; **enolase** makes **PEP**; **pyruvate kinase** gives the last ATP. Control points: **hexokinase**, **PFK-1** (activated by **fructose-2,6-bisphosphate** and AMP) and **pyruvate kinase**.",
    "Without oxygen, **LDH** gives the NADH to pyruvate, making **lactate** and freeing NAD⁺. With oxygen, pyruvate enters mitochondria and the **PDH complex** makes **acetyl-CoA**, using **TPP**, **lipoate**, CoA, **FAD** and NAD⁺. **PDH kinase** switches it off, the phosphatase switches it on.",
    "Anaerobic yield: **2 ATP**. Aerobic: **38 ATP**. Cytosolic NADH enters via the **glycerol-phosphate shuttle** (2 ATP) or the **malate-aspartate shuttle** (3 ATP)."
  ], ["Ask him which 3 enzymes control glycolysis.", "Ask the 5 cofactors of PDH."], [
    [["Where does glycolysis happen?", "glycolysis;cytosol;red blood cells"], ["Which steps spend ATP?", "hexokinase;pfk-1"], ["What splits the sugar?", "aldolase;triose phosphate isomerase"]],
    [["Where is NADH made?", "gapdh;1,3-bisphosphoglycerate"], ["Where is ATP made?", "phosphoglycerate kinase;pyruvate kinase"], ["What activates PFK-1?", "fructose-2,6-bisphosphate"]],
    [["What happens without oxygen?", "ldh;lactate"], ["PDH and its cofactors?", "pdh complex;tpp;lipoate;fad"], ["How is PDH switched off?", "pdh kinase"]],
    [["Yields?", "2 atp;38 atp"], ["The two shuttles?", "glycerol-phosphate shuttle;malate-aspartate shuttle"]]
  ]);

  add(505, "The side hustle", [
    "Glucose has a side hustle: the **pentose phosphate pathway** in the **cytosol**. No ATP here; it makes **NADPH** and **ribose-5-phosphate**. It's busiest in **liver**, fat, adrenal, gonads and **red blood cells**.",
    "Oxidative phase: **G6PD**, the boss, takes glucose-6-phosphate and makes the first **NADPH**; **lactonase** opens the ring; **6-phosphogluconate dehydrogenase** makes the second NADPH and kicks out **CO₂**, leaving **ribulose-5-phosphate**. It's **irreversible**.",
    "Non-oxidative phase: a swap party. **Isomerase** makes ribose-5-P, **epimerase** makes xylulose-5-P, **transketolase** (with **TPP**) swaps 2 carbons, **transaldolase** swaps 3, and leftovers go back as **fructose-6-phosphate** and GAP. All **reversible**.",
    "**NADPH** shuts G6PD up when there's enough; **insulin** makes more of it. NADPH builds **fatty acids** and **cholesterol** and keeps **glutathione** loaded. Without G6PD (**G6PD deficiency**), red cells can't defend themselves: fava beans or **primaquine** and they burst, **haemolysis**."
  ], ["No ATP, just NADPH. Ask him who the boss is.", "Fava beans and red cells — what happens?"],
  "The side job", [
    "Glucose has a side job: the **pentose phosphate pathway** in the **cytosol**. It makes **NADPH** and **ribose-5-phosphate**, not ATP. It's busiest in **liver**, adipose tissue, adrenal cortex, gonads and **red blood cells**.",
    "Oxidative phase: **G6PD**, the rate-limiting enzyme, oxidises glucose-6-phosphate and makes the first **NADPH**; **lactonase** opens the ring; **6-phosphogluconate dehydrogenase** makes the second NADPH and releases **CO₂**, leaving **ribulose-5-phosphate**. This phase is **irreversible**.",
    "Non-oxidative phase: a carbon-swap shop. **Isomerase** makes ribose-5-P, **epimerase** makes xylulose-5-P, **transketolase** (with **TPP**) moves 2 carbons, **transaldolase** moves 3, and leftovers return as **fructose-6-phosphate** and GAP. These steps are **reversible**.",
    "**NADPH** inhibits G6PD; **insulin** induces it. NADPH builds **fatty acids** and **cholesterol** and keeps **glutathione** reduced. In **G6PD deficiency**, red cells can't protect themselves: fava beans or **primaquine** cause **haemolysis**."
  ], ["Ask what the pathway makes and where it's busiest.", "Ask him to explain G6PD deficiency haemolysis."], [
    [["What does the PPP make?", "pentose phosphate pathway;nadph;ribose-5-phosphate"], ["Where is it active?", "liver;red blood cells"]],
    [["Rate-limiting enzyme?", "g6pd"], ["What happens in the oxidative phase?", "6-phosphogluconate dehydrogenase;co₂;ribulose-5-phosphate"]],
    [["Which enzymes swap carbons?", "transketolase;transaldolase;tpp"], ["What do leftovers become?", "fructose-6-phosphate"]],
    [["How is it regulated?", "nadph;insulin"], ["What is NADPH used for?", "fatty acids;cholesterol;glutathione"], ["G6PD deficiency?", "g6pd deficiency;haemolysis;primaquine"]]
  ]);

  add(506, "Changing outfits", [
    "**Fructose** goes to the **liver**. **Fructokinase** gives it a phosphate (**fructose-1-phosphate**), **aldolase B** splits it into **DHAP** and **glyceraldehyde**, **triose kinase** finishes the job. It sneaks in below **PFK-1**, skipping the bouncer, so too much fructose turns straight into **fat**. Glucose can also become **sorbitol** via **aldose reductase**.",
    "No fructokinase (**essential fructosuria**)? Nobody cares, it's harmless. No **aldolase B** (**hereditary fructose intolerance**)? Fructose-1-P hogs all the phosphate, ATP crashes: **hypoglycaemia**, vomiting, liver damage after fruit.",
    "**Galactose** from milk: **galactokinase** tags it, **GALT** swaps it with **UDP-glucose** to make **glucose-1-phosphate**, and the **epimerase** recycles UDP-galactose. UDP-galactose also makes **lactose** and glycoproteins.",
    "No GALT: **galactosaemia**. Babies on milk get vomiting, jaundice, liver failure, **cataracts** and brain damage; stop the milk. No galactokinase: only **galactitol** and cataracts."
  ], ["Fructose skips the bouncer. Which bouncer?", "Milk is poison for which baby?"],
  "Side entrances", [
    "**Fructose** is handled by the **liver**. **Fructokinase** makes **fructose-1-phosphate**, **aldolase B** splits it into **DHAP** and **glyceraldehyde**, and **triose kinase** finishes. It enters below **PFK-1**, skipping regulation, so excess fructose drives **fat** synthesis. Glucose can also become **sorbitol** via **aldose reductase**.",
    "Missing fructokinase (**essential fructosuria**) is harmless. Missing **aldolase B** (**hereditary fructose intolerance**): fructose-1-P traps phosphate, ATP falls, causing **hypoglycaemia**, vomiting and liver damage after fruit.",
    "**Galactose** from milk: **galactokinase** phosphorylates it, **GALT** swaps it with **UDP-glucose** to make **glucose-1-phosphate**, and the **epimerase** recycles UDP-galactose. UDP-galactose also makes **lactose** and glycoproteins.",
    "Missing GALT: **galactosaemia**. Babies on milk get vomiting, jaundice, liver failure, **cataracts** and brain damage; remove milk. Missing galactokinase: only **galactitol** and cataracts."
  ], ["Ask him the three fructose enzymes.", "Ask which disorder is harmless and which is dangerous."], [
    [["Fructose pathway in liver?", "fructokinase;aldolase b;triose kinase"], ["Why does fructose make fat easily?", "pfk-1;fat"]],
    [["Harmless fructose disorder?", "essential fructosuria"], ["Dangerous one and why?", "hereditary fructose intolerance;hypoglycaemia"]],
    [["Galactose pathway?", "galactokinase;galt;udp-glucose"], ["What else does UDP-galactose make?", "lactose"]],
    [["Galactosaemia symptoms?", "galactosaemia;cataracts"], ["Galactokinase deficiency?", "galactitol"]]
  ]);

  add(507, "Making up", [
    "**Gluconeogenesis** makes new glucose from **lactate**, **glycerol** and **amino acids** in the **liver** (and **kidney**) when you're **fasting**. **Fatty acids** can't help: PDH only goes one way.",
    "Three one-way bridges need detours. Bridge 1: **pyruvate carboxylase** (with **biotin**, in the mitochondrion) makes **oxaloacetate**, it sneaks out as **malate**, and **PEPCK** spends **GTP** to make **PEP**. Bridge 2: **fructose-1,6-bisphosphatase**. Bridge 3: **glucose-6-phosphatase**, only in liver and kidney, never in **muscle**. Making up costs **6** high-energy bonds.",
    "Partners send back their leftovers: the **Cori cycle** (lactate from muscle and red cells), the **glucose-alanine cycle** (alanine from muscle, which also brings nitrogen), and **glycerol** from fat.",
    "Who decides? **Fructose-2,6-bisphosphate** low means gluconeogenesis on. **Glucagon** and **cortisol** make the detour enzymes; **insulin** stops them. **Acetyl-CoA** pushes pyruvate carboxylase. And **alcohol** ruins everything: high NADH, no gluconeogenesis, **hypoglycaemia**."
  ], ["Three one-way bridges, four detour enzymes. Make him name them.", "Why can't fat make glucose?"],
  "Driving uphill", [
    "**Gluconeogenesis** makes glucose from **lactate**, **glycerol** and **amino acids** in the **liver** (and **kidney**) during **fasting**. **Fatty acids** can't give net glucose because PDH is irreversible.",
    "Three one-way steps need detours. Detour 1: **pyruvate carboxylase** (with **biotin**, in the mitochondrion) makes **oxaloacetate**, which leaves as **malate**; **PEPCK** spends **GTP** to make **PEP**. Detour 2: **fructose-1,6-bisphosphatase**. Detour 3: **glucose-6-phosphatase**, only in liver and kidney, not in **muscle**. Total cost: **6** high-energy bonds.",
    "Other tissues send substrates: the **Cori cycle** (lactate from muscle and red cells), the **glucose-alanine cycle** (alanine from muscle, carrying nitrogen too), and **glycerol** from fat.",
    "Control: low **fructose-2,6-bisphosphate** switches gluconeogenesis on. **Glucagon** and **cortisol** induce the bypass enzymes; **insulin** represses them. **Acetyl-CoA** activates pyruvate carboxylase. **Alcohol** raises NADH, blocks gluconeogenesis and causes **hypoglycaemia**."
  ], ["Ask the four bypass enzymes in order.", "Ask why drinking on an empty stomach causes hypoglycaemia."], [
    [["Substrates and where?", "lactate;glycerol;amino acids;liver"], ["Why not fatty acids?", "fatty acids"]],
    [["Bypass 1?", "pyruvate carboxylase;biotin;pepck"], ["Bypass 2 and 3?", "fructose-1,6-bisphosphatase;glucose-6-phosphatase"], ["Which tissue lacks G6Pase?", "muscle"]],
    [["Which cycles feed it?", "cori cycle;glucose-alanine cycle"]],
    [["Regulation?", "fructose-2,6-bisphosphate;glucagon;cortisol;insulin"], ["Alcohol effect?", "alcohol;hypoglycaemia"]]
  ]);

  add(508, "The savings account", [
    "**Glycogen** is a tree of glucose: **α-1,4** chains with **α-1,6 branches**, started on **glycogenin**. **Liver** glycogen is for the whole body's blood sugar; **muscle** glycogen is selfish, for itself only.",
    "Saving: **phosphoglucomutase** flips glucose-6-P to glucose-1-P, **UTP** dresses it as **UDP-glucose**, **glycogen synthase** stacks it on, **branching enzyme** makes more ends.",
    "Spending: **glycogen phosphorylase** (with **PLP**) cuts off **glucose-1-phosphate** using phosphate, stops 4 before a branch, and the **debranching enzyme** moves 3 and frees the last as free glucose. Liver uses **glucose-6-phosphatase** to send it out.",
    "One switch for both: **phosphorylation**. **Glucagon** or **adrenaline** → **cAMP** → **PKA** → **phosphorylase kinase**: phosphorylase ON, synthase OFF. **Insulin** calls **protein phosphatase-1** to reverse it. Muscle also wakes phosphorylase with **AMP** and **Ca²⁺**.",
    "When the account breaks: **von Gierke** (glucose-6-phosphatase, terrible fasting hypoglycaemia), **Pompe** (lysosomal, heart), **Cori** (debrancher), **Andersen** (brancher), **McArdle** (muscle phosphorylase, cramps)."
  ], ["One phosphate switch. Who turns on, who turns off?", "Five storage diseases, five kisses."],
  "The sugar wallet", [
    "**Glycogen** is a branched glucose tree: **α-1,4** chains with **α-1,6 branches**, built on **glycogenin**. **Liver** glycogen keeps blood glucose up; **muscle** glycogen is only for the muscle.",
    "Storing: **phosphoglucomutase** turns glucose-6-P into glucose-1-P, **UTP** makes **UDP-glucose**, **glycogen synthase** adds it, and **branching enzyme** makes new branches.",
    "Releasing: **glycogen phosphorylase** (with **PLP**) cuts off **glucose-1-phosphate** using phosphate, stopping 4 residues from a branch; the **debranching enzyme** moves 3 and frees the last as free glucose. The liver releases glucose with **glucose-6-phosphatase**.",
    "One switch controls both: **phosphorylation**. **Glucagon** or **adrenaline** → **cAMP** → **PKA** → **phosphorylase kinase**: phosphorylase on, synthase off. **Insulin** activates **protein phosphatase-1** to reverse it. In muscle **AMP** and **Ca²⁺** also activate phosphorylase.",
    "Storage diseases: **von Gierke** (glucose-6-phosphatase, severe fasting hypoglycaemia), **Pompe** (lysosomal, heart), **Cori** (debranching), **Andersen** (branching), **McArdle** (muscle phosphorylase, cramps)."
  ], ["Ask him how one phosphate switches two enzymes.", "Ask for the storage disease of each enzyme."], [
    [["Structure of glycogen?", "α-1,4;α-1,6 branches;glycogenin"], ["Liver vs muscle glycogen?", "liver;muscle"]],
    [["Steps of glycogenesis?", "phosphoglucomutase;udp-glucose;glycogen synthase;branching enzyme"]],
    [["Steps of glycogenolysis?", "glycogen phosphorylase;plp;debranching enzyme"], ["How does liver release glucose?", "glucose-6-phosphatase"]],
    [["Hormonal cascade?", "glucagon;camp;pka;phosphorylase kinase"], ["What does insulin do?", "insulin;protein phosphatase-1"]],
    [["Name the storage diseases.", "von gierke;pompe;mcardle"]]
  ]);

  add(509, "Keeping her satisfied", [
    "Blood sugar must stay around **3.6–5.8 mmol/L**, because the **brain** and **red blood cells** can't live without glucose. Only **insulin** brings it down; **glucagon**, **adrenaline**, **cortisol**, growth hormone and thyroid hormones push it up.",
    "After dinner, **insulin** takes charge: **GLUT4** opens, glycogen fills up, **glycolysis** and **fat synthesis** run, and glucose release stops.",
    "Hours later, **glucagon** opens the liver's **glycogen** wallet, which is empty after about **24 hours**. Then **gluconeogenesis** from muscle **amino acids**, lactate and glycerol takes over, pushed by **cortisol**. In long starvation the brain switches to **ketone bodies** and spares muscle.",
    "Sprinting: **muscle glycogen**, anaerobic glycolysis, **lactate**. Marathon: liver glucose then **fatty acids**; contraction opens GLUT4 without insulin. Above the **renal threshold** (~10 mmol/L) sugar spills into urine. **HbA1c** remembers the last 3 months."
  ], ["Only one hormone brings sugar down. Which?", "What does the brain eat on day 10 of starvation?"],
  "The glucose bank", [
    "Blood glucose is kept around **3.6–5.8 mmol/L** because the **brain** and **red blood cells** depend on glucose. Only **insulin** lowers it; **glucagon**, **adrenaline**, **cortisol**, growth hormone and thyroid hormones raise it.",
    "After a meal **insulin** dominates: **GLUT4** moves to the membrane, glycogen is stored, **glycolysis** and **fat synthesis** run, and glucose output stops.",
    "Between meals **glucagon** empties the liver's **glycogen**, which lasts about **24 hours**. Then **gluconeogenesis** from muscle **amino acids**, lactate and glycerol takes over, helped by **cortisol**. In prolonged starvation the brain uses **ketone bodies**, sparing muscle protein.",
    "Short sprint: **muscle glycogen**, anaerobic glycolysis, **lactate**. Long exercise: liver glucose, then **fatty acids**; contraction moves GLUT4 without insulin. Above the **renal threshold** (~10 mmol/L) glucose appears in urine. **HbA1c** shows the 3-month average."
  ], ["Ask what happens hour by hour after the last meal.", "Ask why marathon runners don't need insulin to take up glucose."], [
    [["Normal level and why?", "3.6–5.8 mmol/l;brain"], ["Which hormones raise or lower it?", "insulin;glucagon;cortisol"]],
    [["What does insulin do after a meal?", "glut4;glycolysis;fat synthesis"]],
    [["How long does liver glycogen last?", "glycogen;24 hours"], ["Then what?", "gluconeogenesis;amino acids"], ["Starvation fuel for brain?", "ketone bodies"]],
    [["Sprint vs marathon fuel?", "muscle glycogen;lactate;fatty acids"], ["Renal threshold and HbA1c?", "renal threshold;hba1c"]]
  ]);

  add(510, "Starving in a candy shop", [
    "**Diabetes mellitus** is **hyperglycaemia** because insulin is missing or ignored. **Type 1**: the immune system kills the **β-cells**, young and thin, prone to ketoacidosis. **Type 2**: **insulin resistance**, usually with **obesity**.",
    "Sugar everywhere but cells can't get it: **GLUT4** stays shut, the liver keeps making glucose (**gluconeogenesis**, glycogenolysis). Above ~10 mmol/L it overflows: **glucosuria**, water follows, **polyuria** and thirst. Sugar sticks to proteins: **HbA1c**, AGEs, and **sorbitol** in lens and nerves.",
    "Fat stores open (**lipolysis**), fatty acids flood the liver, β-oxidation goes wild and makes **ketone bodies**: **ketoacidosis**, fruity breath, Kussmaul breathing. **Lipoprotein lipase** is lazy, so **triglycerides** rise.",
    "Muscle is broken down (**proteolysis**) to make more glucose: **negative nitrogen balance**, weight loss. Acutely: **ketoacidotic coma** or **hyperosmolar coma**. Long-term: **retinopathy**, **nephropathy**, **neuropathy** and **atherosclerosis**."
  ], ["Sugar everywhere, none inside. Why?", "Ask him the three letters of complications: R, N, N."],
  "Starving in plenty", [
    "**Diabetes mellitus** is chronic **hyperglycaemia** from missing or ineffective insulin. **Type 1**: autoimmune destruction of **β-cells**, young patients, prone to ketoacidosis. **Type 2**: **insulin resistance**, usually with **obesity**.",
    "Glucose can't enter cells: **GLUT4** stays inside, and the liver keeps releasing glucose (**gluconeogenesis**, glycogenolysis). Above ~10 mmol/L it spills into urine: **glucosuria**, water follows, **polyuria** and thirst. Glucose binds proteins: **HbA1c**, AGEs, and turns into **sorbitol** in lens and nerves.",
    "Fat stores break down (**lipolysis**), fatty acids flood the liver, β-oxidation produces excess **ketone bodies**: **ketoacidosis**, acetone breath, Kussmaul breathing. **Lipoprotein lipase** activity falls, so **triglycerides** rise.",
    "Muscle protein breaks down (**proteolysis**) for gluconeogenesis: **negative nitrogen balance**, weight loss. Acute: **ketoacidotic coma** or **hyperosmolar coma**. Chronic: **retinopathy**, **nephropathy**, **neuropathy** and **atherosclerosis**."
  ], ["Ask the difference between type 1 and type 2.", "Ask why type 1 patients get ketoacidosis."], [
    [["Types of diabetes?", "type 1;type 2;insulin resistance"]],
    [["Why hyperglycaemia?", "glut4;gluconeogenesis"], ["Why thirst and polyuria?", "glucosuria;polyuria"], ["What does glucose do to proteins?", "hba1c;sorbitol"]],
    [["Lipid changes?", "lipolysis;ketone bodies;ketoacidosis;triglycerides"]],
    [["Protein changes?", "proteolysis;negative nitrogen balance"], ["Complications?", "retinopathy;nephropathy;neuropathy;atherosclerosis"]]
  ]);
})();
