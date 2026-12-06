/*
  Finals Section I stories (Learn + On call): one short story per chapter part, **bold** = key terms she ticks.
  Spicy is 18+ and opt-in; clean is the default. Hints: [question for the quizmaster, "answer;keywords"].
  Made by Ibad Siddiqui.
*/
(function () {
  "use strict";
  var add = function (id, spTitle, sp, spTease, clTitle, cl, clTease, hints) {
    window.SPICY_TITLES[id] = spTitle; window.SPICY[id] = sp; window.SPICY_TEASE[id] = spTease;
    window.CLEAN_TITLES[id] = clTitle; window.CLEAN[id] = cl; window.CLEAN_TEASE[id] = clTease;
    window.CALL_HINTS[id] = hints;
  };

  /* PE1 */
  add(401, "Tinder for molecules", [
    "Every body is built from the same profiles: **water**, **carbohydrates**, **lipids**, **amino acids** and **nucleotides**. They hook up with a few bond types: **ester**, **ether**, **O-glycosidic** (sugars), **N-glycosidic** (base + sugar), **peptide** (amino acids) and **anhydride** (ATP's pyrophosphate). An adult is **60% water**, a newborn 80%.",
    "Sugars are **aldoses** (glucose) or **ketoses** (fructose), always the **D** form. They curl into rings, **pyranose** or **furanose**, and the new **anomeric carbon** flips between **α and β** (**mutarotation**) like a bi guy who can't decide. Couples: **sucrose**, **lactose**, **maltose**. Glycogen is the big **branched** orgy, **cellulose** the one we can't digest.",
    "**Lipids** hate water and only mix with oils. **Saponifiable**: **TAG**, **glycerophospholipids**, **sphingolipids**. **Non-saponifiable**: **steroids** and **eicosanoids**. The **essential fatty acids** (**linoleic**, **α-linolenic**) you must swallow.",
    "**Proteins** do every job: **structural**, **catalytic**, **transport**, **regulatory**, **defence**, **contractile**. Same protein, different tissues: **isoproteins**; different people: **alloproteins** (SNPs); different species: **heteroproteins**."
  ], [
    "Glucose flips between α and β like you can't decide what you want tonight.",
    "Five building blocks, six kinds of bonds. Name the bonds, then you get a kiss."
  ], "The LEGO box", [
    "Every body is built from the same pieces: **water**, **carbohydrates**, **lipids**, **amino acids** and **nucleotides**. They click together with a few bond types: **ester**, **ether**, **O-glycosidic** (sugars), **N-glycosidic** (base + sugar), **peptide** (amino acids) and **anhydride** (ATP's pyrophosphate). An adult is **60% water**, a newborn 80%.",
    "Sugars are **aldoses** (glucose) or **ketoses** (fructose), in the **D** form. They curl into rings, **pyranose** or **furanose**, and the new **anomeric carbon** can point **α and β**, switching by **mutarotation**. Pairs: **sucrose**, **lactose**, **maltose**. Glycogen is the **branched** store, **cellulose** the fibre we can't digest.",
    "**Lipids** avoid water. **Saponifiable**: **TAG**, **glycerophospholipids**, **sphingolipids**. **Non-saponifiable**: **steroids** and **eicosanoids**. The **essential fatty acids** (**linoleic**, **α-linolenic**) must come from food.",
    "**Proteins** do every job: **structural**, **catalytic**, **transport**, **regulatory**, **defence**, **contractile**. Same protein in different tissues: **isoproteins**; in different people: **alloproteins** (SNPs); in different species: **heteroproteins**."
  ], [
    "Five building blocks, six bond types. Can he name all the bonds?",
    "Ask him what the anomeric carbon is and what mutarotation means."
  ], [
    [["What five kinds of compound build every organism?", "water;carbohydrates;lipids"], ["Which bonds join the building blocks?", "ester;glycosidic;peptide;anhydride"]],
    [["Aldose or ketose: which is glucose, which fructose?", "aldoses;ketoses"], ["What ring forms do sugars make?", "pyranose;furanose"], ["What is the anomeric carbon and what's mutarotation?", "anomeric carbon;mutarotation"], ["Name the three disaccharides.", "sucrose;lactose;maltose"]],
    [["Saponifiable vs non-saponifiable: give examples.", "saponifiable;non-saponifiable;steroids"], ["Which fatty acids are essential?", "linoleic;α-linolenic"]],
    [["What jobs do proteins do?", "structural;catalytic;transport"], ["Iso-, allo- and heteroproteins: what's the difference?", "isoproteins;alloproteins;heteroproteins"]]
  ]);

  /* PE2a */
  add(402, "The switch at the party", [
    "Every amino acid has the same body: an **α-carbon** holding an **amino group**, a **carboxyl group**, an H and the **R group** that makes it unique. **20 L-amino acids** build proteins. In water it's both positive and negative at once, a **zwitterion**: it can top or bottom, act as **acid** or **base**.",
    "The R group is the personality: **non-polar** (Gly, Ala, Val, Leu, Ile, Met, Pro), **aromatic** (Phe, Trp), **polar uncharged** (Ser, Thr, Cys, Tyr), **negative** (Asp, Glu), **positive** (Lys, Arg, His). The **essential** ones you have to swallow: Val, Leu, Ile, Lys, Met, Phe, Thr, Trp.",
    "At the **isoelectric point (pI)** his charges cancel: **net charge zero**, he doesn't move toward anyone. For alanine pI is the **mean of the two pKa** values.",
    "String them with **peptide bonds**: **oligopeptides** (2–20), **polypeptides**, proteins. Sexy peptides: **oxytocin** (cuddle, 9 aa), **vasopressin**, **insulin** (51 aa), **glucagon**, **endorphins**. **Glutathione** is the tripeptide **antioxidant** that cleans up after the party."
  ], [
    "A zwitterion is positive and negative at the same time. Switch energy.",
    "Oxytocin is 9 amino acids of pure cuddle. Name the essential amino acids and you get some."
  ], "The two-faced actor", [
    "Every amino acid has the same body: an **α-carbon** holding an **amino group**, a **carboxyl group**, an H and the **R group** that makes it unique. **20 L-amino acids** build proteins. In water it carries both charges at once, a **zwitterion**, so it can act as **acid** or **base**.",
    "The R group is the costume: **non-polar** (Gly, Ala, Val, Leu, Ile, Met, Pro), **aromatic** (Phe, Trp), **polar uncharged** (Ser, Thr, Cys, Tyr), **negative** (Asp, Glu), **positive** (Lys, Arg, His). The **essential** ones must come from food: Val, Leu, Ile, Lys, Met, Phe, Thr, Trp.",
    "At the **isoelectric point (pI)** the charges cancel: **net charge zero**, so it doesn't move in an electric field. For alanine pI is the **mean of the two pKa** values.",
    "Joined by **peptide bonds**: **oligopeptides** (2–20), **polypeptides**, proteins. Famous peptides: **oxytocin** (9 aa), **vasopressin**, **insulin** (51 aa), **glucagon**, **endorphins**. **Glutathione** is the tripeptide **antioxidant**."
  ], [
    "Ask him what a zwitterion is and why it can be acid or base.",
    "Make him list the eight essential amino acids."
  ], [
    [["What four groups sit on the α-carbon?", "α-carbon;amino group;carboxyl group;r group"], ["What's a zwitterion?", "zwitterion"]],
    [["How are amino acids classified?", "non-polar;polar uncharged;positive"], ["Which are essential?", "essential"]],
    [["What is the pI?", "isoelectric point;net charge zero"], ["How do you calculate it for alanine?", "mean of the two pka"]],
    [["Peptide sizes: oligo vs poly?", "oligopeptides;polypeptides"], ["Name hormone peptides and their size.", "oxytocin;insulin"], ["Which tripeptide is the antioxidant?", "glutathione;antioxidant"]]
  ]);

  /* PE2b */
  add(403, "Tying her up", [
    "The rope's links are **peptide bonds**: strong, **planar**, a **partial double bond**, **trans**, no rotation. The knots that hold the pose are weak: **hydrogen bonds**, **ionic** attractions, the **hydrophobic** core, **van der Waals**. The only real handcuffs are **disulfide bridges** between cysteines.",
    "**Primary** = the order of the beads. **Secondary** = the rope coils into an **α-helix** (3.6 per turn) or folds into a **β-sheet**. **Tertiary** = the whole body bent into its final pose. **Quaternary** = a foursome of subunits, like **haemoglobin** α₂β₂.",
    "**Fibrous** proteins are long ropes for strength: **keratin**, **collagen** (triple helix), elastin. **Globular** ones curl into balls: enzymes, **myoglobin**.",
    "**Chaperones** help with the tying. Heat, acid, **urea** or alcohol untie the pose (**denaturation**) but the rope (sequence) stays, and sometimes she re-ties herself (**renaturation**). **Electrophoresis** drags them apart by charge; **SDS-PAGE** by size."
  ], [
    "Disulfide bridges are the only handcuffs. Everything else is soft knots.",
    "Denaturation unties the pose but keeps the rope. Ask him why."
  ], "The origami crane", [
    "The paper strip is joined by **peptide bonds**: strong, **planar**, a **partial double bond**, **trans**, no rotation. The folds are held by weak forces: **hydrogen bonds**, **ionic** attractions, the **hydrophobic** core, **van der Waals**. The only staples are **disulfide bridges** between cysteines.",
    "**Primary** = the order of the units. **Secondary** = the strip coils into an **α-helix** (3.6 per turn) or pleats into a **β-sheet**. **Tertiary** = the whole crane folded. **Quaternary** = several cranes joined, like **haemoglobin** α₂β₂.",
    "**Fibrous** proteins are long strands for strength: **keratin**, **collagen** (triple helix), elastin. **Globular** ones fold into balls: enzymes, **myoglobin**.",
    "**Chaperones** help folding. Heat, acid, **urea** or alcohol unfold it (**denaturation**) but the sequence stays, and some refold (**renaturation**). **Electrophoresis** separates by charge; **SDS-PAGE** by size."
  ], [
    "Ask him why the peptide bond can't rotate.",
    "Make him name all four levels of structure with an example."
  ], [
    [["What's special about the peptide bond?", "peptide bonds;planar;partial double bond"], ["Which weak forces hold the shape?", "hydrogen bonds;hydrophobic"], ["What's the only strong extra bond?", "disulfide bridges"]],
    [["Name the four levels of structure.", "primary;secondary;tertiary;quaternary"], ["Two secondary structures?", "α-helix;β-sheet"], ["Example of quaternary?", "haemoglobin"]],
    [["Fibrous vs globular: examples?", "fibrous;globular;collagen"]],
    [["Who helps proteins fold?", "chaperones"], ["What denatures a protein, and what survives?", "denaturation;urea"], ["How does SDS-PAGE separate proteins?", "sds-page"]]
  ]);

  /* PE3 */
  add(404, "The Pride parade", [
    "Proteins come out **simple** (only amino acids) or **conjugated**, dressed up with extras: **metalloproteins**, **hemoproteins**, **glycoproteins**, **lipoproteins**, nucleoproteins, phosphoproteins.",
    "On the **electrophoresis** strip five floats march: **albumin** leads, then **α₁**, **α₂**, **β** and **γ**. α₁ carries **α₁-antitrypsin**; α₂ the **ceruloplasmin** and **haptoglobin**; β the **transferrin**, **CRP** and fibrinogen; γ the antibodies.",
    "**Albumin** is the big bear holding everyone's water in (**oncotic pressure**) and carrying **bilirubin**, **fatty acids** and drugs. **Transferrin** carries iron, ceruloplasmin copper. **Acute-phase** proteins (CRP, haptoglobin) get loud when there's inflammation.",
    "Smokers missing **α₁-antitrypsin** get their lungs eaten by elastase: **emphysema**, **COPD**. Low ceruloplasmin = **Wilson disease**; low haptoglobin = **haemolysis**. **Cirrhosis**: albumin down, γ up. **Myeloma**: one tall γ spike. **Nephrotic**: albumin pissed away, α₂ up."
  ], [
    "Albumin is the big bear of the parade, holding everyone's water.",
    "No α₁-antitrypsin plus cigarettes = lungs eaten alive. That's COPD."
  ], "The carnival parade", [
    "Proteins are **simple** (only amino acids) or **conjugated**, with extras: **metalloproteins**, **hemoproteins**, **glycoproteins**, **lipoproteins**, nucleoproteins, phosphoproteins.",
    "On the **electrophoresis** strip five floats march: **albumin** first, then **α₁**, **α₂**, **β** and **γ**. α₁ carries **α₁-antitrypsin**; α₂ the **ceruloplasmin** and **haptoglobin**; β the **transferrin**, **CRP** and fibrinogen; γ the antibodies.",
    "**Albumin** holds water in the vessels (**oncotic pressure**) and carries **bilirubin**, **fatty acids** and drugs. **Transferrin** carries iron, ceruloplasmin copper. **Acute-phase** proteins (CRP, haptoglobin) rise in inflammation.",
    "Without **α₁-antitrypsin**, elastase digests the lung, worse in smokers: **emphysema**, **COPD**. Low ceruloplasmin = **Wilson disease**; low haptoglobin = **haemolysis**. **Cirrhosis**: albumin down, γ up. **Myeloma**: one tall γ spike. **Nephrotic**: albumin lost, α₂ up."
  ], [
    "Ask him the five electrophoresis bands in order.",
    "Ask what α₁-antitrypsin has to do with COPD."
  ], [
    [["Simple vs conjugated proteins?", "simple;conjugated"], ["Types of conjugated proteins?", "metalloproteins;hemoproteins;glycoproteins"]],
    [["Name the five bands in order.", "albumin;α₁;α₂;γ"], ["Which band has α₁-antitrypsin, which ceruloplasmin and transferrin?", "α₁-antitrypsin;ceruloplasmin;transferrin"]],
    [["What does albumin do?", "oncotic pressure;bilirubin"], ["What are acute-phase proteins?", "acute-phase"]],
    [["What does α₁-antitrypsin deficiency cause?", "emphysema;copd"], ["Low ceruloplasmin means?", "wilson disease"], ["Pattern in cirrhosis and myeloma?", "cirrhosis;myeloma"]]
  ]);

  /* PE5 */
  add(405, "The wingman", [
    "An **enzyme** is the wingman: he lowers the **activation energy** so two molecules hook up fast at **body temperature**, but he never changes who ends up together (**equilibrium** stays). He walks out **unchanged**, ready for the next couple. Behind the scenes: E + S → **ES complex** → products.",
    "Most wingmen are **proteins**. The full package (**holoenzyme**) = **apoenzyme** + **cofactor**: a loose **coenzyme** (NAD⁺) or a tightly bound **prosthetic group** (FAD, heme). Some need **metal ions**: Zn, **Mg** (every kinase), Cu, Mn, **Se**, Mo.",
    "Six types of wingman: **oxidoreductases**, **transferases**, **hydrolases**, **lyases**, **isomerases**, **ligases**. Some are picky about one partner only (**absolute specificity**), others like any partner with the right feature (group, bond, stereo).",
    "The **active site** is the pocket where it happens: **lock and key** or **induced fit**, where both adjust as they touch. Twins doing the same job in different tissues are **isoenzymes**: **LDH** (H and M), **CK** (BB, **MB**, MM)."
  ], [
    "Enzymes are wingmen: lower the barrier, never change who goes home together.",
    "Induced fit: both of you adjust when you touch. Name the six enzyme classes."
  ], "The matchmaker", [
    "An **enzyme** is a matchmaker: it lowers the **activation energy** so reactions run fast at **body temperature**, but never changes the final balance (**equilibrium** stays). It comes out **unchanged**, ready for the next pair. In between: E + S → **ES complex** → products.",
    "Most enzymes are **proteins**. The complete enzyme (**holoenzyme**) = **apoenzyme** + **cofactor**: a loosely bound **coenzyme** (NAD⁺) or a tightly bound **prosthetic group** (FAD, heme). Some need **metal ions**: Zn, **Mg** (every kinase), Cu, Mn, **Se**, Mo.",
    "Six classes: **oxidoreductases**, **transferases**, **hydrolases**, **lyases**, **isomerases**, **ligases**. Some accept only one substrate (**absolute specificity**), others any with the right group, bond or shape.",
    "The **active site** is the pocket where it happens: **lock and key** or **induced fit**, where both change shape as they meet. Forms doing the same job in different tissues are **isoenzymes**: **LDH** (H and M), **CK** (BB, **MB**, MM)."
  ], [
    "Ask him what an enzyme does to the equilibrium. (Trick: nothing.)",
    "Coenzyme vs prosthetic group: make him explain."
  ], [
    [["What does an enzyme lower, and what does it not change?", "activation energy;equilibrium"], ["What intermediate forms?", "es complex"]],
    [["Holoenzyme = what plus what?", "holoenzyme;apoenzyme;cofactor"], ["Coenzyme vs prosthetic group?", "coenzyme;prosthetic group"], ["Which metals?", "metal ions"]],
    [["Name the six enzyme classes.", "oxidoreductases;transferases;hydrolases;lyases;isomerases;ligases"], ["Types of specificity?", "absolute specificity"]],
    [["Two models of substrate binding?", "lock and key;induced fit"], ["What are isoenzymes? Examples?", "isoenzymes;ldh;ck"]]
  ]);

  /* PE6 */
  add(406, "Speed dating", [
    "Measure the **initial velocity** at the start, when there are way more singles (**substrate**) than hosts (**enzyme**). More hosts, more dates: v₀ is **proportional to enzyme**. Count in **international units**: 1 µmol per minute.",
    "Add more singles and the rate climbs along a **hyperbola** until every host is booked: **Vmax**. That's the **Michaelis–Menten equation**. Few singles: **first order**. Endless queue: **zero order**.",
    "**Km** is how many singles it takes to keep the hosts **half busy** (Vmax/2). Low Km = a host who's eager (**high affinity**). Brain **hexokinase** (Km 0.05) is always up for it; liver **glucokinase** (Km 5) only gets busy after dinner.",
    "Flip everything upside down and you get a straight line: the **Lineweaver–Burk** plot. **1/Vmax** where it hits the y-axis, **−1/Km** on the x-axis."
  ], [
    "Km is how many you need to keep him half busy. Low Km means easy.",
    "Glucokinase only gets busy after dinner. Hexokinase is always ready."
  ], "The checkout till", [
    "Measure the **initial velocity** at the start, when there are far more customers (**substrate**) than tills (**enzyme**). More tills, faster service: v₀ is **proportional to enzyme**. Count in **international units**: 1 µmol per minute.",
    "Add customers and the rate climbs along a **hyperbola** until every till is busy: **Vmax**. That's the **Michaelis–Menten equation**. Few customers: **first order**. Endless queue: **zero order**.",
    "**Km** is how many customers it takes to keep the tills **half busy** (Vmax/2). Low Km = a keen cashier (**high affinity**). Brain **hexokinase** (Km 0.05) is always ready; liver **glucokinase** (Km 5) only gets busy after a meal.",
    "Take reciprocals and you get a straight line: the **Lineweaver–Burk** plot. **1/Vmax** on the y-axis, **−1/Km** on the x-axis."
  ], [
    "Ask him to define Km in one sentence.",
    "Ask why liver glucokinase has a high Km."
  ], [
    [["What do we measure, and when?", "initial velocity"], ["How does rate depend on enzyme amount?", "proportional to enzyme"], ["What's 1 international unit?", "international units"]],
    [["What shape is the v vs [S] curve, and where does it end?", "hyperbola;vmax"], ["Name the equation.", "michaelis–menten equation"], ["First vs zero order?", "first order;zero order"]],
    [["Define Km.", "km;half busy"], ["Low Km means?", "high affinity"], ["Compare hexokinase and glucokinase.", "hexokinase;glucokinase"]],
    [["Which plot makes a straight line, and where are Km and Vmax?", "lineweaver–burk;1/vmax;−1/km"]]
  ]);

  /* PE7 */
  add(407, "The cockblockers", [
    "Every enzyme has its best **temperature** (35–45 °C) and **pH**. Too hot and it **denatures**: mood dead.",
    "The **competitive** cockblocker is a look-alike who sits in your seat (**active site**): bring more real partners (**substrate**) and he's pushed out. **Km up, Vmax same**. Examples: **malonate**, **allopurinol**, **methotrexate**, **statins**. The **non-competitive** one jams the bed from the side: **Vmax down, Km same**. The **uncompetitive** one only grabs couples already together (**ES**): both drop.",
    "The **irreversible** ones never leave: **nerve gas** and **organophosphates** (serine enzymes), **heavy metals** and **arsenic** (–SH enzymes), **cyanide** (cytochrome oxidase), **aspirin** (COX), **avidin** (biotin).",
    "The **activators** are the hype men: **metal ions** (Mg for kinases), **thiols** like glutathione, coenzymes, **Cl⁻** for amylase."
  ], [
    "Competitive cockblocker: sits in your seat until more partners push him out.",
    "Cyanide never lets go. That's irreversible."
  ], "Saboteurs at the factory", [
    "Every enzyme has its best **temperature** (35–45 °C) and **pH**. Too hot and it **denatures**.",
    "The **competitive** saboteur is a look-alike who takes the worker's seat (**active site**): bring in more real material (**substrate**) and he's pushed out. **Km up, Vmax same**. Examples: **malonate**, **allopurinol**, **methotrexate**, **statins**. The **non-competitive** one jams the machine from the side: **Vmax down, Km same**. The **uncompetitive** one only grabs work in progress (**ES**): both drop.",
    "The **irreversible** ones wreck it for good: **nerve gas** and **organophosphates** (serine enzymes), **heavy metals** and **arsenic** (–SH enzymes), **cyanide** (cytochrome oxidase), **aspirin** (COX), **avidin** (biotin).",
    "The **activators** help: **metal ions** (Mg for kinases), **thiols** like glutathione, coenzymes, **Cl⁻** for amylase."
  ], [
    "Ask what happens to Km and Vmax for each inhibitor type.",
    "Ask for one competitive inhibitor drug and its enzyme."
  ], [
    [["What two physical factors matter?", "temperature;ph"]],
    [["Competitive: what happens to Km and Vmax?", "competitive;km up, vmax same"], ["Examples of competitive inhibitors?", "malonate;allopurinol;methotrexate;statins"], ["Non-competitive and uncompetitive?", "non-competitive;uncompetitive"]],
    [["Name irreversible inhibitors.", "irreversible;cyanide;aspirin"], ["What poisons serine enzymes?", "organophosphates"]],
    [["Name activators.", "activators;metal ions"]]
  ]);

  /* PE8 */
  add(408, "The escort agency manager", [
    "Enzymes work as teams: **free enzymes** passing the product along (glycolysis), tight **multienzyme complexes** (pyruvate DH, fatty acid synthase) or **membrane-bound** chains (respiratory chain).",
    "The whole line runs at the speed of the slowest worker, the **rate-limiting step**, so that's the **regulatory enzyme**, usually at the **start** or a **branch point**. The finished product tells the first worker to slow down: **feedback inhibition**.",
    "Slow, long-term control: hire or fire. **Induction** or **repression** of the gene (barbiturates induce **P450**), or faster **degradation** (ubiquitin, **proteasome**).",
    "Fast control: a tap on the shoulder (**allosteric**, S-shaped **sigmoid** curve), a **phosphate** badge from a **kinase** (taken off by a **phosphatase**), cutting the handcuffs off a **zymogen**, or pairing with a minder (**protein–protein binding**)."
  ], [
    "The slowest worker sets the pace, so that's who the manager watches.",
    "Allosteric curves are S-shaped. Ask him why."
  ], "The assembly-line manager", [
    "Enzymes work as teams: **free enzymes** passing the product along (glycolysis), tight **multienzyme complexes** (pyruvate DH, fatty acid synthase) or **membrane-bound** chains (respiratory chain).",
    "The whole line runs at the speed of the slowest worker, the **rate-limiting step**, so that's the **regulatory enzyme**, usually at the **start** or a **branch point**. The finished product tells the first worker to slow down: **feedback inhibition**.",
    "Slow, long-term control: hire or fire. **Induction** or **repression** of the gene (barbiturates induce **P450**), or faster **degradation** (ubiquitin, **proteasome**).",
    "Fast control: a tap on the shoulder (**allosteric**, S-shaped **sigmoid** curve), a **phosphate** tag from a **kinase** (removed by a **phosphatase**), activating a **zymogen** by cutting it, or **protein–protein binding**."
  ], [
    "Ask him where regulatory enzymes usually sit in a pathway.",
    "Ask for the difference between allosteric and covalent regulation."
  ], [
    [["Three types of multienzyme systems?", "free enzymes;multienzyme complexes;membrane-bound"]],
    [["Which step is regulated?", "rate-limiting step;regulatory enzyme"], ["Where does it usually sit?", "start;branch point"], ["How does the end product control it?", "feedback inhibition"]],
    [["How is the amount of enzyme changed?", "induction;repression;degradation"]],
    [["Name the fast ways to change activity.", "allosteric;kinase;zymogen"], ["What shape is the allosteric curve?", "sigmoid"]]
  ]);

  /* PE4 cell */
  add(418, "Gated community", [
    "A **eukaryotic** cell is a mansion with locked bedrooms: **compartments**. That way **fatty acid synthesis** in the cytosol never bumps into **β-oxidation** in the mitochondria; you don't make love and do your taxes in the same room.",
    "The walls are the **fluid mosaic**: a **phospholipid bilayer**, tails hiding inside, **cholesterol** keeping it from getting too loose or too stiff. **Integral proteins** go all the way through, **peripheral** ones just sit on top, and the **glycocalyx** outside is the outfit everyone sees. Lateral sliding is easy; **flip-flop** between sides almost never happens, so the two sides stay **asymmetric**.",
    "Getting in: **simple diffusion** for the easy ones (O₂, CO₂, steroids), **facilitated diffusion** through a **GLUT** door that gets full (**saturable**). Pushing uphill costs: **primary active** transport, the **Na⁺/K⁺-ATPase**, 3 Na⁺ out, 2 K⁺ in, one ATP. **Secondary active**: glucose rides in with Na⁺ on **SGLT1**. Big guests come in by **endocytosis**.",
    "The rooms: **nucleus** (replication, transcription), **cytosol** (glycolysis, PPP, FA synthesis), **mitochondria** (TCA, β-oxidation, OxPhos), **smooth ER** (lipids, **P450**), **Golgi** (tags lysosome mail with **mannose-6-phosphate**), **lysosomes** (acid hydrolases; defects = **storage diseases**) and **peroxisomes** with **catalase**."
  ], [
    "Every room has one job. Ask him which room burns fat and which one makes it.",
    "3 out, 2 in, pay one. Who's that pump?"
  ], "The walled city", [
    "A **eukaryotic** cell is a city of walled districts: **compartments**. So **fatty acid synthesis** in the cytosol never collides with **β-oxidation** in the mitochondria.",
    "The walls are the **fluid mosaic**: a **phospholipid bilayer**, tails inside, **cholesterol** as the fluidity thermostat. **Integral proteins** cross the wall, **peripheral** ones sit on it, and the **glycocalyx** is the decorated outside. Sideways movement is easy; **flip-flop** is rare, so the two faces stay **asymmetric**.",
    "Gates: **simple diffusion** for O₂, CO₂ and steroids; **facilitated diffusion** through **GLUT** carriers that can fill up (**saturable**). Uphill costs ATP: **primary active** transport by the **Na⁺/K⁺-ATPase**, 3 Na⁺ out, 2 K⁺ in. **Secondary active**: glucose follows Na⁺ through **SGLT1**. Big cargo enters by **endocytosis**.",
    "Districts: **nucleus** (replication, transcription), **cytosol** (glycolysis, PPP, FA synthesis), **mitochondria** (TCA, β-oxidation, OxPhos), **smooth ER** (lipids, **P450**), **Golgi** (labels lysosomal enzymes with **mannose-6-phosphate**), **lysosomes** (acid hydrolases; defects = **storage diseases**) and **peroxisomes** with **catalase**."
  ], [
    "Ask him why the cell needs compartments at all.",
    "Ask him the three types of active and passive transport with an example each."
  ], [
    [["Why compartments?", "compartments;fatty acid synthesis;β-oxidation"]],
    [["Name the membrane model and its parts.", "fluid mosaic;phospholipid bilayer;cholesterol"], ["Integral vs peripheral?", "integral;peripheral"], ["Why is the membrane asymmetric?", "flip-flop;asymmetric"]],
    [["Passive transport types?", "simple diffusion;facilitated diffusion;glut"], ["How does the sodium pump work?", "primary active;na⁺/k⁺-atpase"], ["Example of secondary active?", "secondary active;sglt1"]],
    [["Where do glycolysis and β-oxidation happen?", "cytosol;mitochondria"], ["How do lysosomal enzymes get delivered?", "golgi;mannose-6-phosphate"], ["What does the peroxisome contain?", "peroxisomes;catalase"]]
  ]);
})();

(function () {
  "use strict";
  var add = function (id, spTitle, sp, spTease, clTitle, cl, clTease, hints) {
    window.SPICY_TITLES[id] = spTitle; window.SPICY[id] = sp; window.SPICY_TEASE[id] = spTease;
    window.CLEAN_TITLES[id] = clTitle; window.CLEAN[id] = cl; window.CLEAN_TEASE[id] = clTease;
    window.CALL_HINTS[id] = hints;
  };

  /* PE9a */
  add(409, "The morning-after evidence", [
    "Enzymes should stay inside the cell. When cells die they leave evidence in the **serum**, measured against **reference values**. **Functional** plasma enzymes belong there (LPL, LCAT, clotting factors, made by the **liver**); **non-functional** ones (**secreted** amylase, lipase; **cellular** ALT, AST, CK, LDH) only show up after damage. **Mitochondrial** isoenzymes in blood mean it got rough.",
    "Each organ leaves its own mark: **ALT** = liver (**hepatitis**, over 100×), **AST** = heart, liver, muscle, **CK-MB** = heart, **CK-MM** = muscle, **LDH1** = heart, **LDH5** = liver, **ALP** = bile and bone (**cholestasis**, rickets), **ACP** = **prostate**, **amylase** and **lipase** = **pancreatitis**.",
    "After a **myocardial infarction** the evidence shows up in order: **CK** first (4–6 h, back to normal in 2–3 days), **AST** next (peak 24–48 h, a second rise means it's spreading), **LDH** last and lingers 7–10 days, with **LDH1 above LDH2**."
  ], [
    "Every organ leaves a different mark in your blood. CK-MB is the heart's hickey.",
    "After a heart attack: CK first, then AST, LDH last and it lingers."
  ], "The crime scene", [
    "Enzymes should stay inside cells. When cells die they leave evidence in the **serum**, compared with **reference values**. **Functional** plasma enzymes belong there (LPL, LCAT, clotting factors, made by the **liver**); **non-functional** ones (**secreted** amylase, lipase; **cellular** ALT, AST, CK, LDH) appear after damage. **Mitochondrial** isoenzymes in blood mean severe damage.",
    "Each organ leaves its own fingerprint: **ALT** = liver (**hepatitis**, over 100×), **AST** = heart, liver, muscle, **CK-MB** = heart, **CK-MM** = muscle, **LDH1** = heart, **LDH5** = liver, **ALP** = bile and bone (**cholestasis**, rickets), **ACP** = **prostate**, **amylase** and **lipase** = **pancreatitis**.",
    "After a **myocardial infarction** the evidence appears in order: **CK** first (4–6 h, normal in 2–3 days), **AST** next (peak 24–48 h, a second rise means extension), **LDH** last, staying 7–10 days, with **LDH1 above LDH2**."
  ], [
    "Ask him which enzyme points to which organ.",
    "Ask the order of enzymes after a heart attack."
  ], [
    [["Functional vs non-functional plasma enzymes?", "functional;non-functional"], ["What does mitochondrial enzyme in blood mean?", "mitochondrial"]],
    [["Which enzyme for liver, which for heart?", "alt;ck-mb;ldh1"], ["What raises ALP?", "alp;cholestasis"], ["Pancreatitis enzymes?", "amylase;lipase;pancreatitis"], ["Prostate enzyme?", "acp;prostate"]],
    [["Order of enzymes after MI?", "myocardial infarction;ck;ast;ldh"], ["What's the LDH pattern?", "ldh1 above ldh2"]]
  ]);

  /* PE9b */
  add(410, "Blue balls", [
    "An **enzymopathy** is a broken enzyme: **inborn** (a **mutation**, a molecular disease) or **acquired**. The mutation can kill its **activity**, change its **affinity**, its **stability** or how it listens to **allosteric** signals.",
    "Block one step and nothing gets through: a **metabolic block**. If the product was needed you get a **deficiency** (GSD type 0). If the product used to say 'slow down' to the first step, that **feedback** is gone and everything upstream goes wild: **orotic aciduria**, **Lesch–Nyhan**.",
    "And what's behind the block backs up, blue-balls style: small molecules **leak into urine** (fructosuria, galactosuria, argininosuccinic aciduria); big ones get stuck in the **lysosome**: **storage diseases** — **von Gierke**, **Pompe**, **Niemann–Pick**, **Gaucher**.",
    "Sometimes an enzyme works too hard: **overproduction** (**acute intermittent porphyria**, ALA synthase). Broken transporters give a **transport block** (**Hartnup**). And **gout** comes from an overactive **PRPP synthetase** or a lazy **HGPRT**."
  ], [
    "Block the pipe and everything backs up. Small stuff leaks out, big stuff gets stuck.",
    "Lesch–Nyhan lost its brake. Ask him which enzyme."
  ], "The traffic jam", [
    "An **enzymopathy** is a broken enzyme: **inborn** (a **mutation**, a molecular disease) or **acquired**. The mutation can lower **activity**, change **affinity**, **stability** or the response to **allosteric** signals.",
    "Block one step and traffic stops: a **metabolic block**. If the product was needed you get a **deficiency** (GSD type 0). If the product used to signal the first step to slow down, that **feedback** is lost and upstream traffic speeds up: **orotic aciduria**, **Lesch–Nyhan**.",
    "Cars pile up behind the block: small molecules **leak into urine** (fructosuria, galactosuria, argininosuccinic aciduria); big ones get stuck in the **lysosome**: **storage diseases** — **von Gierke**, **Pompe**, **Niemann–Pick**, **Gaucher**.",
    "Sometimes an enzyme works too hard: **overproduction** (**acute intermittent porphyria**, ALA synthase). Broken transporters give a **transport block** (**Hartnup**). **Gout** comes from an overactive **PRPP synthetase** or weak **HGPRT**."
  ], [
    "Ask him the three things that happen when a step is blocked.",
    "Ask for one storage disease and its enzyme."
  ], [
    [["Inborn vs acquired?", "enzymopathy;inborn;acquired"], ["How can a mutation change the enzyme?", "activity;affinity;stability"]],
    [["What's a metabolic block?", "metabolic block"], ["What happens when feedback is lost? Examples?", "feedback;orotic aciduria;lesch–nyhan"]],
    [["Where do small molecules go?", "leak into urine"], ["What happens to big ones? Examples?", "storage diseases;von gierke;pompe;gaucher"]],
    [["Example of overproduction?", "overproduction;acute intermittent porphyria"], ["Transport block example?", "hartnup"], ["Causes of gout?", "gout;prpp synthetase;hgprt"]]
  ]);
})();

(function () {
  "use strict";
  var add = function (id, spTitle, sp, spTease, clTitle, cl, clTease, hints) {
    window.SPICY_TITLES[id] = spTitle; window.SPICY[id] = sp; window.SPICY_TEASE[id] = spTease;
    window.CLEAN_TITLES[id] = clTitle; window.CLEAN[id] = cl; window.CLEAN_TEASE[id] = clTease;
    window.CALL_HINTS[id] = hints;
  };

  /* PE10 */
  add(411, "The sex shop staff", [
    "Water-soluble vitamins are the staff, each with one job as a **coenzyme**. **B1** becomes **TPP** and cuts CO₂ off **pyruvate** (pyruvate DH, α-KGDH) and runs **transketolase**. No B1 (alcoholics): **beriberi**, **Wernicke–Korsakoff**.",
    "**B2** becomes **FAD** and **FMN**, the yellow taxis (succinate DH, oxidases); missing it cracks your lips (**angular stomatitis**). **B3 niacin** becomes **NAD⁺**, the main taxi of dehydrogenases; missing it = **pellagra**: **dermatitis**, **diarrhoea**, **dementia**. **B5** makes **coenzyme A**.",
    "**B6** becomes **PLP**, the amino-group juggler: **transaminases**, **decarboxylases**, ALA synthase, glycogen phosphorylase. Missing it: **convulsions**, anaemia. **Biotin** carries CO₂ for **carboxylases**; raw eggs (**avidin**) steal it.",
    "**Folate** becomes **THF**, carrying **one-carbon** units for purines and **dTMP**; missing it = **megaloblastic anaemia** and **neural tube defects**. **B12** needs **intrinsic factor** to get in; it runs **methylmalonyl-CoA mutase** and **methionine synthase**. No intrinsic factor = **pernicious anaemia** with nerve damage.",
    "**Vitamin C** is the handyman who **hydroxylates** proline in **collagen**, fights **ROS** and helps absorb **iron**. Without it: **scurvy**, bleeding gums, bruises everywhere."
  ], [
    "B3 missing gives the 3 D's: dermatitis, diarrhoea, dementia. Ask him.",
    "No vitamin C, no collagen. Bleeding gums. No kisses."
  ], "The film crew", [
    "Water-soluble vitamins are the crew, each with one job as a **coenzyme**. **B1** becomes **TPP** and cuts CO₂ off **pyruvate** (pyruvate DH, α-KGDH) and runs **transketolase**. No B1 (alcoholics): **beriberi**, **Wernicke–Korsakoff**.",
    "**B2** becomes **FAD** and **FMN**, the flavin carriers (succinate DH, oxidases); deficiency cracks the lips (**angular stomatitis**). **B3 niacin** becomes **NAD⁺**, carrier for dehydrogenases; deficiency = **pellagra**: **dermatitis**, **diarrhoea**, **dementia**. **B5** makes **coenzyme A**.",
    "**B6** becomes **PLP**, moving amino groups: **transaminases**, **decarboxylases**, ALA synthase, glycogen phosphorylase. Deficiency: **convulsions**, anaemia. **Biotin** carries CO₂ for **carboxylases**; raw egg (**avidin**) binds it.",
    "**Folate** becomes **THF**, carrying **one-carbon** units for purines and **dTMP**; deficiency = **megaloblastic anaemia** and **neural tube defects**. **B12** needs **intrinsic factor** to be absorbed; it serves **methylmalonyl-CoA mutase** and **methionine synthase**. No intrinsic factor = **pernicious anaemia** with nerve damage.",
    "**Vitamin C** **hydroxylates** proline in **collagen**, fights **ROS** and helps absorb **iron**. Without it: **scurvy**, bleeding gums and bruising."
  ], [
    "Ask him each vitamin's coenzyme form.",
    "Ask why B12 deficiency also damages nerves."
  ], [
    [["What's B1's coenzyme and its enzymes?", "tpp;pyruvate;transketolase"], ["B1 deficiency diseases?", "beriberi;wernicke–korsakoff"]],
    [["B2 coenzymes?", "fad;fmn"], ["B3 coenzyme and deficiency?", "nad⁺;pellagra"], ["The 3 D's?", "dermatitis;diarrhoea;dementia"], ["What does B5 make?", "coenzyme a"]],
    [["B6 coenzyme and reactions?", "plp;transaminases;decarboxylases"], ["What does biotin do, and what steals it?", "carboxylases;avidin"]],
    [["Folate's active form and job?", "thf;one-carbon"], ["Folate deficiency?", "megaloblastic anaemia;neural tube defects"], ["What does B12 need to be absorbed? Its enzymes?", "intrinsic factor;methylmalonyl-coa mutase;methionine synthase"], ["B12 deficiency disease?", "pernicious anaemia"]],
    [["What does vitamin C do?", "hydroxylates;collagen;iron"], ["Deficiency?", "scurvy"]]
  ]);

  /* PE11 */
  add(412, "The four exes", [
    "**Vitamin A** is the ex with night vision: **β-carotene** splits into **retinal**, stored as **retinol** in the **liver**. In the rods **11-cis-retinal** + opsin = **rhodopsin**; light flips it to **all-trans**, **transducin** fires, **cGMP** falls and the channels close. **Retinoic acid** acts like a hormone on nuclear receptors. Missing it: **night blindness**, **xerophthalmia**.",
    "**Vitamin D** is made in your skin by **UV** from **7-dehydrocholesterol**, then the **liver** adds the 25-OH and the **kidney** the 1α-OH (pushed by **PTH**) to make **calcitriol**. It makes your gut soak up **calcium**. Missing it: **rickets** in kids, **osteomalacia** in adults.",
    "**Vitamin E** (**tocopherol**) lives in your membranes and is the bodyguard against **lipid peroxidation**, with **vitamin C** recharging it. Missing it: fragile red cells (**haemolysis**).",
    "**Vitamin K** is the clingy one: **γ-carboxylation** of glutamate in clotting factors **II, VII, IX, X** so they can grab calcium. **Warfarin** blocks its recycling (**epoxide reductase**). Missing it: **bleeding**, especially in **newborns**."
  ], [
    "Vitamin A flips 11-cis to all-trans when the lights hit. Ask him what happens next.",
    "Vitamin K makes the clotting factors clingy. Warfarin breaks that."
  ], "The four superheroes", [
    "**Vitamin A** has night vision: **β-carotene** splits into **retinal**, stored as **retinol** in the **liver**. In the rods **11-cis-retinal** + opsin = **rhodopsin**; light flips it to **all-trans**, **transducin** activates, **cGMP** falls and channels close. **Retinoic acid** acts as a hormone on nuclear receptors. Deficiency: **night blindness**, **xerophthalmia**.",
    "**Vitamin D** is made in the skin by **UV** from **7-dehydrocholesterol**; the **liver** adds the 25-OH and the **kidney** the 1α-OH (driven by **PTH**) to make **calcitriol**, which increases gut **calcium** absorption. Deficiency: **rickets** in children, **osteomalacia** in adults.",
    "**Vitamin E** (**tocopherol**) sits in membranes and stops **lipid peroxidation**, with **vitamin C** regenerating it. Deficiency: fragile red cells (**haemolysis**).",
    "**Vitamin K** drives **γ-carboxylation** of glutamate in clotting factors **II, VII, IX, X** so they bind calcium. **Warfarin** blocks its recycling (**epoxide reductase**). Deficiency: **bleeding**, especially in **newborns**."
  ], [
    "Ask him to walk through the visual cycle.",
    "Ask where vitamin D gets its two OH groups."
  ], [
    [["What makes retinal, and where is it stored?", "β-carotene;retinol;liver"], ["What is rhodopsin and what does light do to it?", "rhodopsin;11-cis-retinal;all-trans"], ["What happens after rhodopsin is activated?", "transducin;cgmp"], ["Deficiency?", "night blindness"]],
    [["Where is vitamin D made?", "uv;7-dehydrocholesterol"], ["Where are the two hydroxylations?", "liver;kidney;calcitriol"], ["Deficiency in kids and adults?", "rickets;osteomalacia"]],
    [["What does vitamin E protect against?", "tocopherol;lipid peroxidation"], ["Who recharges it?", "vitamin c"]],
    [["What does vitamin K do?", "γ-carboxylation;ii, vii, ix, x"], ["What does warfarin block?", "warfarin;epoxide reductase"]]
  ]);

  /* BE12 */
  add(413, "Paying in ATP", [
    "Your body burns fuel like a car, slowly: **catabolism** breaks things down (**oxidative**, **exergonic**), **anabolism** builds (**reductive**, **endergonic**). Food goes to **acetyl-CoA**, into the **citric acid cycle**, H to the **respiratory chain**, and out comes **ATP**. End products: CO₂, water, **urea**.",
    "**Enthalpy** is total heat, **entropy** is chaos (everything wants more of it), and **Gibbs free energy** decides who comes: **ΔG = ΔH − TΔS**. **ΔG negative** = goes by itself; **positive** = needs paying. Real ΔG depends on **concentrations**; your body never reaches **equilibrium**, it's an **open system** in **steady state**.",
    "Uphill jobs get paid for by downhill ones: **coupling**. The cash is **macroergic compounds** (over 30 kJ/mol): **ATP**, **phosphoenolpyruvate** (the most), **1,3-bisphosphoglycerate**, **creatine phosphate**, **acetyl-CoA**. **ATP** is the favourite because it sits in the **middle** and doesn't go off by itself (**kinetically stable**)."
  ], [
    "ΔG negative means it happens on its own. Ask him what ΔG positive needs.",
    "ATP is the currency. Phosphoenolpyruvate is the big spender."
  ], "The arcade coins", [
    "The body burns fuel slowly: **catabolism** breaks things down (**oxidative**, **exergonic**), **anabolism** builds (**reductive**, **endergonic**). Food goes to **acetyl-CoA**, into the **citric acid cycle**, H to the **respiratory chain**, and out comes **ATP**. End products: CO₂, water, **urea**.",
    "**Enthalpy** is total heat, **entropy** is disorder (it tends to increase), and **Gibbs free energy** decides direction: **ΔG = ΔH − TΔS**. **ΔG negative** = spontaneous; **positive** = needs energy. Real ΔG depends on **concentrations**; the body never reaches **equilibrium**, it's an **open system** in **steady state**.",
    "Uphill reactions are paid for by downhill ones: **coupling**. The coins are **macroergic compounds** (over 30 kJ/mol): **ATP**, **phosphoenolpyruvate** (the most), **1,3-bisphosphoglycerate**, **creatine phosphate**, **acetyl-CoA**. **ATP** is the main coin because it sits in the **middle** and doesn't break down by itself (**kinetically stable**)."
  ], [
    "Ask him to write the Gibbs equation and explain each term.",
    "Ask why ATP and not PEP is the cell's main coin."
  ], [
    [["Catabolism vs anabolism?", "catabolism;anabolism;exergonic;endergonic"], ["Where does food end up to make ATP?", "acetyl-coa;citric acid cycle;respiratory chain"]],
    [["Define enthalpy and entropy.", "enthalpy;entropy"], ["Write the Gibbs equation.", "gibbs free energy;δg = δh − tδs"], ["What does ΔG negative mean?", "δg negative"], ["Why doesn't the body reach equilibrium?", "open system;steady state"]],
    [["How are uphill reactions driven?", "coupling"], ["Name macroergic compounds.", "macroergic compounds;phosphoenolpyruvate;creatine phosphate"], ["Why is ATP central?", "middle;kinetically stable"]]
  ]);

  /* BE13 */
  add(414, "Tops and bottoms", [
    "**Oxidation** = giving electrons, **reduction** = taking them, always as a pair. In the body it's mostly pulling off **hydrogen** or pushing in **oxygen**. Feed O₂ electrons one at a time and it becomes **superoxide**, **H₂O₂**, **hydroxyl radical**, then water.",
    "Two styles: **dehydrogenases** give the H to NAD⁺ or FAD (the useful kind), **oxidases** give it straight to O₂. **Oxygenases** push oxygen in: **dioxygenases** two atoms, **monooxygenases** one.",
    "Each couple has a **redox potential**: how badly it wants electrons, measured against the **hydrogen electrode**. Electrons always go from **low** to **high** potential, and the bigger the gap the more energy: **ΔG = −nFΔE**. So the cell builds a staircase, a **chain**, to collect it bit by bit.",
    "The players: **NAD⁺/NADH** and **NADP⁺/NADPH** (low, near the substrates), **flavins** (FAD, FMN, can go one electron at a time via **semiquinone**), **cytochromes** (one electron, Fe³⁺/Fe²⁺), **thiols** (**glutathione**, lipoate), **ubiquinone**, **Fe–S centres**, **vitamin C**, and **vitamin K**, which **warfarin** shuts down."
  ], [
    "Electrons always go from low to high potential. Like you always end up on the bottom.",
    "Cytochromes only take one at a time. Ask him which carriers take two."
  ], "The water slide", [
    "**Oxidation** = losing electrons, **reduction** = gaining them, always together. In the body it's mostly removing **hydrogen** or adding **oxygen**. Give O₂ electrons one at a time and it becomes **superoxide**, **H₂O₂**, **hydroxyl radical**, then water.",
    "Two styles: **dehydrogenases** pass H to NAD⁺ or FAD (energetically useful), **oxidases** pass it straight to O₂. **Oxygenases** insert oxygen: **dioxygenases** two atoms, **monooxygenases** one.",
    "Each couple has a **redox potential**: how strongly it pulls electrons, measured against the **hydrogen electrode**. Electrons always slide from **low** to **high** potential, and the bigger the drop the more energy: **ΔG = −nFΔE**. So the cell builds a staircase, a **chain**, to capture it step by step.",
    "The carriers: **NAD⁺/NADH** and **NADP⁺/NADPH** (low, near the substrates), **flavins** (FAD, FMN, can go one electron at a time via **semiquinone**), **cytochromes** (one electron, Fe³⁺/Fe²⁺), **thiols** (**glutathione**, lipoate), **ubiquinone**, **Fe–S centres**, **vitamin C**, and **vitamin K**, which **warfarin** blocks."
  ], [
    "Ask him which way electrons flow and why.",
    "Ask what ΔG = −nFΔE means."
  ], [
    [["Define oxidation and reduction.", "oxidation;reduction"], ["What forms when O₂ gets one electron at a time?", "superoxide;hydroxyl radical"]],
    [["Dehydrogenase vs oxidase?", "dehydrogenases;oxidases"], ["Mono- vs dioxygenase?", "monooxygenases;dioxygenases"]],
    [["What's redox potential, and how is it measured?", "redox potential;hydrogen electrode"], ["Which way do electrons flow?", "low;high"], ["Equation linking ΔG and ΔE?", "δg = −nfδe"]],
    [["Name the nicotinamide carriers.", "nad⁺/nadh;nadp⁺/nadph"], ["Which carriers pass one electron?", "cytochromes;fe–s centres"], ["Thiol redox systems?", "thiols;glutathione"], ["What does warfarin block?", "vitamin k;warfarin"]]
  ]);
})();

(function () {
  "use strict";
  var add = function (id, spTitle, sp, spTease, clTitle, cl, clTease, hints) {
    window.SPICY_TITLES[id] = spTitle; window.SPICY[id] = sp; window.SPICY_TEASE[id] = spTease;
    window.CLEAN_TITLES[id] = clTitle; window.CLEAN[id] = cl; window.CLEAN_TEASE[id] = clTease;
    window.CALL_HINTS[id] = hints;
  };

  /* BE14 */
  add(415, "Pumping up the hot tub", [
    "Quick ATP without the tub, straight from the substrate: **glyceraldehyde-3-P dehydrogenase** makes **1,3-bisphosphoglycerate**, **enolase** makes **phosphoenolpyruvate**. In the mitochondria the **pyruvate dehydrogenase complex** cuts pyruvate to **acetyl-CoA** with five helpers: **TPP**, **lipoic acid**, **CoA**, **FAD**, **NAD⁺**.",
    "Now the tub. **NADH** hands electrons to **complex I** (FMN, Fe–S), succinate to **complex II** (FAD, no pumping). **Ubiquinone** carries them to **complex III** (Q-cycle), **cytochrome c** to **complex IV**, which gives them to **oxygen** to make **water**. Complexes I, III and IV **pump protons** up into the tub.",
    "Mitchell's **chemiosmotic** idea: the protons want back in (**gradient**: pH + voltage), and the only way is through **ATP synthase**, a spinning jet (**F₀** in the wall, **F₁** sticking into the matrix). Every spin squeezes out **ATP**. **P/O**: NADH ≈ 3, succinate ≈ 2.",
    "No **ADP**, no flow: **respiratory control**. Plug the jets: **rotenone** (I), **antimycin A** (III), **cyanide** and **CO** (IV), **oligomycin** (ATP synthase). Drill a hole in the tub (**uncouplers**, **dinitrophenol**): water pours back, no ATP, just **heat**. Cytosolic NADH gets in by **shuttles** (glycerol-phosphate, malate–aspartate)."
  ], [
    "Three complexes pump protons up, they rush back through one spinning jet: ATP.",
    "Cyanide plugs complex IV. Game over in minutes."
  ], "The hydroelectric dam", [
    "Quick ATP straight from the substrate: **glyceraldehyde-3-P dehydrogenase** makes **1,3-bisphosphoglycerate**, **enolase** makes **phosphoenolpyruvate**. In the mitochondria the **pyruvate dehydrogenase complex** turns pyruvate into **acetyl-CoA** with five cofactors: **TPP**, **lipoic acid**, **CoA**, **FAD**, **NAD⁺**.",
    "Now the dam. **NADH** gives electrons to **complex I** (FMN, Fe–S), succinate to **complex II** (FAD, no pumping). **Ubiquinone** carries them to **complex III** (Q-cycle), **cytochrome c** to **complex IV**, which passes them to **oxygen** to make **water**. Complexes I, III and IV **pump protons** into the reservoir.",
    "Mitchell's **chemiosmotic** theory: the protons want to flow back (**gradient**: pH + voltage), and the only way is through **ATP synthase**, a rotary turbine (**F₀** in the membrane, **F₁** in the matrix). Each turn makes **ATP**. **P/O**: NADH ≈ 3, succinate ≈ 2.",
    "No **ADP**, no flow: **respiratory control**. Blockers: **rotenone** (I), **antimycin A** (III), **cyanide** and **CO** (IV), **oligomycin** (ATP synthase). A hole in the dam (**uncouplers**, **dinitrophenol**): protons rush back, no ATP, only **heat**. Cytosolic NADH enters by **shuttles** (glycerol-phosphate, malate–aspartate)."
  ], [
    "Ask him to name all four complexes and their prosthetic groups.",
    "Ask what an uncoupler does to O₂ use and ATP."
  ], [
    [["Two glycolysis enzymes that make macroergic compounds?", "glyceraldehyde-3-p dehydrogenase;enolase"], ["Five cofactors of the PDH complex?", "tpp;lipoic acid;coa;fad;nad⁺"]],
    [["Order of the chain from NADH to O₂?", "complex i;ubiquinone;complex iii;cytochrome c;complex iv"], ["Which complex doesn't pump?", "complex ii"], ["What's made at the end?", "water"]],
    [["Whose theory, and what drives ATP synthase?", "chemiosmotic;gradient"], ["Parts of ATP synthase?", "atp synthase;f₀;f₁"], ["P/O ratios?", "p/o"]],
    [["What controls the rate?", "respiratory control;adp"], ["Name inhibitors for each complex.", "rotenone;antimycin a;cyanide;oligomycin"], ["What do uncouplers do?", "uncouplers;heat"], ["How does cytosolic NADH get in?", "shuttles"]]
  ]);

  /* BE15 */
  add(416, "The sauna date", [
    "**Free oxidation** is burning without making ATP: the energy comes out as **heat**. About **20%** of your O₂ goes this way: metabolic **oxidases** and **oxygenases**, **thermogenesis**, and the immune system's ROS.",
    "Cold night: **shivering** burns ATP fast but can't last. The real heater: **TRH → TSH → T3/T4** and **noradrenaline** start **lipolysis**; the **free fatty acids** are fuel and **uncouplers**. **Brown fat** has **thermogenin (UCP1)**, a hole that lets protons back without making ATP: pure heat. Babies are packed with it.",
    "**Oxidases** hand electrons straight to O₂ and leave **H₂O₂**: **amino acid oxidases** (FAD), **MAO** (breaks down dopamine and serotonin; MAO-B and **Parkinson's**), **xanthine oxidase** (makes **uric acid**, Mo), aldehyde oxidase, **diamine oxidase** (histamine).",
    "**Oxygenases** stick oxygen in. **Dioxygenases** put two atoms in (**homogentisate dioxygenase**, missing in **alkaptonuria**; **IDO** in tryptophan breakdown). **Monooxygenases** put one in: **BH4** hydroxylases and **cytochrome P450**, which uses **NADPH** to make drugs water-soluble, but turns smoke into **epoxides** that cause **cancer**. **Phenobarbital** and alcohol **induce** it."
  ], [
    "Brown fat has a hole in its dam. Protons leak back, you get heat. That's why babies are warm.",
    "P450 makes drugs washable but turns cigarette smoke into cancer."
  ], "The winter heater", [
    "**Free oxidation** is oxidation without ATP: the energy is released as **heat**. About **20%** of O₂ is used this way: metabolic **oxidases** and **oxygenases**, **thermogenesis**, and ROS from immune cells.",
    "In the cold, **shivering** burns ATP fast but can't last. The lasting heater: **TRH → TSH → T3/T4** and **noradrenaline** start **lipolysis**; the **free fatty acids** are fuel and **uncouplers**. **Brown fat** has **thermogenin (UCP1)**, a channel that lets protons back without making ATP: pure heat. Newborns have a lot of it.",
    "**Oxidases** pass electrons straight to O₂ and leave **H₂O₂**: **amino acid oxidases** (FAD), **MAO** (breaks down dopamine and serotonin; MAO-B and **Parkinson's**), **xanthine oxidase** (makes **uric acid**, Mo), aldehyde oxidase, **diamine oxidase** (histamine).",
    "**Oxygenases** insert oxygen. **Dioxygenases** add two atoms (**homogentisate dioxygenase**, missing in **alkaptonuria**; **IDO** in tryptophan breakdown). **Monooxygenases** add one: **BH4** hydroxylases and **cytochrome P450**, which uses **NADPH** to make drugs water-soluble, but turns smoke into **epoxides** that cause **cancer**. **Phenobarbital** and alcohol **induce** it."
  ], [
    "Ask him what thermogenin does.",
    "Ask how P450 can cause cancer."
  ], [
    [["What is free oxidation?", "free oxidation;heat"], ["What share of O₂ goes this way?", "20%"]],
    [["Which hormones drive thermogenesis?", "t3/t4;noradrenaline"], ["What do free fatty acids do?", "free fatty acids;uncouplers"], ["What's special in brown fat?", "brown fat;thermogenin (ucp1)"]],
    [["What do oxidases produce?", "oxidases;h₂o₂"], ["Name oxidases.", "mao;xanthine oxidase"], ["MAO-B is linked to which disease?", "parkinson's"]],
    [["Mono- vs dioxygenase examples?", "dioxygenases;homogentisate dioxygenase;monooxygenases"], ["What does P450 use, and what does it do to drugs?", "cytochrome p450;nadph"], ["How can P450 cause cancer?", "epoxides;cancer"], ["What induces it?", "phenobarbital"]]
  ]);

  /* BE16 */
  add(417, "The jealous exes", [
    "Oxygen loves you but gets toxic when it takes electrons one at a time. **Free radicals** have an **unpaired electron**. The gang: **superoxide**, **hydrogen peroxide**, the psycho **hydroxyl radical**, plus NO and peroxynitrite. Iron makes it worse: the **Fenton reaction** turns H₂O₂ into hydroxyl radical, and **Haber–Weiss** keeps the iron recycled.",
    "Where they come from: **radiation**, **cigarette smoke**, pollution, metals, alcohol, reperfusion; and inside you **mitochondria** (complex I and III leak), **xanthine oxidase**, **P450**. Some on purpose: the **respiratory burst** of white cells, by **NADPH oxidase** and **myeloperoxidase** (bleach!). No NADPH oxidase = **chronic granulomatous disease**.",
    "When they outnumber the cops it's **oxidative stress**. They wreck **lipids** (**lipid peroxidation**, a chain reaction, marker **MDA**), **proteins** (carbonyls, cross-links) and **DNA** (**8-OH-dG**, mutations). That's behind **atherosclerosis**, **cancer**, **asthma**, **COPD**, Parkinson's, Alzheimer's.",
    "The cops: **SOD** (**SOD1** Cu/Zn cytosol, **SOD2** Mn in mitochondria, the most important, SOD3 outside), **catalase** (peroxisomes) and **glutathione peroxidase** (**selenium**) turn H₂O₂ into water. **Glutathione reductase** recharges GSH with **NADPH** from **G6PD**. Plus **vitamin E**, **vitamin C**, carotenoids, flavonoids. No G6PD = **favism**: red cells pop after fava beans.",
    "**NO synthase** turns **arginine** into **NO** (cofactors FAD, FMN, heme, **BH4**). NO switches on **guanylate cyclase**, **cGMP** relaxes the smooth muscle: vessels open, and so does the penis. **Sildenafil** blocks **PDE5** so cGMP stays. **ADMA** blocks NO synthase: **endothelial dysfunction**."
  ], [
    "Superoxide, peroxide, hydroxyl: the jealous exes. SOD, catalase, GPx are the cops.",
    "NO, cGMP, PDE5. Ask him how Viagra works."
  ], "The vandals and the police", [
    "Oxygen is essential but becomes toxic when it takes electrons one at a time. **Free radicals** have an **unpaired electron**. The gang: **superoxide**, **hydrogen peroxide**, the very reactive **hydroxyl radical**, plus NO and peroxynitrite. Iron makes it worse: the **Fenton reaction** turns H₂O₂ into hydroxyl radical, and **Haber–Weiss** keeps the iron recycled.",
    "Sources: **radiation**, **cigarette smoke**, pollution, metals, alcohol, reperfusion; inside the body **mitochondria** (complex I and III leak), **xanthine oxidase**, **P450**. Some on purpose: the **respiratory burst** of white cells, by **NADPH oxidase** and **myeloperoxidase** (bleach). No NADPH oxidase = **chronic granulomatous disease**.",
    "When they outnumber the defences it's **oxidative stress**. They damage **lipids** (**lipid peroxidation**, a chain reaction, marker **MDA**), **proteins** (carbonyls, cross-links) and **DNA** (**8-OH-dG**, mutations). That's behind **atherosclerosis**, **cancer**, **asthma**, **COPD**, Parkinson's, Alzheimer's.",
    "The police: **SOD** (**SOD1** Cu/Zn cytosol, **SOD2** Mn in mitochondria, the most important, SOD3 outside), **catalase** (peroxisomes) and **glutathione peroxidase** (**selenium**) turn H₂O₂ into water. **Glutathione reductase** recharges GSH with **NADPH** from **G6PD**. Plus **vitamin E**, **vitamin C**, carotenoids, flavonoids. No G6PD = **favism**: red cells burst after fava beans.",
    "**NO synthase** turns **arginine** into **NO** (cofactors FAD, FMN, heme, **BH4**). NO activates **guanylate cyclase**, **cGMP** relaxes smooth muscle and vessels open. **Sildenafil** blocks **PDE5** so cGMP lasts. **ADMA** blocks NO synthase: **endothelial dysfunction**."
  ], [
    "Ask him each SOD's metal and where it lives.",
    "Ask him to walk through lipid peroxidation."
  ], [
    [["What is a free radical?", "free radicals;unpaired electron"], ["Name the ROS.", "superoxide;hydrogen peroxide;hydroxyl radical"], ["What's the Fenton reaction?", "fenton reaction"]],
    [["External sources of ROS?", "radiation;cigarette smoke"], ["Internal by-product sources?", "mitochondria;xanthine oxidase"], ["What makes ROS on purpose?", "respiratory burst;nadph oxidase;myeloperoxidase"], ["NADPH oxidase deficiency?", "chronic granulomatous disease"]],
    [["What's oxidative stress?", "oxidative stress"], ["What do ROS damage? Markers?", "lipid peroxidation;mda;8-oh-dg"], ["Which diseases?", "atherosclerosis;copd"]],
    [["Name the SODs with their metals.", "sod1;sod2"], ["Which enzymes remove H₂O₂?", "catalase;glutathione peroxidase"], ["What keeps glutathione reduced?", "glutathione reductase;g6pd"], ["Non-enzymatic antioxidants?", "vitamin e;vitamin c"], ["G6PD deficiency?", "favism"]],
    [["How is NO made?", "no synthase;arginine"], ["How does NO relax muscle?", "guanylate cyclase;cgmp"], ["How does sildenafil work?", "sildenafil;pde5"], ["What blocks NO synthase?", "adma"]]
  ]);
})();
