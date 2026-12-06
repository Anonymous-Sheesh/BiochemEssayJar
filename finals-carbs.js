/*
  Finals pack: Carbohydrate metabolism (syllabus topics 17–25 and 46) + 8 metabolic pathways.
  Source: Trakia lectures 17–25 and 46 (2025). ATP counts follow the lectures (NADH = 3, FADH₂ = 2).
  Made by Ibad Siddiqui.
*/
(function () {
  "use strict";
  var P = function (s, k, src) { return { tier: "pass", s: s, k: k, src: src }; };
  var B = function (s, k, src) { return { tier: "boost", s: s, k: k, src: src }; };
  var S = function (h) { return { h: h, atoms: Array.prototype.slice.call(arguments, 1) }; };
  var F = function (name, f, note) { return { m: name, f: f, note: note }; };
  var Z = function (n, enz, det, dis) { return { n: n, e: enz, d: det, x: dis }; };
  var L = function (h, rows) { return { h: h, rows: rows }; };
  var CH = function (parts) {
    var links = [], starts = [];
    parts.forEach(function (p) { starts.push([links.length, p[0]]); links.push.apply(links, p[1]); });
    return { chain: links.join(" → "), parts: starts };
  };
  var X = function (o, ch) { for (var k in ch) o[k] = ch[k]; return o; };
  var essays = [], pathways = [];
  window.TOPIC_PACKS = window.TOPIC_PACKS || [];
  window.TOPIC_PACKS.push({ key: "c", name: "Carbohydrate metabolism", short: "Carbs", pre: "C", word: "Topic", ppre: "CP", pword: "Carb pathway", order: 12 });

  /* ============================================================ C17 */
  essays.push(X({
    id: 501, num: "17", topic: "c", lecture: "C17", day: 1,
    q: "General characteristics of metabolism - catabolic and anabolic processes, metabolic pathways, compartmentalization of metabolic processes, regulation of metabolism.",
    draw: "Three-stage funnel: Stage 1 big molecules (proteins, polysaccharides, fats) → building blocks (amino acids, glucose, fatty acids + glycerol); Stage 2 → acetyl-CoA; Stage 3 TCA cycle + respiratory chain → CO₂, H₂O, ATP. Arrows down = catabolism (releases ATP, NADH), arrows up = anabolism (uses ATP, NADPH). Side box: which organelle does what.",
    hook: "Metabolism is a city's economy. Catabolism is the demolition crew: it breaks big buildings into bricks and sells the scrap for cash (ATP) and batteries (NADH). Anabolism is the construction crew: it buys bricks and builds, paying with ATP and NADPH. Everything ends up at one central market, acetyl-CoA and the Krebs cycle, and the government (hormones, allosteric signals) decides who works when.",
    links: "Bioenergetics BE12 (ATP, coupling), BE14 (respiratory chain); TCA cycle C18; cell compartments PE4.",
    setting: "Cytosol (glycolysis, PPP, fatty acid synthesis, gluconeogenesis part), mitochondria (PDH, TCA, β-oxidation, OxPhos, ketogenesis), ER (lipid synthesis, P450), lysosomes (breakdown).",
    cast: [["ATP", "Energy currency made by catabolism, spent by anabolism"], ["NAD⁺/NADH", "Collects electrons in catabolism → respiratory chain"], ["NADP⁺/NADPH", "Gives electrons for reductive synthesis (from PPP)"], ["Acetyl-CoA", "Common product of carbohydrate, fat and amino-acid breakdown"], ["Key (rate-limiting) enzymes", "Irreversible, regulated steps: hexokinase, PFK-1, pyruvate kinase, PDH, citrate synthase, glycogen phosphorylase…"], ["Insulin / glucagon / adrenaline", "Hormones switching between storage and release"]],
    twists: ["Catabolic and anabolic pathways between the same two molecules are never the exact reverse: they share reversible steps but use different enzymes at irreversible steps, so each can be regulated alone.", "Regulation levels: amount of enzyme (induction/repression), activity (allosteric, covalent), substrate availability, compartmentalisation, hormones."],
    disease: ["**Inborn errors of metabolism** block a pathway (see enzymopathies PE9b).", "**Diabetes mellitus** is a disorder of regulation: insulin missing or ignored → catabolic state despite high glucose (C46)."],
    connect: ["Acetyl-CoA links carbohydrates, lipids and amino acids (lipid and N-compound sections).", "NADPH from the PPP (C21) feeds anabolism and antioxidant defence (BE16)."],
    angle: [],
    rapid: [["**Catabolism**", "NAD⁺, FAD", "Activated by glucagon, adrenaline, AMP", "Cachexia, starvation", "Demolition crew"], ["**Anabolism**", "NADPH, ATP", "Activated by insulin", "Obesity, fatty liver", "Construction crew"], ["**Acetyl-CoA**", "CoA (B5)", "Hub", "–", "Central market"], ["**Rate-limiting enzyme**", "–", "Allosteric/covalent/induction", "Enzymopathies", "Slowest machine sets the pace"]],
    sections: [
      S("Metabolism and its stages",
        P("Metabolism is the sum of all chemical reactions in the body; it has catabolic (degradative, energy-releasing) and anabolic (synthetic, energy-consuming) processes.", "catabol; anabol", "C17"),
        P("Catabolism is oxidative, converges, releases energy as ATP and reduced coenzymes (NADH, FADH₂).", "oxidat; converg|atp|nadh", "C17"),
        P("Anabolism is reductive, diverges, uses ATP and NADPH.", "reductive|nadph; diverg|atp", "C17"),
        P("Three stages: (1) polymers → monomers, (2) monomers → acetyl-CoA, (3) TCA cycle and respiratory chain → CO₂, H₂O, ATP.", "three stage|3 stage|stage; acetyl coa; tca|krebs|citric", "C17")
      ),
      S("Metabolic pathways",
        P("A metabolic pathway is a sequence of enzyme reactions converting a substrate into a product through intermediates (linear, branched, cyclic).", "pathway; sequence|intermediate", "C17"),
        P("Catabolic and anabolic pathways are not simple reversals: irreversible steps use different enzymes, allowing separate regulation.", "not revers|different enzyme|irreversible", "C17"),
        B("Amphibolic pathways (TCA cycle) serve both catabolism and anabolism.", "amphibol", "C17")
      ),
      S("Compartmentalisation",
        P("Pathways are separated in compartments: glycolysis, PPP, fatty acid synthesis in cytosol; PDH, TCA, β-oxidation, OxPhos in mitochondria.", "cytosol; mitochondri; glycolysis|tca|beta oxidation|β oxidation", "C17"),
        P("Some pathways use two compartments (urea cycle, heme synthesis, gluconeogenesis), needing membrane transporters and shuttles.", "two compartment|shuttle|transporter", "C17")
      ),
      S("Regulation of metabolism",
        P("Regulation acts on key (rate-limiting) enzymes catalysing irreversible steps.", "rate limiting|key enzyme|regulatory enzyme; irreversible", "C17"),
        P("Mechanisms: allosteric effectors (feedback), covalent modification (phosphorylation by hormone signals), changing enzyme amount (induction/repression), substrate availability.", "allosteric; covalent|phosphorylat; induction|repression", "C17"),
        P("Hormones: insulin (fed, anabolic), glucagon and adrenaline (fasting/stress, catabolic) act via signalling cascades.", "insulin; glucagon|adrenaline|epinephrine", "C17")
      )
    ]
  }, CH([
    ["Metabolism and its stages", [
      "metabolism is all the chemical reactions of the body: catabolism plus anabolism",
      "catabolism breaks molecules down, is oxidative and releases energy as ATP, NADH and FADH2",
      "anabolism builds molecules, is reductive and uses ATP and NADPH",
      "stage 1: polymers are broken into monomers",
      "stage 2: monomers are turned into acetyl-CoA",
      "stage 3: the TCA cycle and respiratory chain oxidise acetyl-CoA to CO2 and water, making most ATP"
    ]],
    ["Metabolic pathways", [
      "a pathway is a chain of enzyme reactions from substrate to product through intermediates",
      "pathways can be linear, branched or cyclic",
      "synthesis and breakdown are not simple reversals: irreversible steps use different enzymes",
      "this lets each direction be regulated separately; the TCA cycle is amphibolic"
    ]],
    ["Compartmentalisation", [
      "glycolysis, the pentose phosphate pathway and fatty acid synthesis run in the cytosol",
      "PDH, the TCA cycle, β-oxidation and oxidative phosphorylation run in mitochondria",
      "some pathways use two compartments, like the urea cycle and gluconeogenesis, so they need transporters and shuttles"
    ]],
    ["Regulation of metabolism", [
      "regulation targets the key enzymes at irreversible, rate-limiting steps",
      "fast control: allosteric effectors and feedback inhibition",
      "fast control: covalent modification, phosphorylation triggered by hormones",
      "slow control: changing the amount of enzyme by induction or repression",
      "insulin drives storage and synthesis; glucagon and adrenaline drive breakdown and release"
    ]]
  ])));

  /* ============================================================ C18 */
  essays.push(X({
    id: 502, num: "18", topic: "c", lecture: "C18", day: 1,
    q: "Citric acid cycle. Mechanisms of regulation. Metabolic and energetic balance.",
    draw: "Circle with 8 stations: oxaloacetate (4C) + acetyl-CoA (2C) → citrate (6C) → isocitrate → α-ketoglutarate (5C, CO₂, NADH) → succinyl-CoA (4C, CO₂, NADH) → succinate (GTP) → fumarate (FADH₂) → malate → oxaloacetate (NADH). Mark the 3 regulated enzymes in red and arrows out to anabolism (citrate → fatty acids, α-KG → glutamate, succinyl-CoA → heme, oxaloacetate → aspartate/glucose).",
    hook: "The Krebs cycle is a merry-go-round that never stops. Oxaloacetate is the seat that stays; acetyl-CoA is the passenger who gets on. In one ride the passenger's two carbons are burned off as two CO₂, and the ride pays out 3 NADH, 1 FADH₂ and 1 GTP. Those batteries go to the respiratory chain: 12 ATP per acetyl-CoA. The seat (oxaloacetate) is back at the start, ready for the next passenger.",
    links: "Pathway CP3 is this cycle with formulas; PDH (CP2) feeds it; respiratory chain BE14; urea cycle connection in N-compounds.",
    setting: "Mitochondrial matrix (succinate dehydrogenase sits in the inner membrane as complex II). Needs O₂ indirectly (NAD⁺ and FAD regenerated by the respiratory chain).",
    cast: [["Citrate synthase", "OAA + acetyl-CoA → citrate; inhibited by citrate, ATP, NADH, long-chain acyl-CoA"], ["Aconitase", "Citrate ⇄ isocitrate via cis-aconitate; Fe–S; inhibited by fluoroacetate (fluorocitrate)"], ["Isocitrate dehydrogenase", "NAD⁺ → NADH, CO₂; main rate-limiting; + ADP, Ca²⁺; − ATP, NADH"], ["α-Ketoglutarate dehydrogenase complex", "TPP, lipoate, CoA, FAD, NAD⁺ → succinyl-CoA, CO₂, NADH; − succinyl-CoA, NADH; + Ca²⁺"], ["Succinyl-CoA synthetase", "Substrate-level phosphorylation → GTP"], ["Succinate dehydrogenase", "FAD → FADH₂; complex II; malonate competitive inhibitor"], ["Fumarase", "Adds water → L-malate"], ["Malate dehydrogenase", "NAD⁺ → NADH; regenerates oxaloacetate"]],
    twists: ["Regulated at citrate synthase, isocitrate DH and α-KG DH, by energy charge: ATP and NADH inhibit, ADP and Ca²⁺ (muscle contraction) activate.", "Product inhibition: succinyl-CoA and NADH inhibit α-KG DH; citrate inhibits citrate synthase.", "Anaplerosis: pyruvate carboxylase (biotin) refills oxaloacetate when intermediates are drained for synthesis."],
    disease: ["**Thiamine (B1) deficiency** slows PDH and α-KG DH → lactic acidosis, beriberi, Wernicke.", "**Arsenite** binds lipoic acid → blocks PDH and α-KG DH.", "**Fluoroacetate** (rat poison) → fluorocitrate blocks aconitase.", "**Fumarase deficiency** and SDH mutations are rare causes of encephalopathy and tumours (paraganglioma)."],
    connect: ["Citrate leaves to the cytosol for fatty acid synthesis (lipids).", "α-Ketoglutarate ⇄ glutamate by transamination (N-compounds); succinyl-CoA + glycine → heme.", "Oxaloacetate → PEP in gluconeogenesis (C23); fumarate from the urea cycle re-enters here."],
    angle: ["Lecture count: 3 NADH × 3 + 1 FADH₂ × 2 + 1 GTP = 12 ATP per acetyl-CoA. Use these numbers, they are what the department uses."],
    rapid: [["**Citrate synthase**", "–", "− citrate, ATP, NADH, acyl-CoA", "–", "Passenger boards"], ["**Aconitase**", "Fe–S", "–", "Fluoroacetate poisoning", "Flip the OH"], ["**Isocitrate DH**", "NAD⁺", "+ ADP, Ca²⁺; − ATP, NADH (rate-limiting)", "–", "First CO₂ out"], ["**α-KG DH complex**", "TPP, lipoate, CoA, FAD, NAD⁺", "− succinyl-CoA, NADH; + Ca²⁺", "B1 deficiency, arsenite", "PDH's twin"], ["**Succinyl-CoA synthetase**", "GDP, Pi", "–", "–", "Free coin: GTP"], ["**Succinate DH**", "FAD, Fe–S", "Malonate (competitive)", "SDH tumours", "Complex II"], ["**Fumarase**", "H₂O", "–", "Fumarase deficiency", "Add water"], ["**Malate DH**", "NAD⁺", "–", "–", "Back to the seat"]],
    sections: [
      S("Overview",
        P("The citric acid (Krebs, TCA) cycle oxidises acetyl-CoA to 2 CO₂ in the mitochondrial matrix; it is the final common pathway of carbohydrate, fat and amino-acid oxidation.", "citric|krebs|tca; acetyl coa; co2|mitochondri", "C18"),
        P("It is amphibolic: intermediates are also used for synthesis.", "amphibol", "C18")
      ),
      S("The reactions",
        P("Citrate synthase: oxaloacetate + acetyl-CoA + H₂O → citrate + CoA.", "citrate synthase; oxaloacetate; citrate", "C18"),
        P("Aconitase (Fe–S): citrate ⇄ cis-aconitate ⇄ isocitrate.", "aconitase; isocitrate", "C18"),
        P("Isocitrate dehydrogenase: isocitrate + NAD⁺ → α-ketoglutarate + CO₂ + NADH.", "isocitrate dehydrogenase; ketoglutarate; nadh|co2", "C18"),
        P("α-Ketoglutarate dehydrogenase complex (TPP, lipoate, CoA, FAD, NAD⁺): → succinyl-CoA + CO₂ + NADH.", "ketoglutarate dehydrogenase; succinyl coa; tpp|lipo", "C18"),
        P("Succinyl-CoA synthetase: succinyl-CoA + GDP + Pi → succinate + GTP + CoA (substrate-level phosphorylation).", "succinyl coa synthetase|succinate thiokinase; gtp", "C18"),
        P("Succinate dehydrogenase (FAD, complex II): succinate → fumarate + FADH₂; fumarase: + H₂O → L-malate; malate dehydrogenase: malate + NAD⁺ → oxaloacetate + NADH.", "succinate dehydrogenase; fad|fadh2; fumarase; malate dehydrogenase", "C18")
      ),
      S("Energetic balance",
        P("Per acetyl-CoA: 2 CO₂, 3 NADH, 1 FADH₂, 1 GTP.", "3 nadh; fadh2; gtp", "C18"),
        P("3 NADH × 3 + 1 FADH₂ × 2 + 1 GTP = 12 ATP (lecture values).", "12", "C18"),
        B("Glucose fully oxidised gives 38 ATP (36 with the glycerol-phosphate shuttle).", "38|36", "C20")
      ),
      S("Regulation and anaplerosis",
        P("Key enzymes: citrate synthase, isocitrate dehydrogenase (main), α-ketoglutarate dehydrogenase.", "citrate synthase; isocitrate; ketoglutarate", "C18"),
        P("Inhibited by high energy signals ATP, NADH and by products (citrate, succinyl-CoA); activated by ADP and Ca²⁺.", "atp|nadh; adp|ca", "C18"),
        P("Anaplerotic reactions refill intermediates: pyruvate carboxylase (biotin) makes oxaloacetate from pyruvate; transamination gives α-KG and oxaloacetate.", "anaplerot; pyruvate carboxylase|biotin", "C18"),
        B("Cataplerotic uses: citrate → fatty acids, α-KG → glutamate, succinyl-CoA → heme, oxaloacetate → aspartate and glucose.", "heme|glutamate|aspartate|fatty acid", "C18")
      )
    ]
  }, CH([
    ["Overview", [
      "the TCA cycle in the mitochondrial matrix burns acetyl-CoA to 2 CO2",
      "it is the common final pathway for carbohydrates, fats and amino acids",
      "it is amphibolic: it also supplies building blocks for synthesis"
    ]],
    ["The reactions", [
      "citrate synthase joins oxaloacetate and acetyl-CoA into citrate",
      "aconitase (Fe-S) moves the OH, giving isocitrate via cis-aconitate",
      "isocitrate dehydrogenase makes α-ketoglutarate, NADH and the first CO2",
      "α-ketoglutarate dehydrogenase complex (TPP, lipoate, CoA, FAD, NAD+) makes succinyl-CoA, NADH and the second CO2",
      "succinyl-CoA synthetase uses the thioester to make GTP",
      "succinate dehydrogenase (complex II) makes fumarate and FADH2",
      "fumarase adds water, giving malate",
      "malate dehydrogenase makes NADH and regenerates oxaloacetate"
    ]],
    ["Energetic balance", [
      "one turn: 2 CO2, 3 NADH, 1 FADH2, 1 GTP",
      "3 NADH times 3 plus FADH2 times 2 plus GTP = 12 ATP per acetyl-CoA",
      "a whole glucose gives 38 ATP aerobically"
    ]],
    ["Regulation and anaplerosis", [
      "three key enzymes: citrate synthase, isocitrate dehydrogenase (main) and α-ketoglutarate dehydrogenase",
      "ATP, NADH, citrate and succinyl-CoA inhibit; ADP and Ca2+ activate",
      "anaplerosis refills the cycle: pyruvate carboxylase with biotin makes oxaloacetate",
      "intermediates leave for synthesis: citrate to fatty acids, α-ketoglutarate to glutamate, succinyl-CoA to heme"
    ]]
  ])));

  /* ============================================================ C19 */
  essays.push(X({
    id: 503, num: "19", topic: "c", lecture: "C19", day: 2,
    q: "Basic rules and reactions in carbohydrate metabolism. Digestion and absorption. Disorders.",
    draw: "Gut tube: mouth (salivary α-amylase) → stomach (stops, acid) → duodenum (pancreatic α-amylase) → brush border (sucrase–isomaltase, glucoamylase, lactase, trehalase) → enterocyte: SGLT1 (glucose, galactose with Na⁺) and GLUT5 (fructose) at the luminal side, GLUT2 to blood. Then the cell: glucose → glucose-6-phosphate (hexokinase/glucokinase) at the centre with 4 arrows: glycolysis, glycogen, PPP, (liver) free glucose.",
    hook: "Carbohydrates arrive as long chains and pairs. Scissors (amylases, then brush-border enzymes) cut them into single sugars, because only single sugars fit through the doors of the gut cell. Glucose and galactose need a Na⁺ escort (SGLT1), fructose walks in alone (GLUT5). Once inside any cell, glucose gets a phosphate tag (glucose-6-phosphate) that traps it, and from that crossroads it can be burned, stored or used for building.",
    links: "Monosaccharides and glycosidic bonds PE1; transport types PE4; glycolysis C20, glycogen C24, PPP C21.",
    setting: "Mouth, small intestine lumen and brush border, enterocyte, portal blood, then every cell (cytosol).",
    cast: [["Salivary α-amylase", "Endoglycosidase α-1,4; activated by Cl⁻"], ["Pancreatic α-amylase", "Main starch digestion → maltose, maltotriose, α-limit dextrins"], ["Sucrase–isomaltase", "Sucrose, maltose, isomaltose (α-1,6)"], ["Glucoamylase (maltase)", "Exo-α-1,4"], ["Lactase", "β-1,4 galactoside; falls after weaning"], ["SGLT1", "Na⁺-glucose/galactose symport (secondary active)"], ["GLUT5", "Fructose, facilitated"], ["GLUT2", "Basolateral exit; also liver, β-cells"], ["Hexokinase / glucokinase", "Glucose → glucose-6-P (trap)"]],
    twists: ["Only monosaccharides are absorbed.", "Cellulose (β-1,4) cannot be digested: dietary fibre, fermented by bacteria to short-chain fatty acids.", "Glucose-6-phosphate is the crossroads; liver and kidney can release free glucose (glucose-6-phosphatase)."],
    disease: ["**Lactose intolerance** (lactase deficiency): bacteria ferment lactose → bloating, gas, osmotic diarrhoea.", "**Sucrase–isomaltase deficiency**: diarrhoea after sucrose.", "**Glucose–galactose malabsorption** (SGLT1 defect).", "**Oral rehydration solution** works because SGLT1 drags Na⁺ and water in with glucose."],
    connect: ["GLUT4 (insulin-dependent) in muscle and fat (C25, C46).", "Galactose and fructose enter glycolysis (C22)."],
    angle: [],
    rapid: [["**Salivary α-amylase**", "Cl⁻", "Stopped by stomach acid", "–", "Starts in the mouth"], ["**Pancreatic α-amylase**", "Cl⁻", "Secreted with pancreatic juice", "Pancreatitis (↑ in blood)", "Main starch cutter"], ["**Lactase**", "–", "Declines after weaning", "Lactose intolerance", "Milk sugar scissors"], ["**Sucrase–isomaltase**", "–", "Brush border", "Congenital deficiency", "Two blades, one enzyme"], ["**SGLT1**", "Na⁺", "Secondary active", "Glucose-galactose malabsorption; ORS", "Sodium escort"], ["**GLUT5**", "–", "Facilitated", "–", "Fructose walks alone"], ["**GLUT2**", "–", "High Km", "–", "Exit door to blood"], ["**GLUT4**", "–", "Insulin moves it to membrane", "Insulin resistance", "Insulin's door"]],
    sections: [
      S("Dietary carbohydrates",
        P("Carbohydrates give 40–45% of daily calories: polysaccharides (starch, glycogen), disaccharides (sucrose, lactose, maltose), monosaccharides (fructose, glucose).", "starch; sucrose|lactose; polysacchar|disacchar", "C19"),
        P("Dietary fibre (cellulose β-1,4, hemicellulose, pectin, lignin) is not digested; it is fermented by microbiota to short-chain fatty acids, speeds transit and lowers glucose and cholesterol absorption.", "fibre|fiber|cellulose; ferment|short chain|transit", "C19")
      ),
      S("Digestion",
        P("Salivary α-amylase (activated by Cl⁻) and pancreatic α-amylase cut internal α-1,4 bonds → maltose, maltotriose, α-limit dextrins.", "amylase; alpha 1 4|α 1 4|1 4; dextrin|maltose", "C19"),
        P("Brush-border enzymes finish: sucrase–isomaltase (sucrose, maltose, α-1,6), glucoamylase (exo α-1,4), lactase (β-1,4), trehalase.", "sucrase|isomaltase; lactase; brush border|glucoamylase", "C19")
      ),
      S("Absorption and transport",
        P("Only monosaccharides are absorbed: glucose and galactose by SGLT1 (Na⁺ symport, secondary active), fructose by GLUT5 (facilitated).", "sglt1|sglt; glut5; monosacchar", "C19"),
        P("They leave the enterocyte by GLUT2 into portal blood; GLUT4 in muscle and adipose is insulin-dependent, GLUT2 in liver and β-cells has high Km.", "glut2; glut4; insulin", "C19"),
        P("In cells glucose is phosphorylated to glucose-6-phosphate (hexokinase; glucokinase in liver), which traps it; G6P goes to glycolysis, glycogen, PPP, or (liver) free glucose.", "glucose 6 phosphate|g6p; hexokinase|glucokinase; trap|glycolysis", "C19")
      ),
      S("Disorders",
        P("Lactase deficiency (lactose intolerance): undigested lactose → bacterial fermentation → gas, bloating, osmotic diarrhoea.", "lactase deficiency|lactose intolerance; diarrh|ferment", "C19"),
        B("Sucrase–isomaltase deficiency and glucose–galactose malabsorption (SGLT1) give diarrhoea after the offending sugar.", "sucrase isomaltase deficiency|malabsorption", "C19")
      )
    ]
  }, CH([
    ["Dietary carbohydrates", [
      "carbohydrates give 40-45% of calories: starch, glycogen, sucrose, lactose, fructose",
      "dietary fibre like cellulose (β-1,4) can't be digested",
      "gut bacteria ferment fibre into short-chain fatty acids; fibre speeds transit and lowers glucose and cholesterol absorption"
    ]],
    ["Digestion", [
      "salivary α-amylase, activated by Cl-, starts cutting α-1,4 bonds in the mouth",
      "pancreatic α-amylase does most of the work in the duodenum, giving maltose, maltotriose and limit dextrins",
      "brush-border enzymes finish: sucrase-isomaltase, glucoamylase, lactase, trehalase"
    ]],
    ["Absorption and transport", [
      "only monosaccharides are absorbed",
      "glucose and galactose enter with Na+ through SGLT1, secondary active transport",
      "fructose enters by facilitated diffusion through GLUT5",
      "all leave the enterocyte through GLUT2 into the portal vein",
      "muscle and fat take up glucose by insulin-dependent GLUT4",
      "inside cells hexokinase or glucokinase traps glucose as glucose-6-phosphate, the crossroads"
    ]],
    ["Disorders", [
      "lactase deficiency: bacteria ferment lactose, causing gas, bloating and osmotic diarrhoea",
      "sucrase-isomaltase deficiency and SGLT1 defects also cause diarrhoea after the sugar"
    ]]
  ])));

  /* ============================================================ C20 */
  essays.push(X({
    id: 504, num: "20", topic: "c", lecture: "C20", day: 2,
    q: "Glycolysis. Fate of NADH and pyruvate. Oxidative decarboxylation of pyruvate. Energetic yield under anaerobic and aerobic conditions. Relationship between glycolysis and respiration. Glycerophosphate and malate-aspartate shuttle systems.",
    draw: "Vertical ladder of 10 steps (see pathway CP1) with the 3 irreversible ones in red (hexokinase, PFK-1, pyruvate kinase). At the bottom, pyruvate splits: no O₂ → LDH → lactate (regenerates NAD⁺); with O₂ → into mitochondrion → PDH → acetyl-CoA → TCA. Side: the two shuttles bringing cytosolic NADH into the mitochondrion.",
    hook: "Glycolysis is splitting a chocolate bar. First you invest 2 ATP to unwrap it and break it in half (glucose → two trioses). Then each half pays you back 2 ATP and 1 NADH: net 2 ATP. With no oxygen, the cell must recycle NADH by dumping it on pyruvate to make lactate, so it can keep going (fast but poor: 2 ATP). With oxygen, pyruvate enters the mitochondrion, PDH turns it into acetyl-CoA, and the Krebs cycle and chain squeeze out the rest: 38 ATP.",
    links: "Pathways CP1 (glycolysis) and CP2 (PDH) with formulas; TCA C18; respiratory chain BE14; gluconeogenesis C23 reverses it.",
    setting: "Cytosol of every cell (RBCs rely only on glycolysis: no mitochondria). PDH and beyond in the mitochondrial matrix.",
    cast: [["Hexokinase / glucokinase", "Glucose → G6P, ATP; HK inhibited by G6P (low Km); GK liver/β-cell, high Km, induced by insulin"], ["Phosphofructokinase-1", "F6P → F1,6BP, ATP; rate-limiting; − ATP, citrate; + AMP, F2,6BP"], ["Aldolase", "F1,6BP → DHAP + GAP"], ["Triose phosphate isomerase", "DHAP ⇄ GAP"], ["GAPDH", "GAP + NAD⁺ + Pi → 1,3-BPG + NADH"], ["Phosphoglycerate kinase", "1,3-BPG → 3PG + ATP (substrate-level)"], ["Phosphoglycerate mutase", "3PG → 2PG"], ["Enolase", "2PG → PEP; Mg²⁺; fluoride inhibits"], ["Pyruvate kinase", "PEP → pyruvate + ATP; + F1,6BP; − ATP, alanine; glucagon inactivates (liver)"], ["LDH", "Pyruvate + NADH ⇄ lactate + NAD⁺"], ["PDH complex", "E1 (TPP), E2 (lipoate, CoA), E3 (FAD, NAD⁺); regulated by kinase/phosphatase"]],
    twists: ["PFK-1 is the main control point; in liver fructose-2,6-bisphosphate (made by PFK-2 when insulin is high, glucagon low) is its strongest activator.", "PDH is switched off by PDH kinase (phosphorylation; activated by ATP, NADH, acetyl-CoA) and on by PDH phosphatase (Ca²⁺, insulin).", "Anaerobic glycolysis survives only by regenerating NAD⁺ via LDH; the lactate goes to the liver (Cori cycle)."],
    disease: ["**Pyruvate kinase deficiency**: RBCs lack ATP → haemolytic anaemia.", "**Lactic acidosis**: shock/hypoxia, PDH deficiency, thiamine deficiency, metformin overdose.", "**Arsenate** uncouples GAPDH (no ATP from 1,3-BPG); **fluoride** blocks enolase (used in blood glucose tubes).", "**Cancer cells** use glycolysis even with oxygen (Warburg effect), the basis of FDG-PET scans."],
    connect: ["2,3-BPG shunt in RBCs regulates haemoglobin O₂ affinity.", "DHAP → glycerol-3-P for triacylglycerol synthesis (lipids).", "Acetyl-CoA → fatty acids, cholesterol, ketone bodies."],
    angle: [],
    rapid: [["**Hexokinase**", "Mg-ATP", "− G6P; low Km", "–", "Trap the glucose"], ["**Glucokinase**", "Mg-ATP", "High Km, induced by insulin, not inhibited by G6P", "MODY2", "Liver's glucose sensor"], ["**PFK-1**", "Mg-ATP", "− ATP, citrate; + AMP, F2,6BP (rate-limiting)", "–", "The commitment"], ["**Aldolase A/B**", "–", "–", "Aldolase B: fructose intolerance", "Cut in two"], ["**GAPDH**", "NAD⁺, Pi", "–", "Arsenate", "First NADH"], ["**Phosphoglycerate kinase**", "ADP", "–", "–", "First ATP payback"], ["**Enolase**", "Mg²⁺", "Fluoride inhibits", "–", "Make PEP"], ["**Pyruvate kinase**", "ADP, K⁺, Mg²⁺", "+ F1,6BP; − ATP, alanine, glucagon", "PK deficiency haemolysis", "Last ATP"], ["**LDH**", "NADH", "–", "Lactic acidosis", "Anaerobic escape"], ["**PDH complex**", "TPP, lipoate, CoA, FAD, NAD⁺", "Kinase off / phosphatase on", "PDH deficiency, B1, arsenite", "Gate to mitochondria"]],
    sections: [
      S("Glycolysis: preparatory phase",
        P("Glycolysis is the cytosolic breakdown of glucose to 2 pyruvate; it runs in all cells and is the only ATP source in erythrocytes.", "glycolysis; cytosol; pyruvate; erythrocyte|rbc", "C20"),
        P("Hexokinase (glucokinase in liver) phosphorylates glucose to glucose-6-P, using ATP (irreversible).", "hexokinase|glucokinase; glucose 6 phosphate|g6p", "C20"),
        P("Phosphoglucose isomerase makes fructose-6-P; PFK-1 uses the second ATP to make fructose-1,6-bisphosphate (rate-limiting, irreversible).", "phosphofructokinase|pfk; fructose 1 6|bisphosphate", "C20"),
        P("Aldolase splits it into DHAP and glyceraldehyde-3-P; triose phosphate isomerase converts DHAP to GAP.", "aldolase; dhap|dihydroxyacetone; triose phosphate isomerase|tpi", "C20")
      ),
      S("Glycolysis: pay-off phase",
        P("GAPDH oxidises GAP with NAD⁺ and Pi to 1,3-bisphosphoglycerate (NADH).", "gapdh|glyceraldehyde 3 phosphate dehydrogenase; bisphosphoglycerate|1 3 bpg; nadh", "C20"),
        P("Phosphoglycerate kinase: 1,3-BPG → 3-phosphoglycerate + ATP (substrate-level phosphorylation).", "phosphoglycerate kinase; atp", "C20"),
        P("Phosphoglycerate mutase → 2-PG; enolase (Mg²⁺) → phosphoenolpyruvate; pyruvate kinase → pyruvate + ATP (irreversible).", "enolase; phosphoenolpyruvate|pep; pyruvate kinase", "C20"),
        P("Regulation: hexokinase (− G6P), PFK-1 (− ATP, citrate; + AMP, F2,6BP; main), pyruvate kinase (+ F1,6BP; − ATP, alanine; inactivated by glucagon in liver).", "regulat; pfk|phosphofructokinase; fructose 2 6|f2 6bp", "C20")
      ),
      S("Fate of NADH and pyruvate",
        P("Anaerobically, LDH reduces pyruvate to lactate with NADH, regenerating NAD⁺ so glycolysis can continue; net 2 ATP per glucose.", "lactate; ldh|lactate dehydrogenase; nad; 2 atp", "C20"),
        P("Aerobically, pyruvate enters mitochondria and is oxidatively decarboxylated by PDH: pyruvate + CoA + NAD⁺ → acetyl-CoA + CO₂ + NADH.", "pyruvate dehydrogenase|pdh; acetyl coa; co2", "C20"),
        P("PDH complex: E1 pyruvate decarboxylase (TPP), E2 dihydrolipoyl transacetylase (lipoic acid, CoA), E3 dihydrolipoyl dehydrogenase (FAD, NAD⁺).", "tpp|thiamine; lipo; fad", "C20"),
        P("PDH is inhibited by products (acetyl-CoA, NADH) and by phosphorylation (PDH kinase, activated by ATP, NADH, acetyl-CoA); PDH phosphatase (Ca²⁺, insulin) activates it.", "pdh kinase|kinase; phosphatase; inhibit", "C20")
      ),
      S("Energy yield and shuttles",
        P("Anaerobic: glucose → 2 lactate, net 2 ATP. Aerobic: 2 ATP + 2 NADH (glycolysis) + 2 NADH (PDH) + 2 turns of TCA (24 ATP) = 38 ATP (36 with the glycerol-phosphate shuttle).", "38; 36|2 atp", "C20"),
        P("Cytosolic NADH cannot cross the inner membrane: the glycerol-3-phosphate shuttle (brain, muscle) gives FADH₂ in the membrane (2 ATP), the malate–aspartate shuttle (heart, liver) gives NADH in the matrix (3 ATP).", "glycerol 3 phosphate|glycerophosphate; malate aspartate; shuttle", "C20"),
        B("Pasteur effect: with O₂ cells use less glucose because aerobic oxidation gives far more ATP; tumours keep high glycolysis (Warburg).", "pasteur|warburg", "C20")
      )
    ]
  }, CH([
    ["Glycolysis: preparatory phase", [
      "glycolysis breaks glucose to 2 pyruvate in the cytosol of every cell; red cells depend on it alone",
      "hexokinase (glucokinase in liver) spends ATP to make glucose-6-phosphate",
      "phosphoglucose isomerase makes fructose-6-phosphate",
      "PFK-1 spends the second ATP making fructose-1,6-bisphosphate, the rate-limiting step",
      "aldolase splits it into DHAP and glyceraldehyde-3-phosphate",
      "triose phosphate isomerase turns DHAP into a second GAP"
    ]],
    ["Glycolysis: pay-off phase", [
      "GAPDH oxidises GAP with NAD+ and Pi to 1,3-bisphosphoglycerate, making NADH",
      "phosphoglycerate kinase makes the first ATP (substrate level)",
      "phosphoglycerate mutase gives 2-phosphoglycerate, enolase with Mg2+ makes PEP",
      "pyruvate kinase makes the second ATP and pyruvate",
      "control points: hexokinase, PFK-1 (main, activated by AMP and fructose-2,6-bisphosphate) and pyruvate kinase"
    ]],
    ["Fate of NADH and pyruvate", [
      "without oxygen LDH turns pyruvate into lactate, regenerating NAD+",
      "with oxygen pyruvate enters the mitochondrion",
      "PDH complex makes acetyl-CoA, CO2 and NADH",
      "E1 uses TPP, E2 lipoic acid and CoA, E3 FAD and NAD+",
      "PDH is switched off by products and by PDH kinase, switched on by PDH phosphatase"
    ]],
    ["Energy yield and shuttles", [
      "anaerobic: net 2 ATP per glucose",
      "aerobic: 38 ATP per glucose, 36 if NADH uses the glycerol-phosphate shuttle",
      "cytosolic NADH can't cross the inner membrane",
      "glycerol-3-phosphate shuttle hands electrons to FAD, worth 2 ATP",
      "malate-aspartate shuttle carries NADH into the matrix, worth 3 ATP"
    ]]
  ])));

  /* ============================================================ C21 */
  essays.push(X({
    id: 505, num: "21", topic: "c", lecture: "C21", day: 3,
    q: "Pentose phosphate pathway of glucose degradation.",
    draw: "Two phases: oxidative (irreversible) glucose-6-P → (G6PD, NADP⁺) 6-phosphogluconolactone → (lactonase) 6-phosphogluconate → (6-PG DH, NADP⁺, −CO₂) ribulose-5-P. Non-oxidative (reversible): ribulose-5-P ⇄ ribose-5-P (isomerase) and xylulose-5-P (epimerase); transketolase (TPP, 2C) and transaldolase (3C) shuffle carbons back to fructose-6-P and GAP. Arrows out: NADPH → fatty acids, cholesterol, glutathione; ribose-5-P → nucleotides.",
    hook: "The PPP is glucose's side job. Instead of making ATP, it makes NADPH (the 'building and protecting' battery) and ribose-5-phosphate (the sugar of DNA and RNA). The oxidative part makes 2 NADPH and cuts off one CO₂. The non-oxidative part is a carbon-swap shop (transketolase and transaldolase) that turns leftover pentoses back into glycolysis intermediates, so nothing is wasted.",
    links: "Pathway CP4 with formulas; G6PD deficiency also in PE9b; glutathione and ROS in BE16; fatty acid synthesis (lipids).",
    setting: "Cytosol. Most active in liver, adipose tissue, lactating mammary gland, adrenal cortex, gonads (synthesis) and erythrocytes (glutathione).",
    cast: [["Glucose-6-phosphate dehydrogenase (G6PD)", "Rate-limiting; NADP⁺ → NADPH; inhibited by NADPH; induced by insulin"], ["6-Phosphogluconolactonase", "Hydrolyses the lactone"], ["6-Phosphogluconate dehydrogenase", "NADP⁺ → NADPH + CO₂ → ribulose-5-P"], ["Ribose-5-P isomerase", "Ribulose-5-P → ribose-5-P"], ["Ribulose-5-P epimerase", "→ xylulose-5-P"], ["Transketolase", "TPP (B1); moves 2-carbon units"], ["Transaldolase", "Moves 3-carbon units"], ["Glutathione reductase", "FAD, uses NADPH to regenerate GSH"]],
    twists: ["G6PD is the control point: NADPH inhibits it, NADP⁺ activates it; insulin induces it.", "Which branch runs depends on need: ribose only → non-oxidative in reverse; NADPH only → full cycling back to G6P."],
    disease: ["**G6PD deficiency** (X-linked, common in malaria regions): little NADPH in RBCs → low GSH → oxidant drugs (primaquine, sulfonamides), fava beans or infection cause **haemolysis** with Heinz bodies.", "**Wernicke–Korsakoff**: erythrocyte transketolase activity is the test for thiamine deficiency.", "**Chronic granulomatous disease**: NADPH oxidase defect; neutrophils can't make the respiratory burst."],
    connect: ["NADPH → fatty acid and cholesterol synthesis, P450 (BE15), NO synthase, respiratory burst.", "Ribose-5-P → PRPP → purine and pyrimidine synthesis (N-compounds)."],
    angle: [],
    rapid: [["**G6PD**", "NADP⁺", "− NADPH; induced by insulin (rate-limiting)", "G6PD deficiency haemolysis", "The NADPH tap"], ["**6-PG dehydrogenase**", "NADP⁺", "–", "–", "Second NADPH, CO₂ out"], ["**Ribose-5-P isomerase**", "–", "Reversible", "–", "Make the DNA sugar"], ["**Transketolase**", "TPP (B1)", "Reversible", "Test for B1 deficiency", "Swap 2 carbons"], ["**Transaldolase**", "–", "Reversible", "–", "Swap 3 carbons"], ["**Glutathione reductase**", "FAD, NADPH", "–", "B2 deficiency", "Recharge the bodyguard"]],
    sections: [
      S("Role and location",
        P("The pentose phosphate pathway (hexose monophosphate shunt) is an alternative cytosolic route of glucose-6-phosphate oxidation that makes NADPH and ribose-5-phosphate, not ATP.", "pentose phosphate|ppp|hexose monophosphate; nadph; ribose 5 phosphate|ribose", "C21"),
        P("It is active in liver, adipose tissue, lactating mammary gland, adrenal cortex, gonads (reductive synthesis) and erythrocytes (glutathione).", "liver|adipose|adrenal|mammary; erythrocyte|rbc", "C21")
      ),
      S("Oxidative phase",
        P("Glucose-6-P dehydrogenase (rate-limiting): G6P + NADP⁺ → 6-phosphogluconolactone + NADPH.", "glucose 6 phosphate dehydrogenase|g6pd; nadph", "C21"),
        P("Lactonase gives 6-phosphogluconate; 6-phosphogluconate dehydrogenase: + NADP⁺ → ribulose-5-P + CO₂ + NADPH.", "lactonase|gluconolactone; phosphogluconate dehydrogenase; ribulose 5|co2", "C21"),
        P("The oxidative phase is irreversible and yields 2 NADPH per G6P.", "irreversible; 2 nadph", "C21")
      ),
      S("Non-oxidative phase",
        P("Ribulose-5-P is isomerised to ribose-5-P (isomerase) or epimerised to xylulose-5-P (epimerase).", "isomerase; epimerase|xylulose", "C21"),
        P("Transketolase (TPP) transfers 2-carbon units and transaldolase 3-carbon units, converting pentoses to fructose-6-P and glyceraldehyde-3-P (reversible).", "transketolase; transaldolase; tpp|thiamine; fructose 6|glyceraldehyde", "C21"),
        P("The direction depends on demand for NADPH vs ribose-5-P.", "need|demand|depend", "C21")
      ),
      S("Regulation and significance",
        P("G6PD is inhibited by NADPH and activated by NADP⁺; it is induced by insulin (fed state).", "nadph inhibit|feedback; insulin", "C21"),
        P("NADPH is used for fatty acid, cholesterol and steroid synthesis, cytochrome P450, and to keep glutathione reduced (glutathione reductase) against ROS.", "fatty acid|cholesterol|steroid; glutathione", "C21"),
        P("G6PD deficiency: low NADPH and GSH in erythrocytes → haemolysis after oxidant drugs (primaquine, sulfonamides), fava beans, infections; Heinz bodies.", "g6pd deficiency; haemoly|hemoly; primaquine|fava|oxidant", "C21")
      )
    ]
  }, CH([
    ["Role and location", [
      "the pentose phosphate pathway is a side route of glucose-6-phosphate in the cytosol",
      "it makes NADPH and ribose-5-phosphate instead of ATP",
      "it is busiest in liver, fat, mammary gland, adrenal cortex, gonads and red blood cells"
    ]],
    ["Oxidative phase", [
      "G6PD, the rate-limiting enzyme, oxidises glucose-6-phosphate with NADP+, making NADPH and 6-phosphogluconolactone",
      "lactonase opens it to 6-phosphogluconate",
      "6-phosphogluconate dehydrogenase makes the second NADPH, releases CO2 and gives ribulose-5-phosphate",
      "this phase is irreversible: 2 NADPH per glucose-6-phosphate"
    ]],
    ["Non-oxidative phase", [
      "ribulose-5-phosphate becomes ribose-5-phosphate (isomerase) or xylulose-5-phosphate (epimerase)",
      "transketolase with TPP moves 2-carbon units, transaldolase moves 3-carbon units",
      "extra pentoses turn back into fructose-6-phosphate and glyceraldehyde-3-phosphate",
      "these steps are reversible and follow the cell's need for NADPH or ribose"
    ]],
    ["Regulation and significance", [
      "NADPH inhibits G6PD, NADP+ activates it, and insulin induces it",
      "NADPH feeds fatty acid, cholesterol and steroid synthesis and P450",
      "NADPH keeps glutathione reduced through glutathione reductase, protecting against ROS",
      "G6PD deficiency: red cells can't protect themselves, so oxidant drugs, fava beans or infection cause haemolysis with Heinz bodies"
    ]]
  ])));

  /* ============================================================ C22 */
  essays.push(X({
    id: 506, num: "22", topic: "c", lecture: "C22", day: 3,
    q: "Exchange of fructose and galactose. Disorders.",
    draw: "Two side roads into glycolysis. Fructose (liver): fructokinase → fructose-1-P → aldolase B → DHAP + glyceraldehyde → (triose kinase) GAP. Muscle/fat: hexokinase → fructose-6-P. Galactose: galactokinase → galactose-1-P → GALT (+ UDP-glucose) → glucose-1-P + UDP-galactose; UDP-gal 4-epimerase recycles UDP-glucose; glucose-1-P → glucose-6-P. Red X at each enzyme with the disease name.",
    hook: "Fructose and galactose are guests who must change clothes to join the glycolysis party. Fructose in the liver takes a shortcut that skips PFK-1, the bouncer, so it floods in unregulated (why too much fructose makes fat). Galactose swaps its 'galactose' jacket for a 'glucose' jacket using UDP-glucose (GALT). If a changing room is broken, the guest piles up at the door: harmless for some (fructosuria), dangerous for others (galactosaemia, fructose intolerance).",
    links: "Pathway CP8 with formulas; glycolysis C20; enzymopathies PE9b (accumulation); lactose from C19.",
    setting: "Mainly liver (fructose, galactose), also kidney and small intestine; lactating mammary gland makes lactose from UDP-galactose + glucose.",
    cast: [["Fructokinase", "Fructose → fructose-1-P (ATP), liver"], ["Aldolase B", "Fructose-1-P → DHAP + glyceraldehyde (also F1,6BP)"], ["Triose kinase", "Glyceraldehyde → GAP"], ["Hexokinase", "Fructose → fructose-6-P (muscle, adipose)"], ["Aldose reductase / sorbitol DH", "Polyol pathway: glucose → sorbitol → fructose (seminal vesicles; lens and nerves in diabetes)"], ["Galactokinase", "Galactose → galactose-1-P (ATP)"], ["Galactose-1-P uridylyltransferase (GALT)", "Gal-1-P + UDP-Glc → Glc-1-P + UDP-Gal"], ["UDP-galactose 4-epimerase", "UDP-Gal ⇄ UDP-Glc (NAD⁺)"], ["Lactose synthase", "UDP-Gal + glucose → lactose (mammary)"]],
    twists: ["Fructose metabolism in liver bypasses PFK-1, so it is fast and unregulated → more acetyl-CoA, fatty acids, TAG (fatty liver, high TAG with high fructose intake).", "Galactose doesn't need diet: UDP-galactose can be made from UDP-glucose by the epimerase (for glycoproteins, glycolipids, lactose)."],
    disease: ["**Essential fructosuria** (fructokinase): harmless, fructose in urine.", "**Hereditary fructose intolerance** (aldolase B): fructose-1-P accumulates, traps phosphate → ATP falls, glycogenolysis and gluconeogenesis blocked → hypoglycaemia, vomiting, liver damage after fruit/sucrose; treat by removing fructose, sucrose, sorbitol.", "**Classic galactosaemia** (GALT): galactose-1-P and galactitol accumulate → in newborns on milk: vomiting, jaundice, liver failure, cataracts, mental retardation, E. coli sepsis; remove lactose/galactose.", "**Galactokinase deficiency**: galactitol → cataracts only.", "**Diabetic cataract and neuropathy**: aldose reductase turns excess glucose into sorbitol, which draws water."],
    connect: ["DHAP → glycerol-3-P → TAG (lipids); fructose loading → fatty liver and hyperlipidaemia (C46, lipid diseases).", "UDP-galactose → glycoproteins, glycolipids, proteoglycans."],
    angle: [],
    rapid: [["**Fructokinase**", "ATP", "Not regulated", "Essential fructosuria (benign)", "The harmless one"], ["**Aldolase B**", "–", "Liver", "Hereditary fructose intolerance", "Fruit makes the baby sick"], ["**Galactokinase**", "ATP", "–", "Cataracts only", "Cloudy lens"], ["**GALT**", "UDP-glucose", "–", "Classic galactosaemia", "Milk is poison"], ["**UDP-Gal 4-epimerase**", "NAD⁺", "Reversible", "Epimerase deficiency (rare)", "Swap the jacket"], ["**Aldose reductase**", "NADPH", "Active with high glucose", "Diabetic cataract, neuropathy", "Sorbitol swelling"]],
    sections: [
      S("Fructose metabolism",
        P("Fructose (from sucrose, fruit, honey) is metabolised mainly in liver: fructokinase phosphorylates it to fructose-1-phosphate (ATP).", "fructokinase; fructose 1 phosphate", "C22"),
        P("Aldolase B splits fructose-1-P into DHAP and glyceraldehyde; triose kinase phosphorylates glyceraldehyde to GAP; both enter glycolysis.", "aldolase b; dhap|dihydroxyacetone; glyceraldehyde; triose kinase", "C22"),
        P("In muscle and adipose, hexokinase converts fructose to fructose-6-P.", "hexokinase; fructose 6", "C22"),
        P("Hepatic fructose bypasses PFK-1, so it is metabolised fast and unregulated, favouring fatty acid and TAG synthesis.", "bypass|skip; pfk; fatty|triacylglycerol|tag", "C22"),
        B("Polyol pathway: aldose reductase (NADPH) glucose → sorbitol, sorbitol dehydrogenase → fructose (seminal fluid); in diabetes sorbitol accumulates in lens and nerves.", "sorbitol; aldose reductase", "C22")
      ),
      S("Disorders of fructose metabolism",
        P("Essential fructosuria: fructokinase deficiency, benign, fructose in urine.", "essential fructosuria|fructosuria; fructokinase", "C22"),
        P("Hereditary fructose intolerance: aldolase B deficiency → fructose-1-P accumulates and traps phosphate → ATP depletion, inhibition of glycogenolysis and gluconeogenesis → hypoglycaemia, vomiting, liver damage; treatment: no fructose, sucrose, sorbitol.", "hereditary fructose intolerance; aldolase b; hypoglyc", "C22")
      ),
      S("Galactose metabolism",
        P("Galactose (from lactose) is phosphorylated by galactokinase to galactose-1-phosphate (ATP).", "galactokinase; galactose 1 phosphate", "C22"),
        P("Galactose-1-P uridylyltransferase (GALT): galactose-1-P + UDP-glucose → glucose-1-P + UDP-galactose.", "uridylyltransferase|galt; udp glucose|udp galactose", "C22"),
        P("UDP-galactose 4-epimerase regenerates UDP-glucose; glucose-1-P → glucose-6-P (phosphoglucomutase) → glycolysis or glycogen.", "epimerase; phosphoglucomutase|glucose 1 phosphate", "C22"),
        B("UDP-galactose is used to make lactose (lactose synthase in mammary gland), glycoproteins and glycolipids.", "lactose synthase|glycoprotein|glycolipid", "C22")
      ),
      S("Disorders of galactose metabolism",
        P("Classic galactosaemia (GALT deficiency): galactose-1-P and galactitol accumulate → vomiting, jaundice, liver failure, cataracts, intellectual disability, E. coli sepsis in newborns fed milk; treatment: remove galactose and lactose.", "galactosaemia|galactosemia; galt|uridylyltransferase; cataract", "C22"),
        P("Galactokinase deficiency: galactitol formed by aldose reductase → cataracts.", "galactokinase deficiency; galactitol|cataract", "C22")
      )
    ]
  }, CH([
    ["Fructose metabolism", [
      "fructose comes from sucrose, fruit and honey and is handled mostly by the liver",
      "fructokinase uses ATP to make fructose-1-phosphate",
      "aldolase B splits it into DHAP and glyceraldehyde",
      "triose kinase turns glyceraldehyde into glyceraldehyde-3-phosphate, so both enter glycolysis",
      "in muscle and fat hexokinase makes fructose-6-phosphate instead",
      "liver fructose skips PFK-1, so it is unregulated and pushes fat synthesis",
      "the polyol pathway turns glucose to sorbitol (aldose reductase) then to fructose"
    ]],
    ["Disorders of fructose metabolism", [
      "essential fructosuria: fructokinase missing, harmless",
      "hereditary fructose intolerance: aldolase B missing, fructose-1-phosphate traps phosphate",
      "ATP falls, glycogen breakdown and gluconeogenesis stop: hypoglycaemia, vomiting, liver damage",
      "treatment: no fructose, sucrose or sorbitol"
    ]],
    ["Galactose metabolism", [
      "galactose comes from lactose",
      "galactokinase uses ATP to make galactose-1-phosphate",
      "GALT swaps it with UDP-glucose, giving glucose-1-phosphate and UDP-galactose",
      "UDP-galactose 4-epimerase turns UDP-galactose back into UDP-glucose",
      "glucose-1-phosphate becomes glucose-6-phosphate for glycolysis or glycogen",
      "UDP-galactose also makes lactose, glycoproteins and glycolipids"
    ]],
    ["Disorders of galactose metabolism", [
      "classic galactosaemia: GALT missing, galactose-1-phosphate and galactitol pile up",
      "newborns on milk get vomiting, jaundice, liver failure, cataracts, brain damage and E. coli sepsis",
      "treatment: remove lactose and galactose",
      "galactokinase deficiency gives galactitol and cataracts only"
    ]]
  ])));

  /* ============================================================ C23 */
  essays.push(X({
    id: 507, num: "23", topic: "c", lecture: "C23", day: 4,
    q: "Gluconeogenesis. Mechanisms of regulation.",
    draw: "Glycolysis ladder drawn in grey; the 3 irreversible steps get detours in red: (1) pyruvate → (pyruvate carboxylase, biotin, ATP, in mitochondria) oxaloacetate → (malate shuttle out) → (PEPCK, GTP) PEP; (2) fructose-1,6-BP → (fructose-1,6-bisphosphatase) F6P; (3) G6P → (glucose-6-phosphatase, ER of liver/kidney) glucose. Inputs: lactate (Cori cycle), alanine (glucose–alanine cycle), glycerol (→ DHAP), glucogenic amino acids (via TCA intermediates).",
    hook: "Gluconeogenesis is driving glycolysis backwards up a mountain road. Most of the road is two-way (reversible steps), but there are three one-way bridges (hexokinase, PFK-1, pyruvate kinase). To get back up, the liver builds three detours: pyruvate carboxylase + PEPCK around pyruvate kinase, fructose-1,6-bisphosphatase around PFK-1, and glucose-6-phosphatase around hexokinase. The trip costs 6 ATP per glucose, and the liver only takes it when the brain needs sugar and you haven't eaten.",
    links: "Pathway CP5 with formulas; glycolysis C20; Cori and alanine cycles; blood glucose C25; amino acid carbon skeletons (N-compounds).",
    setting: "Liver (90%) and kidney cortex (10%, more in prolonged starvation). Starts in mitochondria (pyruvate carboxylase), continues in cytosol, ends in ER (glucose-6-phosphatase).",
    cast: [["Pyruvate carboxylase", "Mitochondria; biotin, ATP, CO₂; activated by acetyl-CoA"], ["PEP carboxykinase (PEPCK)", "OAA → PEP, GTP, CO₂; induced by glucagon, cortisol; repressed by insulin"], ["Malate dehydrogenase / malate shuttle", "Carries OAA out of mitochondria as malate"], ["Fructose-1,6-bisphosphatase", "F1,6BP → F6P; − AMP, F2,6BP; + citrate"], ["Glucose-6-phosphatase", "ER of liver/kidney; G6P → glucose (not in muscle)"], ["Lactate (Cori cycle)", "Muscle/RBC lactate → liver glucose"], ["Alanine (glucose–alanine cycle)", "Muscle → liver; carries N and C"], ["Glycerol", "From lipolysis → glycerol kinase → DHAP"]],
    twists: ["Reciprocal regulation with glycolysis: F2,6BP activates PFK-1 and inhibits F1,6-bisphosphatase; glucagon lowers F2,6BP → gluconeogenesis on.", "Acetyl-CoA (from fatty acid oxidation in fasting) activates pyruvate carboxylase and inhibits PDH, steering pyruvate to glucose.", "Hormones: glucagon and cortisol induce PEPCK, F1,6-BPase and G6Pase; insulin represses them.", "Even-chain fatty acids cannot make net glucose (acetyl-CoA can't go back to pyruvate); odd-chain fatty acids (propionyl-CoA → succinyl-CoA) and glycerol can."],
    disease: ["**Alcohol** inhibits gluconeogenesis (high NADH pushes pyruvate → lactate, OAA → malate) → **hypoglycaemia** after binge drinking without food.", "**Von Gierke disease** (glucose-6-phosphatase): severe fasting hypoglycaemia, lactic acidosis, hepatomegaly.", "**Pyruvate carboxylase deficiency**: lactic acidosis, neurologic damage.", "**Type 2 diabetes**: unrestrained hepatic gluconeogenesis; metformin lowers it."],
    connect: ["Cori cycle links muscle/RBC glycolysis and liver gluconeogenesis.", "Glucogenic amino acids from muscle protein in starvation (N-compounds).", "Biotin (PE10) and the TCA cycle (C18) provide oxaloacetate."],
    angle: [],
    rapid: [["**Pyruvate carboxylase**", "Biotin, ATP, CO₂", "+ acetyl-CoA", "PC deficiency, lactic acidosis", "Detour 1a (mitochondria)"], ["**PEPCK**", "GTP", "Induced by glucagon/cortisol; repressed by insulin", "–", "Detour 1b"], ["**Fructose-1,6-bisphosphatase**", "Mg²⁺", "− AMP, F2,6BP", "FBPase deficiency (hypoglycaemia)", "Detour 2"], ["**Glucose-6-phosphatase**", "–", "Induced by glucagon", "Von Gierke (GSD I)", "Detour 3, liver only"], ["**Glycerol kinase**", "ATP", "Liver", "–", "Fat's backbone becomes sugar"], ["**ALT**", "PLP", "Glucose–alanine cycle", "–", "Muscle sends alanine"]],
    sections: [
      S("Definition, place and substrates",
        P("Gluconeogenesis is synthesis of glucose from non-carbohydrate precursors: lactate, pyruvate, glycerol, glucogenic amino acids (alanine, glutamine), propionate.", "gluconeogenesis; lactate; glycerol; amino acid|alanine", "C23"),
        P("It occurs in liver (main) and kidney cortex, during fasting, starvation, intense exercise and low-carbohydrate diets, to supply brain and erythrocytes.", "liver; kidney; fasting|starvation", "C23"),
        P("Even-chain fatty acids cannot give net glucose because PDH is irreversible.", "fatty acid; cannot|not; pdh|irreversible", "C23")
      ),
      S("The bypass reactions",
        P("Bypass 1: pyruvate carboxylase (mitochondria, biotin, ATP) converts pyruvate to oxaloacetate; OAA leaves as malate; PEP carboxykinase (GTP) converts OAA to phosphoenolpyruvate.", "pyruvate carboxylase; biotin; pepck|phosphoenolpyruvate carboxykinase; malate", "C23"),
        P("Bypass 2: fructose-1,6-bisphosphatase converts fructose-1,6-bisphosphate to fructose-6-phosphate.", "fructose 1 6 bisphosphatase|fbpase|bisphosphatase", "C23"),
        P("Bypass 3: glucose-6-phosphatase (ER, liver and kidney only) releases free glucose; muscle lacks it.", "glucose 6 phosphatase; er|endoplasmic; muscle", "C23"),
        P("The other 7 steps are the reversible reactions of glycolysis; cost: 4 ATP + 2 GTP (6 high-energy bonds) + 2 NADH per glucose.", "reversible; 6|4 atp|2 gtp", "C23")
      ),
      S("Substrate cycles",
        P("Cori cycle: lactate from muscle and RBCs → liver (LDH → pyruvate) → glucose → back to muscle.", "cori; lactate", "C23"),
        P("Glucose–alanine cycle: muscle pyruvate + amino group → alanine → liver (ALT) → pyruvate → glucose; also transports nitrogen to the urea cycle.", "alanine; glucose alanine; alt|transamin", "C23"),
        P("Glycerol from lipolysis → glycerol kinase (liver) → glycerol-3-P → DHAP.", "glycerol kinase; dhap|glycerol 3 phosphate", "C23")
      ),
      S("Regulation",
        P("Reciprocal with glycolysis: fructose-2,6-bisphosphate activates PFK-1 and inhibits fructose-1,6-bisphosphatase; glucagon (cAMP) lowers F2,6BP.", "fructose 2 6|f2 6bp; reciprocal|glucagon", "C23"),
        P("Acetyl-CoA activates pyruvate carboxylase and inhibits PDH; AMP inhibits F1,6-bisphosphatase.", "acetyl coa; activat; amp", "C23"),
        P("Glucagon and cortisol induce PEPCK, F1,6-BPase and glucose-6-phosphatase; insulin represses them; pyruvate kinase is inactivated by glucagon (phosphorylation).", "glucagon; cortisol|glucocorticoid; insulin; induc|repress", "C23"),
        B("Alcohol raises NADH and inhibits gluconeogenesis → hypoglycaemia in fasting drinkers.", "alcohol|ethanol; hypoglyc", "C23")
      )
    ]
  }, CH([
    ["Definition, place and substrates", [
      "gluconeogenesis makes glucose from non-carbohydrates: lactate, glycerol, glucogenic amino acids, propionate",
      "it happens in liver and kidney cortex during fasting and starvation",
      "it keeps brain and red cells supplied",
      "even-chain fatty acids can't make net glucose because PDH is irreversible"
    ]],
    ["The bypass reactions", [
      "bypass 1: pyruvate carboxylase in mitochondria, with biotin and ATP, makes oxaloacetate",
      "oxaloacetate leaves the mitochondrion as malate",
      "PEP carboxykinase uses GTP to make phosphoenolpyruvate",
      "bypass 2: fructose-1,6-bisphosphatase makes fructose-6-phosphate",
      "bypass 3: glucose-6-phosphatase in liver and kidney ER releases free glucose; muscle doesn't have it",
      "the other steps are glycolysis run backwards; cost 4 ATP plus 2 GTP per glucose"
    ]],
    ["Substrate cycles", [
      "Cori cycle: lactate from muscle and red cells goes to liver and comes back as glucose",
      "glucose-alanine cycle: muscle sends alanine, the liver transaminates it to pyruvate and makes glucose, the nitrogen goes to urea",
      "glycerol from fat becomes glycerol-3-phosphate and DHAP in the liver"
    ]],
    ["Regulation", [
      "fructose-2,6-bisphosphate activates glycolysis and blocks fructose-1,6-bisphosphatase",
      "glucagon lowers fructose-2,6-bisphosphate, switching the liver to gluconeogenesis",
      "acetyl-CoA activates pyruvate carboxylase and blocks PDH",
      "glucagon and cortisol induce the bypass enzymes, insulin represses them",
      "alcohol raises NADH and blocks gluconeogenesis, causing hypoglycaemia"
    ]]
  ])));

  /* ============================================================ C24 */
  essays.push(X({
    id: 508, num: "24", topic: "c", lecture: "C24", day: 4,
    q: "Metabolism of glycogen. Regulation of glycogen metabolism. Glycogen storage diseases (glycogenosis).",
    draw: "A branched tree (α-1,4 chains, α-1,6 branches every 8–10 residues) on a glycogenin core. Left (synthesis, CP6): glucose → G6P → G1P → (UDP-glucose pyrophosphorylase, UTP) UDP-glucose → glycogen synthase (α-1,4) + branching enzyme (α-1,6). Right (breakdown, CP7): glycogen phosphorylase (Pi, PLP) → G1P; debranching enzyme (transferase + α-1,6-glucosidase) → free glucose. Bottom: hormone cascade glucagon/adrenaline → cAMP → PKA → phosphorylase kinase → phosphorylase a ON, synthase OFF.",
    hook: "Glycogen is the body's sugar wallet with many zippers (branches). Branches mean many ends to grab, so money comes out fast. Glycogen synthase puts coins in only when insulin says 'save'; glycogen phosphorylase takes them out when glucagon (liver) or adrenaline (muscle) says 'spend'. One switch, a phosphate tag, turns one on and the other off at the same time. Liver spends its wallet for the whole body; muscle keeps its own.",
    links: "Pathways CP6 (glycogenesis) and CP7 (glycogenolysis); covalent modification PE8; blood glucose C25; B6 (PLP) PE10.",
    setting: "Cytosol, glycogen granules. Liver (~100 g, keeps blood glucose) and muscle (~400 g, for its own contraction). Lysosomes also break a little glycogen (acid maltase).",
    cast: [["Glycogenin", "Primer protein, self-glucosylates on Tyr"], ["UDP-glucose pyrophosphorylase", "G1P + UTP → UDP-glucose + PPi"], ["Glycogen synthase", "Adds α-1,4; rate-limiting; active dephosphorylated (insulin)"], ["Branching enzyme", "Moves 6–7 residues to form α-1,6"], ["Glycogen phosphorylase", "Phosphorolysis → G1P; PLP; rate-limiting; active phosphorylated (a)"], ["Debranching enzyme", "4-α-glucanotransferase + α-1,6-glucosidase → free glucose"], ["Phosphoglucomutase", "G1P ⇄ G6P"], ["Phosphorylase kinase", "Activated by PKA and Ca²⁺"], ["Protein phosphatase-1", "Activated by insulin; reverses the switch"]],
    twists: ["Glucagon (liver) and adrenaline (liver, muscle) → cAMP → PKA → phosphorylase kinase → phosphorylase a (active) and synthase b (inactive).", "Insulin → protein phosphatase-1 → dephosphorylates: synthase on, phosphorylase off.", "Allosteric: muscle phosphorylase activated by AMP and Ca²⁺ (contraction); liver phosphorylase inhibited by glucose; synthase activated by glucose-6-P."],
    disease: ["**Type 0**: glycogen synthase (liver) → fasting hypoglycaemia.", "**Type I von Gierke**: glucose-6-phosphatase → severe hypoglycaemia, lactic acidosis, hyperuricaemia, hyperlipidaemia, big liver and kidneys.", "**Type II Pompe**: lysosomal α-1,4-glucosidase (acid maltase) → cardiomegaly, heart failure in infants.", "**Type III Cori**: debranching enzyme → short-branched glycogen, milder hypoglycaemia.", "**Type IV Andersen**: branching enzyme → long unbranched chains, cirrhosis, early death.", "**Type V McArdle**: muscle phosphorylase → cramps with exercise, myoglobinuria, no lactate rise.", "**Type VI Hers**: liver phosphorylase → mild hypoglycaemia. **Type VII Tarui**: muscle PFK-1 → like McArdle."],
    connect: ["G6P from glycogen enters glycolysis (muscle) or becomes free glucose (liver).", "UDP-glucose also makes UDP-glucuronic acid for bilirubin conjugation (N-compounds).", "cAMP/PKA cascade = signal amplification (functional biochemistry)."],
    angle: [],
    rapid: [["**Glycogen synthase**", "UDP-glucose", "Active dephospho (insulin); + G6P", "GSD 0", "Saver"], ["**Branching enzyme**", "–", "–", "Andersen (IV)", "Make more zippers"], ["**Glycogen phosphorylase**", "PLP, Pi", "Active phospho (a); + AMP, Ca²⁺ (muscle); − glucose (liver)", "McArdle (V muscle), Hers (VI liver)", "Spender"], ["**Debranching enzyme**", "–", "–", "Cori (III)", "Unzip the branch"], ["**Glucose-6-phosphatase**", "–", "Liver/kidney only", "Von Gierke (I)", "Release to blood"], ["**Acid α-glucosidase**", "Lysosomal", "–", "Pompe (II)", "Lysosome glycogen jam"], ["**Phosphorylase kinase**", "Ca²⁺, ATP", "+ PKA, Ca²⁺", "GSD IX", "The amplifier"], ["**Protein phosphatase-1**", "–", "+ insulin", "–", "Reset button"]],
    sections: [
      S("Structure and role",
        P("Glycogen is a branched glucose polymer: α-1,4 chains with α-1,6 branches every 8–10 residues, built on glycogenin; branching gives many non-reducing ends for fast synthesis and breakdown.", "glycogen; alpha 1 4|α 1 4|1 4; alpha 1 6|α 1 6|1 6|branch", "C24"),
        P("Liver glycogen maintains blood glucose between meals; muscle glycogen supplies glucose-6-P for its own contraction (no glucose-6-phosphatase).", "liver; muscle; blood glucose", "C24")
      ),
      S("Glycogenesis",
        P("Glucose → glucose-6-P (hexokinase/glucokinase) → glucose-1-P (phosphoglucomutase).", "phosphoglucomutase; glucose 1 phosphate", "C24"),
        P("UDP-glucose pyrophosphorylase: glucose-1-P + UTP → UDP-glucose + PPi (PPi hydrolysis drives it).", "udp glucose; pyrophosphorylase; utp", "C24"),
        P("Glycogen synthase (rate-limiting) adds glucose from UDP-glucose by α-1,4 bonds to a primer (glycogenin).", "glycogen synthase; glycogenin|primer", "C24"),
        P("Branching enzyme (amylo-α-1,4→1,6-transglucosylase) transfers 6–7 residues to make α-1,6 branches.", "branching enzyme|transglucosylase", "C24")
      ),
      S("Glycogenolysis",
        P("Glycogen phosphorylase (PLP) cleaves α-1,4 bonds by phosphorolysis → glucose-1-P, stopping 4 residues from a branch.", "phosphorylase; plp|pyridoxal; phosphorolysis|glucose 1 phosphate", "C24"),
        P("Debranching enzyme: transferase moves 3 residues, α-1,6-glucosidase releases the branch glucose as free glucose.", "debranching; glucosidase|transferase; free glucose", "C24"),
        P("Phosphoglucomutase → glucose-6-P: in liver glucose-6-phosphatase gives blood glucose; in muscle it enters glycolysis.", "glucose 6 phosphatase; glycolysis", "C24"),
        B("A small part is degraded in lysosomes by acid α-1,4-glucosidase.", "lysosom|acid maltase|acid α", "C24")
      ),
      S("Regulation",
        P("Reciprocal covalent regulation: phosphorylation activates phosphorylase and inactivates glycogen synthase.", "phosphorylat; reciprocal|synthase|phosphorylase", "C24"),
        P("Glucagon (liver) and adrenaline (liver, muscle) → adenylate cyclase → cAMP → PKA → phosphorylase kinase → phosphorylase a; PKA also phosphorylates (inactivates) synthase.", "glucagon; adrenaline|epinephrine; camp; pka|protein kinase a; phosphorylase kinase", "C24"),
        P("Insulin activates protein phosphatase-1 → synthase active, phosphorylase inactive.", "insulin; phosphatase", "C24"),
        P("Allosteric: muscle phosphorylase + AMP, Ca²⁺; liver phosphorylase − glucose; synthase + glucose-6-P.", "amp|ca; glucose 6 phosphate|g6p", "C24")
      ),
      S("Glycogen storage diseases",
        P("Type I von Gierke (glucose-6-phosphatase): fasting hypoglycaemia, lactic acidosis, hepatomegaly, hyperlipidaemia, hyperuricaemia.", "von gierke|type i; glucose 6 phosphatase", "C24"),
        P("Type II Pompe (lysosomal acid α-glucosidase): cardiomegaly, heart failure; type III Cori (debranching); type IV Andersen (branching enzyme, cirrhosis).", "pompe; cori; andersen", "C24"),
        P("Type V McArdle (muscle phosphorylase): exercise intolerance, cramps, myoglobinuria; type VI Hers (liver phosphorylase); type VII Tarui (muscle PFK-1).", "mcardle; hers|tarui", "C24")
      )
    ]
  }, CH([
    ["Structure and role", [
      "glycogen is a branched glucose polymer: α-1,4 chains with α-1,6 branches every 8-10 residues on glycogenin",
      "branches give many ends for fast storage and release",
      "liver glycogen keeps blood glucose up between meals",
      "muscle glycogen is only for the muscle itself because muscle lacks glucose-6-phosphatase"
    ]],
    ["Glycogenesis", [
      "glucose becomes glucose-6-phosphate and then glucose-1-phosphate (phosphoglucomutase)",
      "UDP-glucose pyrophosphorylase uses UTP to make UDP-glucose, the activated glucose",
      "glycogen synthase, the rate-limiting enzyme, adds glucose by α-1,4 bonds",
      "branching enzyme moves 6-7 residues to make α-1,6 branches"
    ]],
    ["Glycogenolysis", [
      "glycogen phosphorylase with PLP cuts α-1,4 bonds with phosphate, giving glucose-1-phosphate",
      "it stops 4 residues before a branch",
      "debranching enzyme moves 3 residues and frees the branch glucose with its α-1,6-glucosidase",
      "glucose-1-phosphate becomes glucose-6-phosphate",
      "liver makes free glucose with glucose-6-phosphatase; muscle sends it to glycolysis"
    ]],
    ["Regulation", [
      "one phosphate switch: phosphorylation turns phosphorylase on and synthase off",
      "glucagon in liver and adrenaline in liver and muscle raise cAMP, activating PKA",
      "PKA activates phosphorylase kinase, which makes active phosphorylase a",
      "insulin activates protein phosphatase-1, turning synthase on and phosphorylase off",
      "allosteric: AMP and Ca2+ activate muscle phosphorylase, glucose inhibits liver phosphorylase, glucose-6-phosphate activates synthase"
    ]],
    ["Glycogen storage diseases", [
      "type I von Gierke: glucose-6-phosphatase, severe fasting hypoglycaemia, lactic acidosis, big liver",
      "type II Pompe: lysosomal acid α-glucosidase, heart failure in infants",
      "type III Cori: debranching enzyme; type IV Andersen: branching enzyme, cirrhosis",
      "type V McArdle: muscle phosphorylase, cramps and myoglobinuria on exercise",
      "type VI Hers: liver phosphorylase; type VII Tarui: muscle PFK-1"
    ]]
  ])));

  /* ============================================================ C25 */
  essays.push(X({
    id: 509, num: "25", topic: "c", lecture: "C25", day: 5,
    q: "Control mechanisms on carbohydrate metabolism and regulation of blood glucose levels during the periods of feeding: after feeding, fasting, starvation and during muscle exercises.",
    draw: "Timeline 0 h → 3 weeks with blood glucose line (~3.6–5.8 mmol/L, ~8 after a meal) and 3 coloured bands showing where glucose comes from: diet (0–4 h), liver glycogen (4–24 h, empty by ~24–36 h), gluconeogenesis (rising from ~4 h, main by day 2), ketone bodies replacing glucose for the brain (from day 3; KB 1–3 mmol/L → 6–10 mmol/L by days 10–14). Hormones above: insulin high after meal; glucagon, cortisol, adrenaline high in fasting.",
    hook: "Blood glucose is a bank account the brain draws from all day. After a meal, insulin deposits the extra into glycogen and fat. Between meals, glucagon makes the liver withdraw from its glycogen savings. After a day the savings are gone, so the liver starts 'printing' new glucose (gluconeogenesis) from muscle protein, lactate and glycerol. In long starvation the brain switches currency to ketone bodies so muscle protein is spared.",
    links: "Glycogen C24, gluconeogenesis C23, diabetes C46; ketone bodies and adipose tissue (lipids); hormones (functional section).",
    setting: "Liver is the glucose buffer; pancreas islets are the sensor; muscle and adipose store; brain and RBCs are obligate glucose users (brain ~120 g/day).",
    cast: [["Insulin (β-cells)", "Lowers glucose: GLUT4 uptake, glycogen synthesis, glycolysis, lipogenesis; inhibits gluconeogenesis, glycogenolysis, lipolysis"], ["Glucagon (α-cells)", "Raises glucose: liver glycogenolysis + gluconeogenesis via cAMP"], ["Adrenaline", "Stress/exercise: glycogenolysis (liver, muscle), lipolysis"], ["Cortisol", "Long-term: induces gluconeogenic enzymes, protein breakdown"], ["Growth hormone, thyroid hormones", "Contra-insular"], ["Glucokinase", "Liver/β-cell glucose sensor (high Km)"], ["Fructose-2,6-bisphosphate", "Liver switch between glycolysis and gluconeogenesis"]],
    twists: ["Only insulin lowers blood glucose; at least five hormones raise it (glucagon, adrenaline, cortisol, growth hormone, thyroid hormones).", "Renal threshold ~10 mmol/L: above it glucose appears in urine (glucosuria).", "Exercise: short bursts use muscle glycogen anaerobically (lactate); long exercise switches to fatty acids; muscle contraction moves GLUT4 to the membrane without insulin."],
    disease: ["**Hypoglycaemia** (< ~2.8–3 mmol/L): sweating, tremor, confusion, coma (insulin overdose, insulinoma, alcohol, GSD I, fructose intolerance).", "**Hyperglycaemia**: diabetes mellitus, stress, Cushing's; glucosuria above renal threshold.", "**Glycated haemoglobin (HbA1c)** shows average glucose over ~3 months."],
    connect: ["Ketone bodies in starvation (lipids).", "Muscle protein → amino acids → gluconeogenesis; alanine cycle (N-compounds).", "Insulin and glucagon signalling (functional biochemistry topics 56–57, 64)."],
    angle: [],
    rapid: [["**Insulin**", "Tyrosine kinase receptor", "↑ after meal", "Diabetes type 1/2", "The saver"], ["**Glucagon**", "Gs → cAMP", "↑ fasting; liver only", "Glucagonoma", "Liver withdrawal"], ["**Adrenaline**", "β (cAMP), α1 (Ca²⁺)", "Stress, exercise", "Phaeochromocytoma", "Emergency cash"], ["**Cortisol**", "Nuclear receptor", "Induces PEPCK", "Cushing's → hyperglycaemia", "Long-term printer"], ["**Glucokinase**", "ATP", "High Km, insulin-induced", "MODY2", "Glucose sensor"], ["**Ketone bodies**", "–", "↑ from day 3 of starvation", "Ketoacidosis", "Brain's backup fuel"]],
    sections: [
      S("Normal blood glucose and its sources",
        P("Normal fasting blood glucose is about 3.6–5.8 mmol/L (65–105 mg/dL); after a meal it rises to ~8 mmol/L and returns within ~2 hours.", "3 5|3 6|5 8|mmol", "C25"),
        P("Brain and erythrocytes depend on glucose; the liver is the main buffer (glycogen, gluconeogenesis, glucose-6-phosphatase).", "brain|erythrocyte; liver", "C25"),
        P("Insulin is the only hypoglycaemic hormone; glucagon, adrenaline, cortisol, growth hormone and thyroid hormones are hyperglycaemic (contra-insular).", "insulin; glucagon; adrenaline|cortisol|growth hormone", "C25")
      ),
      S("Fed state",
        P("After feeding insulin rises: GLUT4 uptake in muscle and adipose, glucokinase induction, glycogen synthesis, glycolysis, PDH, fatty acid and TAG synthesis.", "insulin; glut4; glycogen synth|glycolysis|lipogenesis", "C25"),
        P("Insulin inhibits glycogenolysis, gluconeogenesis and lipolysis; liver F2,6BP rises.", "inhibit; gluconeogenesis|glycogenolysis|lipolysis", "C25")
      ),
      S("Fasting and starvation",
        P("Early fasting (hours): glucagon ↑, insulin ↓ → liver glycogenolysis; liver glycogen is exhausted after about 24 hours.", "glucagon; glycogenolysis; 24", "C25"),
        P("Then gluconeogenesis from lactate, glycerol and amino acids (muscle protein) becomes the main source; cortisol induces the enzymes.", "gluconeogenesis; amino acid|protein; cortisol", "C25"),
        P("In prolonged starvation the liver makes ketone bodies from fatty acids; the brain adapts to use them (KB 1–3 mmol/L at days 3–4, 6–10 mmol/L by days 10–14), sparing muscle protein.", "ketone; brain; spar|protein", "C25")
      ),
      S("Exercise and control mechanisms",
        P("Short intense exercise: muscle glycogenolysis (adrenaline, Ca²⁺, AMP) and anaerobic glycolysis → lactate (Cori cycle).", "exercise; muscle glycogen|glycogenolysis; lactate|anaerob", "C25"),
        P("Prolonged exercise: liver glycogenolysis and gluconeogenesis, then fatty acid oxidation; contraction moves GLUT4 to the membrane independent of insulin.", "fatty acid|lipolysis; glut4", "C25"),
        P("Control mechanisms: substrate levels, allosteric effectors, hormone-driven phosphorylation and enzyme induction; above ~10 mmol/L (renal threshold) glucose appears in urine.", "renal threshold|10 mmol|glucosuria", "C25"),
        B("HbA1c (glycated haemoglobin) reflects mean glucose over ~3 months.", "hba1c|glycat", "C25")
      )
    ]
  }, CH([
    ["Normal blood glucose and its sources", [
      "normal fasting blood glucose is about 3.6-5.8 mmol/L, up to about 8 after a meal",
      "brain and red cells depend on glucose, and the liver is the buffer",
      "insulin is the only hormone that lowers glucose",
      "glucagon, adrenaline, cortisol, growth hormone and thyroid hormones raise it"
    ]],
    ["Fed state", [
      "after a meal insulin rises",
      "insulin puts GLUT4 in muscle and fat membranes and induces glucokinase",
      "it drives glycogen synthesis, glycolysis and fat synthesis",
      "it blocks glycogenolysis, gluconeogenesis and lipolysis"
    ]],
    ["Fasting and starvation", [
      "a few hours after eating glucagon rises and insulin falls",
      "the liver breaks down glycogen, which runs out after about 24 hours",
      "gluconeogenesis from lactate, glycerol and muscle amino acids takes over, helped by cortisol",
      "in long starvation the liver makes ketone bodies and the brain switches to them, sparing protein"
    ]],
    ["Exercise and control mechanisms", [
      "short hard exercise uses muscle glycogen and anaerobic glycolysis, making lactate",
      "long exercise draws on liver glucose and then fatty acids",
      "contraction moves GLUT4 to the membrane without insulin",
      "above the renal threshold of about 10 mmol/L glucose spills into urine",
      "HbA1c shows the average glucose over 3 months"
    ]]
  ])));

  /* ============================================================ C46 */
  essays.push(X({
    id: 510, num: "46", topic: "c", lecture: "C46", day: 5,
    q: "Disorders in the metabolism of carbohydrates, lipids and proteins in diabetes mellitus.",
    draw: "Centre: 'no insulin effect'. Three columns. Carbohydrates: ↓ GLUT4 uptake, ↓ glycogen synthesis, ↑ glycogenolysis and gluconeogenesis → hyperglycaemia → glucosuria (> 10 mmol/L), osmotic diuresis, polyuria, polydipsia. Lipids: ↑ lipolysis → FFA → liver β-oxidation → ketone bodies → ketoacidosis; ↑ VLDL, ↓ LPL → hypertriglyceridaemia. Proteins: ↑ proteolysis → amino acids → gluconeogenesis, negative N balance, weight loss. Bottom: chronic glycation (HbA1c, AGEs), sorbitol pathway → micro- and macrovascular complications.",
    hook: "Diabetes is starvation in the middle of plenty. The blood is full of sugar, but without insulin's key (type 1) or with a jammed lock (type 2), cells can't take it in, so the body behaves as if it were starving: it breaks down fat and muscle and makes even more glucose. Sugar overflows into urine, dragging water out (thirst, frequent urination), and burnt fat turns into acids (ketoacidosis). Years of sugar sticking to proteins damages eyes, kidneys, nerves and vessels.",
    links: "Blood glucose regulation C25; ketone bodies, lipoproteins (lipids); gluconeogenesis C23; polyol pathway C22.",
    setting: "Pancreatic β-cells (type 1 destroyed; type 2 exhausted), liver, muscle, adipose (insulin targets), kidney (glucosuria), vessels and nerves (complications).",
    cast: [["Insulin", "Missing (type 1) or ineffective (type 2)"], ["Glucagon", "Relatively high → hepatic glucose output, ketogenesis"], ["Hormone-sensitive lipase", "Uninhibited → free fatty acids"], ["CPT I", "No malonyl-CoA brake → β-oxidation → ketones"], ["HMG-CoA synthase (mitochondrial)", "Ketogenesis"], ["Lipoprotein lipase", "Insulin-dependent; low → high TAG"], ["Aldose reductase", "Glucose → sorbitol in lens, nerve, kidney"], ["Non-enzymatic glycation", "HbA1c, AGEs on collagen, LDL"]],
    twists: ["Type 1 (insulin-dependent, autoimmune β-cell destruction, young, thin, prone to ketoacidosis) vs type 2 (insulin resistance + relative deficiency, obesity, older, hyperosmolar state rather than ketoacidosis).", "Ketoacidosis needs low insulin AND high glucagon: in type 2 some insulin usually prevents it."],
    disease: ["**Diabetic ketoacidosis**: acetoacetate and β-hydroxybutyrate → metabolic acidosis, Kussmaul breathing, acetone breath, dehydration, coma.", "**Hyperosmolar hyperglycaemic state** (type 2): very high glucose, dehydration, no ketosis.", "**Microvascular**: retinopathy, nephropathy, neuropathy. **Macrovascular**: atherosclerosis, MI, stroke.", "**Cataract** via sorbitol; **hypoglycaemia** from insulin overdose."],
    connect: ["Obesity and adipokines (leptin, adiponectin) in insulin resistance (lipids, topic 35).", "AGEs and oxidised LDL in atherosclerosis (lipids, BE16).", "Negative nitrogen balance: amino acid catabolism and urea ↑ (N-compounds)."],
    angle: [],
    rapid: [["**Insulin deficiency**", "–", "Type 1 autoimmune", "DKA", "Key is missing"], ["**Insulin resistance**", "–", "Type 2, obesity", "Hyperosmolar state", "Lock is jammed"], ["**Hormone-sensitive lipase**", "–", "Insulin inhibits, glucagon activates", "↑ FFA", "Fat stores open"], ["**HMG-CoA synthase**", "–", "Glucagon induces", "Ketoacidosis", "Acid factory"], ["**Lipoprotein lipase**", "ApoC-II", "Insulin induces", "Hypertriglyceridaemia", "TAG not cleared"], ["**Aldose reductase**", "NADPH", "Active with high glucose", "Cataract, neuropathy", "Sorbitol swelling"], ["**HbA1c**", "–", "Non-enzymatic glycation", "Monitoring", "3-month memory"]],
    sections: [
      S("Definition and types",
        P("Diabetes mellitus is chronic hyperglycaemia from absolute or relative insulin deficiency or insulin resistance.", "hyperglyc; insulin; deficien|resistance", "C46"),
        P("Type 1 (insulin-dependent): autoimmune destruction of β-cells, absolute deficiency, young patients, tendency to ketoacidosis.", "type 1|insulin dependent; autoimmun|beta cell|β cell", "C46"),
        P("Type 2 (non-insulin-dependent): insulin resistance with relative deficiency, linked to obesity, older patients.", "type 2|insulin independent|non insulin; resistance; obesity", "C46")
      ),
      S("Carbohydrate metabolism",
        P("Lack of insulin: less glucose uptake (GLUT4), less glycogen synthesis and glycolysis; more glycogenolysis and gluconeogenesis (glucagon dominates) → hyperglycaemia.", "glut4|uptake; gluconeogenesis|glycogenolysis; hyperglyc", "C46"),
        P("Above the renal threshold (~10 mmol/L) glucosuria → osmotic diuresis → polyuria, polydipsia, dehydration.", "renal threshold|10 mmol; glucosuria; polyuria|polydipsia", "C46"),
        P("Non-enzymatic glycation of proteins (HbA1c, collagen, LDL) forms advanced glycation end-products (AGEs); excess glucose → sorbitol (aldose reductase).", "glycation|hba1c|age; sorbitol", "C46")
      ),
      S("Lipid metabolism",
        P("Hormone-sensitive lipase is no longer inhibited → lipolysis → free fatty acids flood the liver.", "lipolysis|hormone sensitive lipase; free fatty acid|ffa", "C46"),
        P("No malonyl-CoA brake on CPT I → β-oxidation → excess acetyl-CoA → ketone bodies (acetoacetate, β-hydroxybutyrate, acetone) → ketoacidosis.", "ketone; ketoacidosis|acidosis; acetoacetate|hydroxybutyrate", "C46"),
        P("Low lipoprotein lipase and high VLDL output → hypertriglyceridaemia; accelerated atherosclerosis.", "lipoprotein lipase|lpl; vldl|triglycerid|tag; atheroscl", "C46")
      ),
      S("Protein metabolism and complications",
        P("Increased proteolysis and decreased protein synthesis → amino acids used for gluconeogenesis → negative nitrogen balance, more urea, muscle wasting, weight loss.", "proteolysis|protein breakdown; negative nitrogen|nitrogen balance|urea", "C46"),
        P("Acute complications: diabetic ketoacidosis and coma (type 1), hyperosmolar coma (type 2), hypoglycaemic coma (treatment).", "ketoacidosis|coma; hyperosmolar|hypoglyc", "C46"),
        P("Chronic complications: microangiopathy (retinopathy, nephropathy, neuropathy), macroangiopathy (atherosclerosis), cataract.", "retinopathy|nephropathy|neuropathy; atheroscl|macro", "C46")
      )
    ]
  }, CH([
    ["Definition and types", [
      "diabetes is chronic hyperglycaemia from missing insulin or insulin resistance",
      "type 1: autoimmune β-cell destruction, absolute deficiency, young, prone to ketoacidosis",
      "type 2: insulin resistance with relative deficiency, linked to obesity"
    ]],
    ["Carbohydrate metabolism", [
      "without insulin, muscle and fat take up less glucose through GLUT4",
      "glycogen synthesis and glycolysis fall, glycogenolysis and gluconeogenesis rise",
      "the result is hyperglycaemia",
      "above about 10 mmol/L glucose spills into urine, pulling water: polyuria, thirst, dehydration",
      "glucose sticks to proteins (HbA1c, AGEs) and turns into sorbitol in lens and nerves"
    ]],
    ["Lipid metabolism", [
      "hormone-sensitive lipase is unleashed, flooding the liver with fatty acids",
      "with no malonyl-CoA brake on CPT I, β-oxidation makes excess acetyl-CoA",
      "the liver turns it into ketone bodies: acetoacetate, β-hydroxybutyrate, acetone",
      "ketone acids cause ketoacidosis",
      "low lipoprotein lipase and high VLDL give high triglycerides and faster atherosclerosis"
    ]],
    ["Protein metabolism and complications", [
      "protein breakdown rises and synthesis falls",
      "amino acids feed gluconeogenesis: negative nitrogen balance, more urea, muscle wasting",
      "acute complications: ketoacidotic coma in type 1, hyperosmolar coma in type 2, hypoglycaemia from treatment",
      "chronic complications: retinopathy, nephropathy, neuropathy, atherosclerosis, cataract"
    ]]
  ])));

  /* ============================================================ PATHWAYS */
  var SRC = "Pathways (carbohydrates)";
  var PW = function (o, ch) { o.kind = "pathway"; o.topic = "c"; o.lecture = "Pathways"; return X(o, ch); };

  pathways.push(PW({
    id: 601, num: 1, day: 2,
    q: "Glycolysis (from glucose to pyruvate and lactate).",
    map: [
      L("Preparatory phase (spend 2 ATP)", [
        F("α-D-GLUCOSE", "C₆H₁₂O₆ (pyranose ring)"),
        Z(1, "Hexokinase (glucokinase in liver)", "ATP → ADP, Mg²⁺ · irreversible · HK inhibited by G6P", "MODY2 (glucokinase)"),
        F("GLUCOSE-6-PHOSPHATE", "glucose–6–O–PO₃²⁻"),
        Z(2, "Phosphoglucose isomerase", "aldose ⇄ ketose · reversible"),
        F("FRUCTOSE-6-PHOSPHATE", "CH₂OH–CO–(CHOH)₃–CH₂O–PO₃²⁻"),
        Z(3, "Phosphofructokinase-1 (PFK-1)", "ATP → ADP · irreversible, RATE-LIMITING · − ATP, citrate; + AMP, fructose-2,6-BP", "Tarui (muscle PFK)"),
        F("FRUCTOSE-1,6-BISPHOSPHATE", "²⁻O₃P–OCH₂–CO–(CHOH)₃–CH₂O–PO₃²⁻"),
        Z(4, "Aldolase (A)", "C6 → 2 × C3 · reversible"),
        F("DIHYDROXYACETONE-P + GLYCERALDEHYDE-3-P", "CH₂OH–CO–CH₂OPO₃²⁻  +  CHO–CHOH–CH₂OPO₃²⁻"),
        Z(5, "Triose phosphate isomerase", "DHAP ⇄ GAP · now 2 × GAP")
      ]),
      L("Pay-off phase (× 2: make 4 ATP + 2 NADH)", [
        F("GLYCERALDEHYDE-3-PHOSPHATE", "CHO–CHOH–CH₂O–PO₃²⁻"),
        Z(6, "Glyceraldehyde-3-P dehydrogenase (GAPDH)", "NAD⁺ → NADH + H⁺, + Pi · makes acyl-phosphate", "arsenate uncouples"),
        F("1,3-BISPHOSPHOGLYCERATE", "²⁻O₃P–O–CO–CHOH–CH₂O–PO₃²⁻ (macroergic)"),
        Z(7, "Phosphoglycerate kinase", "ADP → ATP · substrate-level phosphorylation"),
        F("3-PHOSPHOGLYCERATE", "COO⁻–CHOH–CH₂O–PO₃²⁻"),
        Z(8, "Phosphoglycerate mutase", "moves P from C3 to C2"),
        F("2-PHOSPHOGLYCERATE", "COO⁻–CH(O–PO₃²⁻)–CH₂OH"),
        Z(9, "Enolase", "− H₂O, Mg²⁺ · inhibited by fluoride"),
        F("PHOSPHOENOLPYRUVATE (PEP)", "COO⁻–C(O–PO₃²⁻)=CH₂ (macroergic, −61.9 kJ/mol)"),
        Z(10, "Pyruvate kinase", "ADP → ATP · irreversible · + fructose-1,6-BP; − ATP, alanine; inactivated by glucagon (liver)", "PK deficiency → haemolytic anaemia"),
        F("PYRUVATE", "CH₃–CO–COO⁻"),
        Z(11, "Lactate dehydrogenase (anaerobic)", "NADH + H⁺ → NAD⁺ (regenerates NAD⁺ for step 6)"),
        F("LACTATE", "CH₃–CHOH–COO⁻")
      ])
    ],
    foot: [
      "Net anaerobic: glucose + 2 ADP + 2 Pi → 2 lactate + 2 ATP. Aerobic: 2 pyruvate + 2 NADH + 2 ATP, total 38 ATP after PDH, TCA and respiratory chain.",
      "Irreversible (regulated) steps: 1 hexokinase, 3 PFK-1 (main), 10 pyruvate kinase. Gluconeogenesis bypasses exactly these.",
      "Substrate-level ATP: steps 7 and 10. Red blood cells: 2,3-BPG shunt from 1,3-BPG (bisphosphoglycerate mutase)."
    ],
    draw: "Vertical ladder of 10 steps with formulas; red boxes on 1, 3, 10; NAD⁺ in at step 6, NADH back out at LDH (step 11) in a loop.",
    hook: "Spend 2, cut in 2, earn 4. Hexokinase and PFK-1 spend an ATP each, aldolase cuts the 6-carbon sugar into two 3-carbon halves, and each half earns 2 ATP (phosphoglycerate kinase, pyruvate kinase) and 1 NADH (GAPDH). No oxygen? LDH gives the NADH back to pyruvate to make lactate, so the cycle can continue.",
    links: "Chapter C20 explains every step and the regulation.",
    sections: [
      S("Preparatory phase",
        P("Glucose + ATP → glucose-6-P: hexokinase (glucokinase in liver).", "hexokinase|glucokinase; glucose 6 phosphate", SRC),
        P("Glucose-6-P ⇄ fructose-6-P: phosphoglucose isomerase.", "isomerase; fructose 6 phosphate", SRC),
        P("Fructose-6-P + ATP → fructose-1,6-bisphosphate: PFK-1 (rate-limiting).", "phosphofructokinase|pfk; fructose 1 6", SRC),
        P("Aldolase → DHAP + glyceraldehyde-3-P; triose phosphate isomerase DHAP → GAP.", "aldolase; triose phosphate isomerase; dhap|dihydroxyacetone", SRC)
      ),
      S("Pay-off phase",
        P("GAP + NAD⁺ + Pi → 1,3-bisphosphoglycerate + NADH: GAPDH.", "glyceraldehyde 3 phosphate dehydrogenase|gapdh; bisphosphoglycerate", SRC),
        P("1,3-BPG + ADP → 3-phosphoglycerate + ATP: phosphoglycerate kinase.", "phosphoglycerate kinase", SRC),
        P("3-PG → 2-PG (mutase) → PEP (enolase, Mg²⁺, − H₂O).", "mutase; enolase; phosphoenolpyruvate|pep", SRC),
        P("PEP + ADP → pyruvate + ATP: pyruvate kinase; pyruvate + NADH → lactate: LDH.", "pyruvate kinase; lactate dehydrogenase|ldh", SRC)
      ),
      S("Balance",
        P("Anaerobic net 2 ATP; aerobic 38 ATP per glucose.", "2 atp|net 2; 38", SRC),
        B("Regulated steps: hexokinase, PFK-1, pyruvate kinase.", "hexokinase; pfk|phosphofructokinase; pyruvate kinase", SRC)
      )
    ]
  }, CH([
    ["Preparatory phase", [
      "glucose", "hexokinase (glucokinase in liver) spends ATP", "glucose-6-phosphate",
      "phosphoglucose isomerase", "fructose-6-phosphate",
      "PFK-1 spends the second ATP, the rate-limiting step", "fructose-1,6-bisphosphate",
      "aldolase splits it", "DHAP and glyceraldehyde-3-phosphate",
      "triose phosphate isomerase turns DHAP into GAP"
    ]],
    ["Pay-off phase", [
      "glyceraldehyde-3-phosphate (twice)",
      "GAPDH with NAD+ and Pi makes NADH", "1,3-bisphosphoglycerate",
      "phosphoglycerate kinase makes ATP", "3-phosphoglycerate",
      "phosphoglycerate mutase", "2-phosphoglycerate",
      "enolase with Mg2+ removes water", "phosphoenolpyruvate",
      "pyruvate kinase makes ATP", "pyruvate",
      "without oxygen LDH uses NADH", "lactate"
    ]]
  ])));

  pathways.push(PW({
    id: 602, num: 2, day: 2,
    q: "Oxidative decarboxylation of pyruvate (pyruvate dehydrogenase complex).",
    map: [
      L("Pyruvate dehydrogenase complex (mitochondrial matrix)", [
        F("PYRUVATE", "CH₃–CO–COO⁻"),
        Z(1, "E1 Pyruvate decarboxylase", "TPP (B1) · releases CO₂ · hydroxyethyl-TPP", "thiamine deficiency → lactic acidosis"),
        F("HYDROXYETHYL-TPP", "CH₃–CHOH–TPP"),
        Z(2, "E2 Dihydrolipoyl transacetylase", "lipoic acid (oxidised → reduced), CoA-SH (B5)", "arsenite binds lipoate"),
        F("ACETYL-CoA", "CH₃–CO~SCoA"),
        Z(3, "E3 Dihydrolipoyl dehydrogenase", "FAD (B2) → FADH₂ → NAD⁺ (B3) → NADH + H⁺ · regenerates oxidised lipoate")
      ])
    ],
    foot: [
      "Overall: pyruvate + CoA-SH + NAD⁺ → acetyl-CoA + CO₂ + NADH + H⁺ (irreversible, ΔG°′ ≈ −33 kJ/mol). 5 cofactors: TPP, lipoic acid, CoA, FAD, NAD⁺ (vitamins B1, B2, B3, B5 + lipoate).",
      "Regulation: product inhibition (acetyl-CoA, NADH); PDH kinase phosphorylates → inactive (activated by ATP, NADH, acetyl-CoA); PDH phosphatase dephosphorylates → active (Ca²⁺, insulin).",
      "Same mechanism in α-ketoglutarate dehydrogenase and branched-chain keto acid DH (MSUD). Irreversible: why fatty acids can't make net glucose."
    ],
    draw: "Three enzyme blobs E1–E3 in a triangle, the lipoyl arm swinging between them; cofactors written beside each.",
    hook: "Three workers on one bench pass the job hand to hand. E1 (TPP) cuts off CO₂, E2's swinging lipoyl arm carries the 2-carbon piece to CoA (acetyl-CoA), E3 (FAD) re-oxidises the arm and passes the electrons to NAD⁺. Remember the five vitamins: 'Tender Loving Care For Nancy' — TPP, Lipoate, CoA, FAD, NAD.",
    links: "Chapter C20 (fate of pyruvate), C18 (TCA).",
    sections: [
      S("Reactions",
        P("E1 pyruvate decarboxylase with TPP removes CO₂ → hydroxyethyl-TPP.", "e1|pyruvate decarboxylase; tpp|thiamine; co2", SRC),
        P("E2 dihydrolipoyl transacetylase transfers the acetyl via lipoic acid to CoA → acetyl-CoA.", "e2|transacetylase; lipo; coa; acetyl coa", SRC),
        P("E3 dihydrolipoyl dehydrogenase re-oxidises lipoate with FAD, then NAD⁺ → NADH.", "e3|dihydrolipoyl dehydrogenase; fad; nadh", SRC)
      ),
      S("Regulation",
        P("Inhibited by acetyl-CoA and NADH; phosphorylation by PDH kinase inactivates, PDH phosphatase (Ca²⁺, insulin) activates.", "kinase; phosphatase; acetyl coa|nadh", SRC)
      )
    ]
  }, CH([
    ["Pyruvate dehydrogenase complex", [
      "pyruvate enters the mitochondrial matrix",
      "E1 pyruvate decarboxylase with TPP releases CO2, leaving hydroxyethyl-TPP",
      "E2 dihydrolipoyl transacetylase moves the acetyl group on lipoic acid to CoA",
      "acetyl-CoA is formed",
      "E3 dihydrolipoyl dehydrogenase re-oxidises lipoate with FAD and passes electrons to NAD+, making NADH",
      "product inhibition by acetyl-CoA and NADH; PDH kinase switches it off, PDH phosphatase switches it on"
    ]]
  ])));

  pathways.push(PW({
    id: 603, num: 3, day: 1,
    q: "Citric acid cycle (Krebs cycle).",
    map: [
      L("First half: two CO₂ out", [
        F("OXALOACETATE + ACETYL-CoA", "⁻OOC–CO–CH₂–COO⁻  +  CH₃–CO~SCoA"),
        Z(1, "Citrate synthase", "+ H₂O, − CoA-SH · − citrate, ATP, NADH, acyl-CoA"),
        F("CITRATE", "⁻OOC–CH₂–C(OH)(COO⁻)–CH₂–COO⁻"),
        Z(2, "Aconitase", "Fe–S · via cis-aconitate · fluorocitrate inhibits"),
        F("ISOCITRATE", "⁻OOC–CH₂–CH(COO⁻)–CHOH–COO⁻"),
        Z(3, "Isocitrate dehydrogenase", "NAD⁺ → NADH, − CO₂ · RATE-LIMITING · + ADP, Ca²⁺; − ATP, NADH"),
        F("α-KETOGLUTARATE", "⁻OOC–CH₂–CH₂–CO–COO⁻"),
        Z(4, "α-Ketoglutarate dehydrogenase complex", "TPP, lipoate, CoA, FAD, NAD⁺ → NADH, − CO₂ · − succinyl-CoA, NADH"),
        F("SUCCINYL-CoA", "⁻OOC–CH₂–CH₂–CO~SCoA")
      ]),
      L("Second half: regenerate oxaloacetate", [
        F("SUCCINYL-CoA", "⁻OOC–CH₂–CH₂–CO~SCoA"),
        Z(5, "Succinyl-CoA synthetase (succinate thiokinase)", "GDP + Pi → GTP · substrate-level phosphorylation"),
        F("SUCCINATE", "⁻OOC–CH₂–CH₂–COO⁻"),
        Z(6, "Succinate dehydrogenase (complex II)", "FAD → FADH₂ · malonate inhibits competitively"),
        F("FUMARATE", "⁻OOC–CH=CH–COO⁻ (trans)"),
        Z(7, "Fumarase", "+ H₂O"),
        F("L-MALATE", "⁻OOC–CHOH–CH₂–COO⁻"),
        Z(8, "Malate dehydrogenase", "NAD⁺ → NADH + H⁺"),
        F("OXALOACETATE", "⁻OOC–CO–CH₂–COO⁻")
      ])
    ],
    foot: [
      "Per acetyl-CoA: 2 CO₂ + 3 NADH + 1 FADH₂ + 1 GTP = 3×3 + 2 + 1 = 12 ATP (lecture values).",
      "Regulated: citrate synthase, isocitrate DH (main), α-KG DH. Inhibited by ATP, NADH, products; activated by ADP, Ca²⁺.",
      "Anaplerotic: pyruvate carboxylase (biotin) refills oxaloacetate."
    ],
    draw: "Circle of 8 formulas clockwise from oxaloacetate; CO₂ arrows out at 3 and 4, NADH at 3, 4, 8, GTP at 5, FADH₂ at 6.",
    hook: "'Citrate Is Krebs' Special Substrate For Making Oxaloacetate': citrate, isocitrate, α-ketoglutarate, succinyl-CoA, succinate, fumarate, malate, oxaloacetate. Two CO₂ leave in the first half (steps 3 and 4); the second half rebuilds the seat.",
    links: "Chapter C18 explains regulation and balance.",
    sections: [
      S("First half",
        P("Oxaloacetate + acetyl-CoA → citrate: citrate synthase.", "citrate synthase; citrate", SRC),
        P("Citrate → isocitrate: aconitase.", "aconitase; isocitrate", SRC),
        P("Isocitrate → α-ketoglutarate + CO₂ + NADH: isocitrate dehydrogenase.", "isocitrate dehydrogenase; ketoglutarate", SRC),
        P("α-KG → succinyl-CoA + CO₂ + NADH: α-ketoglutarate dehydrogenase complex.", "ketoglutarate dehydrogenase; succinyl coa", SRC)
      ),
      S("Second half",
        P("Succinyl-CoA → succinate + GTP: succinyl-CoA synthetase.", "succinyl coa synthetase|thiokinase; gtp", SRC),
        P("Succinate → fumarate + FADH₂: succinate dehydrogenase.", "succinate dehydrogenase; fumarate", SRC),
        P("Fumarate + H₂O → malate: fumarase; malate + NAD⁺ → oxaloacetate + NADH: malate dehydrogenase.", "fumarase; malate dehydrogenase; oxaloacetate", SRC)
      ),
      S("Balance", P("12 ATP per acetyl-CoA: 3 NADH, 1 FADH₂, 1 GTP.", "12; 3 nadh|fadh2|gtp", SRC))
    ]
  }, CH([
    ["First half: two CO₂ out", [
      "oxaloacetate and acetyl-CoA", "citrate synthase", "citrate", "aconitase", "isocitrate",
      "isocitrate dehydrogenase makes NADH and CO2, rate-limiting", "α-ketoglutarate",
      "α-ketoglutarate dehydrogenase complex makes NADH and CO2", "succinyl-CoA"
    ]],
    ["Second half: regenerate oxaloacetate", [
      "succinyl-CoA synthetase makes GTP", "succinate",
      "succinate dehydrogenase makes FADH2", "fumarate",
      "fumarase adds water", "malate",
      "malate dehydrogenase makes NADH", "oxaloacetate, ready again"
    ]]
  ])));

  pathways.push(PW({
    id: 604, num: 4, day: 3,
    q: "Pentose phosphate pathway (oxidative and non-oxidative phase).",
    map: [
      L("Oxidative phase (irreversible)", [
        F("GLUCOSE-6-PHOSPHATE", "glucose–6–O–PO₃²⁻"),
        Z(1, "Glucose-6-phosphate dehydrogenase", "NADP⁺ → NADPH + H⁺ · RATE-LIMITING · − NADPH; induced by insulin", "G6PD deficiency → haemolysis"),
        F("6-PHOSPHOGLUCONO-δ-LACTONE", "C1 oxidised to lactone"),
        Z(2, "6-Phosphogluconolactonase", "+ H₂O"),
        F("6-PHOSPHOGLUCONATE", "COO⁻–(CHOH)₄–CH₂O–PO₃²⁻"),
        Z(3, "6-Phosphogluconate dehydrogenase", "NADP⁺ → NADPH + H⁺, − CO₂ (oxidative decarboxylation)"),
        F("RIBULOSE-5-PHOSPHATE", "CH₂OH–CO–(CHOH)₂–CH₂O–PO₃²⁻")
      ]),
      L("Non-oxidative phase (reversible)", [
        Z(4, "Ribose-5-P isomerase / Ribulose-5-P epimerase", "ketose → aldose / epimer at C3"),
        F("RIBOSE-5-P + XYLULOSE-5-P", "CHO–(CHOH)₃–CH₂OPO₃²⁻  +  epimer of ribulose-5-P"),
        Z(5, "Transketolase", "TPP (B1) · moves 2 C from ketose to aldose", "erythrocyte transketolase test for B1"),
        F("SEDOHEPTULOSE-7-P + GLYCERALDEHYDE-3-P", "C7 + C3"),
        Z(6, "Transaldolase", "moves 3 C"),
        F("ERYTHROSE-4-P + FRUCTOSE-6-P", "C4 + C6"),
        Z(7, "Transketolase (second reaction)", "TPP · xylulose-5-P + erythrose-4-P"),
        F("FRUCTOSE-6-P + GLYCERALDEHYDE-3-P", "back to glycolysis / gluconeogenesis")
      ])
    ],
    foot: [
      "Oxidative phase: G6P + 2 NADP⁺ + H₂O → ribulose-5-P + 2 NADPH + 2 H⁺ + CO₂.",
      "3 pentoses (C15) → 2 fructose-6-P (C12) + 1 GAP (C3) in the non-oxidative phase.",
      "NADPH → fatty acid, cholesterol, steroid synthesis, P450, glutathione reductase, NADPH oxidase, NO synthase. Ribose-5-P → PRPP → nucleotides."
    ],
    draw: "Left: oxidative phase in a straight line with 2 NADPH and CO₂ out. Right: carbon-swap box C5 + C5 ⇄ C7 + C3 ⇄ C4 + C6, C5 + C4 ⇄ C6 + C3.",
    hook: "Oxidative = make NADPH (2 per glucose-6-P) and lose one carbon. Non-oxidative = a carbon swap shop: transketolase moves 2 carbons, transaldolase moves 3, so 5+5 → 7+3 → 4+6, then 5+4 → 6+3.",
    links: "Chapter C21 explains the roles and G6PD deficiency.",
    sections: [
      S("Oxidative phase",
        P("G6P + NADP⁺ → 6-phosphogluconolactone + NADPH: G6PD (rate-limiting).", "g6pd|glucose 6 phosphate dehydrogenase; nadph", SRC),
        P("Lactonase → 6-phosphogluconate; 6-phosphogluconate dehydrogenase → ribulose-5-P + CO₂ + NADPH.", "lactonase; phosphogluconate dehydrogenase; ribulose 5", SRC)
      ),
      S("Non-oxidative phase",
        P("Ribulose-5-P → ribose-5-P (isomerase) and xylulose-5-P (epimerase).", "isomerase; epimerase; ribose 5|xylulose", SRC),
        P("Transketolase (TPP) and transaldolase interconvert sugars to fructose-6-P and GAP.", "transketolase; transaldolase; fructose 6|glyceraldehyde", SRC)
      )
    ]
  }, CH([
    ["Oxidative phase (irreversible)", [
      "glucose-6-phosphate", "G6PD makes the first NADPH, rate-limiting", "6-phosphogluconolactone",
      "lactonase adds water", "6-phosphogluconate",
      "6-phosphogluconate dehydrogenase makes the second NADPH and releases CO2", "ribulose-5-phosphate"
    ]],
    ["Non-oxidative phase (reversible)", [
      "isomerase gives ribose-5-phosphate, epimerase gives xylulose-5-phosphate",
      "transketolase with TPP moves 2 carbons", "sedoheptulose-7-phosphate and glyceraldehyde-3-phosphate",
      "transaldolase moves 3 carbons", "erythrose-4-phosphate and fructose-6-phosphate",
      "transketolase again", "fructose-6-phosphate and glyceraldehyde-3-phosphate return to glycolysis"
    ]]
  ])));

  pathways.push(PW({
    id: 605, num: 5, day: 4,
    q: "Gluconeogenesis from pyruvate (and lactate) to glucose — the bypass reactions.",
    map: [
      L("Bypass 1: pyruvate → PEP", [
        F("LACTATE", "CH₃–CHOH–COO⁻"),
        Z(1, "Lactate dehydrogenase", "NAD⁺ → NADH (Cori cycle)"),
        F("PYRUVATE", "CH₃–CO–COO⁻"),
        Z(2, "Pyruvate carboxylase (mitochondria)", "biotin, ATP, CO₂ (HCO₃⁻) · + acetyl-CoA", "PC deficiency"),
        F("OXALOACETATE", "⁻OOC–CO–CH₂–COO⁻"),
        Z(3, "Malate dehydrogenase (shuttle out of mitochondria)", "OAA → malate → cytosol → OAA (NADH carried out)"),
        Z(4, "PEP carboxykinase (PEPCK)", "GTP → GDP, − CO₂ · induced by glucagon, cortisol; repressed by insulin"),
        F("PHOSPHOENOLPYRUVATE", "COO⁻–C(O–PO₃²⁻)=CH₂")
      ]),
      L("Reversible steps, then bypasses 2 and 3", [
        F("PEP → 2-PG → 3-PG → 1,3-BPG → GAP ⇄ DHAP", "glycolysis enzymes in reverse (enolase, mutase, PGK uses ATP, GAPDH uses NADH)"),
        Z(5, "Aldolase", "GAP + DHAP → fructose-1,6-BP"),
        F("FRUCTOSE-1,6-BISPHOSPHATE", "²⁻O₃P–OCH₂–CO–(CHOH)₃–CH₂O–PO₃²⁻"),
        Z(6, "Fructose-1,6-bisphosphatase", "+ H₂O, − Pi · − AMP, fructose-2,6-BP", "FBPase deficiency"),
        F("FRUCTOSE-6-P → GLUCOSE-6-P", "phosphoglucose isomerase"),
        Z(7, "Glucose-6-phosphatase (ER, liver and kidney)", "+ H₂O, − Pi · absent in muscle", "von Gierke (GSD I)"),
        F("GLUCOSE", "C₆H₁₂O₆ → blood")
      ])
    ],
    foot: [
      "2 pyruvate + 4 ATP + 2 GTP + 2 NADH + 6 H₂O → glucose + 4 ADP + 2 GDP + 6 Pi + 2 NAD⁺ (6 high-energy bonds).",
      "Precursors: lactate, alanine (ALT → pyruvate), other glucogenic amino acids (→ TCA intermediates → OAA), glycerol (→ DHAP), propionyl-CoA (→ succinyl-CoA).",
      "Reciprocal regulation with glycolysis via fructose-2,6-BP; glucagon and cortisol induce PEPCK, FBPase, G6Pase; insulin represses."
    ],
    draw: "Glycolysis ladder in grey, red detour arrows at the three irreversible steps with the four bypass enzymes; mitochondrion box around pyruvate carboxylase.",
    hook: "Four special enzymes for three one-way bridges: 'Pathway Produces Fresh Glucose' — Pyruvate carboxylase, PEPCK, Fructose-1,6-bisphosphatase, Glucose-6-phosphatase.",
    links: "Chapter C23 explains regulation and the Cori and alanine cycles.",
    sections: [
      S("Bypass 1",
        P("Pyruvate + CO₂ + ATP → oxaloacetate: pyruvate carboxylase (biotin, mitochondria, activated by acetyl-CoA).", "pyruvate carboxylase; biotin; oxaloacetate", SRC),
        P("Oxaloacetate + GTP → PEP + CO₂: PEP carboxykinase.", "pepck|carboxykinase; gtp; phosphoenolpyruvate|pep", SRC)
      ),
      S("Bypasses 2 and 3",
        P("Fructose-1,6-BP → fructose-6-P + Pi: fructose-1,6-bisphosphatase.", "fructose 1 6 bisphosphatase|bisphosphatase", SRC),
        P("Glucose-6-P → glucose + Pi: glucose-6-phosphatase (liver, kidney).", "glucose 6 phosphatase", SRC)
      ),
      S("Balance", P("Cost: 4 ATP + 2 GTP (+ 2 NADH) per glucose.", "4 atp|2 gtp|6", SRC))
    ]
  }, CH([
    ["Bypass 1: pyruvate to PEP", [
      "lactate", "LDH makes pyruvate (Cori cycle)", "pyruvate",
      "pyruvate carboxylase in mitochondria with biotin, ATP and CO2", "oxaloacetate",
      "oxaloacetate leaves the mitochondrion as malate",
      "PEP carboxykinase uses GTP and releases CO2", "phosphoenolpyruvate"
    ]],
    ["Reversible steps, then bypasses 2 and 3", [
      "glycolysis steps run backwards up to DHAP and glyceraldehyde-3-phosphate",
      "aldolase joins them", "fructose-1,6-bisphosphate",
      "fructose-1,6-bisphosphatase removes phosphate", "fructose-6-phosphate and glucose-6-phosphate",
      "glucose-6-phosphatase in liver and kidney ER", "free glucose into the blood"
    ]]
  ])));

  pathways.push(PW({
    id: 606, num: 6, day: 4,
    q: "Glycogenesis — synthesis of glycogen.",
    map: [
      L("Activating glucose", [
        F("GLUCOSE", "C₆H₁₂O₆"),
        Z(1, "Hexokinase / glucokinase", "ATP → ADP"),
        F("GLUCOSE-6-PHOSPHATE", "glucose–6–O–PO₃²⁻"),
        Z(2, "Phosphoglucomutase", "via glucose-1,6-bisphosphate · reversible"),
        F("GLUCOSE-1-PHOSPHATE", "glucose–1–O–PO₃²⁻"),
        Z(3, "UDP-glucose pyrophosphorylase", "UTP → PPi (→ 2 Pi by pyrophosphatase drives it)"),
        F("UDP-GLUCOSE", "glucose–1–O–P–O–P–O–uridine (activated glucose)")
      ]),
      L("Building the chain", [
        Z(4, "Glycogenin", "self-glucosylates (Tyr) → primer of ~8 glucoses"),
        F("GLYCOGEN (n residues)", "primer / existing chain"),
        Z(5, "Glycogen synthase", "UDP-glucose → α-1,4 bond, − UDP · RATE-LIMITING · active dephosphorylated (insulin); + G6P; − phosphorylation by PKA", "GSD 0"),
        F("GLYCOGEN (n + 1)", "longer α-1,4 chain"),
        Z(6, "Branching enzyme (amylo-α-1,4→1,6-transglucosylase)", "moves 6–7 residues to an α-1,6 bond", "Andersen (GSD IV)"),
        F("BRANCHED GLYCOGEN", "α-1,4 chains + α-1,6 branches every 8–10")
      ])
    ],
    foot: [
      "Cost: 2 high-energy bonds per glucose added (ATP at hexokinase + UTP at pyrophosphorylase).",
      "Regulation: insulin → protein phosphatase-1 → synthase active; glucagon/adrenaline → PKA → synthase inactive; glucose-6-P activates allosterically."
    ],
    draw: "Linear activation row ending in UDP-glucose; then a growing tree with synthase adding at the ends and branching enzyme folding a piece sideways.",
    hook: "Tag it, flip it, dress it, stack it, branch it: hexokinase tags, mutase flips the phosphate from C6 to C1, UTP dresses it as UDP-glucose, glycogen synthase stacks α-1,4, branching enzyme makes α-1,6.",
    links: "Chapter C24 explains regulation and storage diseases.",
    sections: [
      S("Activation",
        P("Glucose → G6P → G1P (phosphoglucomutase).", "phosphoglucomutase; glucose 1 phosphate", SRC),
        P("G1P + UTP → UDP-glucose + PPi: UDP-glucose pyrophosphorylase.", "udp glucose pyrophosphorylase|pyrophosphorylase; utp", SRC)
      ),
      S("Elongation and branching",
        P("Glycogen synthase adds glucose from UDP-glucose by α-1,4 bonds to a glycogenin primer.", "glycogen synthase; glycogenin|primer", SRC),
        P("Branching enzyme transfers 6–7 residues to form α-1,6 branches.", "branching enzyme; 1 6", SRC)
      )
    ]
  }, CH([
    ["Activating glucose", [
      "glucose", "hexokinase or glucokinase spends ATP", "glucose-6-phosphate",
      "phosphoglucomutase", "glucose-1-phosphate",
      "UDP-glucose pyrophosphorylase uses UTP, releasing PPi", "UDP-glucose, the activated glucose"
    ]],
    ["Building the chain", [
      "glycogenin makes the primer",
      "glycogen synthase adds glucose by α-1,4 bonds, the rate-limiting step switched on by insulin",
      "a longer chain",
      "branching enzyme moves 6-7 residues to an α-1,6 branch",
      "branched glycogen"
    ]]
  ])));

  pathways.push(PW({
    id: 607, num: 7, day: 5,
    q: "Glycogenolysis — breakdown of glycogen.",
    map: [
      L("Chain shortening and debranching", [
        F("GLYCOGEN (n)", "α-1,4 chains with α-1,6 branches"),
        Z(1, "Glycogen phosphorylase", "+ Pi, PLP (B6) · phosphorolysis of α-1,4 · RATE-LIMITING · active when phosphorylated (a); + AMP, Ca²⁺ (muscle); − glucose (liver)", "McArdle (V), Hers (VI)"),
        F("GLUCOSE-1-PHOSPHATE + GLYCOGEN (n − 1)", "stops 4 residues before a branch (limit dextrin)"),
        Z(2, "Debranching enzyme: 4-α-glucanotransferase", "moves 3 of the 4 residues to another chain", "Cori (III)"),
        Z(3, "Debranching enzyme: α-1,6-glucosidase", "+ H₂O → FREE GLUCOSE (~10%)")
      ]),
      L("Fate of glucose-1-P", [
        F("GLUCOSE-1-PHOSPHATE", "glucose–1–O–PO₃²⁻"),
        Z(4, "Phosphoglucomutase", "reversible"),
        F("GLUCOSE-6-PHOSPHATE", "glucose–6–O–PO₃²⁻"),
        Z(5, "Glucose-6-phosphatase (liver, kidney ER)", "+ H₂O → glucose to blood · muscle: G6P → glycolysis instead", "von Gierke (I)"),
        F("GLUCOSE (liver) / PYRUVATE–LACTATE (muscle)", "blood glucose or muscle ATP")
      ])
    ],
    foot: [
      "Hormonal cascade: glucagon (liver) / adrenaline (liver, muscle) → receptor → Gs → adenylate cyclase → cAMP → PKA → phosphorylase kinase → phosphorylase b → a. Insulin → PP-1 reverses.",
      "Phosphorolysis saves ATP: the product is already phosphorylated (G1P). Lysosomal acid α-glucosidase also degrades glycogen (Pompe II)."
    ],
    draw: "Tree being trimmed from the ends by phosphorylase; a 4-residue stub; transferase moves 3; glucosidase frees 1. Below: hormone cascade arrows.",
    hook: "Trim, move, snip: phosphorylase trims glucose-1-P off the ends with phosphate (PLP), stops 4 before a branch; the debrancher moves 3 and snips the last one off as free glucose. Liver sends glucose to blood; muscle keeps it.",
    links: "Chapter C24 explains regulation and storage diseases.",
    sections: [
      S("Degradation",
        P("Glycogen phosphorylase (PLP) phosphorolyses α-1,4 bonds → glucose-1-P.", "phosphorylase; plp|pyridoxal; glucose 1 phosphate", SRC),
        P("Debranching enzyme: transferase moves 3 residues; α-1,6-glucosidase releases free glucose.", "debranching; transferase|glucanotransferase; glucosidase", SRC)
      ),
      S("Fate",
        P("Phosphoglucomutase → G6P; glucose-6-phosphatase in liver → blood glucose; in muscle → glycolysis.", "phosphoglucomutase; glucose 6 phosphatase; muscle|glycolysis", SRC),
        P("Activated by glucagon/adrenaline via cAMP–PKA–phosphorylase kinase; insulin via PP-1 inhibits.", "camp; phosphorylase kinase; insulin", SRC)
      )
    ]
  }, CH([
    ["Chain shortening and debranching", [
      "glycogen",
      "glycogen phosphorylase with PLP cuts α-1,4 bonds using phosphate, the rate-limiting step",
      "glucose-1-phosphate, stopping 4 residues before a branch",
      "the transferase part of the debranching enzyme moves 3 residues",
      "α-1,6-glucosidase frees the last one as free glucose"
    ]],
    ["Fate of glucose-1-P", [
      "phosphoglucomutase", "glucose-6-phosphate",
      "in liver glucose-6-phosphatase releases glucose into the blood",
      "in muscle glucose-6-phosphate goes into glycolysis"
    ]]
  ])));

  pathways.push(PW({
    id: 608, num: 8, day: 5,
    q: "Metabolism of fructose and galactose (entry into glycolysis).",
    map: [
      L("Fructose (liver)", [
        F("FRUCTOSE", "CH₂OH–CO–(CHOH)₃–CH₂OH"),
        Z(1, "Fructokinase", "ATP → ADP", "essential fructosuria"),
        F("FRUCTOSE-1-PHOSPHATE", "²⁻O₃P–OCH₂–CO–(CHOH)₃–CH₂OH"),
        Z(2, "Aldolase B", "C6 → C3 + C3", "hereditary fructose intolerance"),
        F("DHAP + GLYCERALDEHYDE", "CH₂OH–CO–CH₂OPO₃²⁻  +  CHO–CHOH–CH₂OH"),
        Z(3, "Triose kinase", "ATP → ADP"),
        F("GLYCERALDEHYDE-3-P", "→ glycolysis (bypasses PFK-1)")
      ]),
      L("Galactose (liver)", [
        F("GALACTOSE", "C4-epimer of glucose"),
        Z(4, "Galactokinase", "ATP → ADP", "galactokinase deficiency → cataract"),
        F("GALACTOSE-1-PHOSPHATE", "galactose–1–O–PO₃²⁻"),
        Z(5, "Galactose-1-P uridylyltransferase (GALT)", "+ UDP-glucose → glucose-1-P + UDP-galactose", "classic galactosaemia"),
        F("GLUCOSE-1-PHOSPHATE (+ UDP-GALACTOSE)", "→ phosphoglucomutase → glucose-6-P → glycolysis/glycogen"),
        Z(6, "UDP-galactose 4-epimerase", "NAD⁺ · UDP-galactose ⇄ UDP-glucose (recycles)")
      ])
    ],
    foot: [
      "Muscle/adipose: hexokinase converts fructose → fructose-6-P.",
      "Polyol pathway: glucose → (aldose reductase, NADPH) sorbitol → (sorbitol DH, NAD⁺) fructose.",
      "UDP-galactose + glucose → lactose (lactose synthase, mammary gland)."
    ],
    draw: "Two short lanes feeding into the glycolysis ladder: fructose lane enters at the trioses (below PFK-1), galactose lane enters at glucose-1-P/G6P.",
    hook: "Fructose: kinase, aldolase B, triose kinase — enters below the PFK-1 bouncer. Galactose: kinase, then GALT swaps it with UDP-glucose; the epimerase turns UDP-galactose back into UDP-glucose for the next round.",
    links: "Chapter C22 explains the disorders.",
    sections: [
      S("Fructose",
        P("Fructose + ATP → fructose-1-P: fructokinase.", "fructokinase; fructose 1 phosphate", SRC),
        P("Aldolase B → DHAP + glyceraldehyde; triose kinase → GAP.", "aldolase b; triose kinase", SRC)
      ),
      S("Galactose",
        P("Galactose + ATP → galactose-1-P: galactokinase.", "galactokinase", SRC),
        P("Galactose-1-P + UDP-glucose → glucose-1-P + UDP-galactose: GALT; UDP-Gal 4-epimerase regenerates UDP-glucose.", "uridylyltransferase|galt; epimerase", SRC)
      )
    ]
  }, CH([
    ["Fructose (liver)", [
      "fructose", "fructokinase spends ATP", "fructose-1-phosphate",
      "aldolase B splits it", "DHAP and glyceraldehyde",
      "triose kinase spends ATP", "glyceraldehyde-3-phosphate enters glycolysis below PFK-1"
    ]],
    ["Galactose (liver)", [
      "galactose", "galactokinase spends ATP", "galactose-1-phosphate",
      "GALT swaps it with UDP-glucose", "glucose-1-phosphate and UDP-galactose",
      "UDP-galactose 4-epimerase turns UDP-galactose back into UDP-glucose",
      "glucose-1-phosphate becomes glucose-6-phosphate for glycolysis or glycogen"
    ]]
  ])));

  /* register pack */
  window.ESSAY_PACKS = window.ESSAY_PACKS || [];
  window.ESSAY_PACKS.push({
    topic: "c",
    lectures: {
      C17: "Lecture 17: Metabolism, general characteristics",
      C18: "Lecture 18: Citric acid cycle",
      C19: "Lecture 19: Carbohydrate digestion and metabolism",
      C20: "Lecture 20: Glycolysis, PDH",
      C21: "Lecture 21: Pentose phosphate pathway",
      C22: "Lecture 22: Galactose and fructose",
      C23: "Lecture 23: Gluconeogenesis",
      C24: "Lecture 24: Glycogen",
      C25: "Lecture 25: Blood glucose regulation",
      C46: "Lecture 46: Diabetes mellitus",
      Pathways: "Metabolic pathways"
    },
    essays: essays,
    pathways: pathways
  });

  if (window.BOSSES) {
    var NB = {
      501: { arch: "golem", c1: "#d7e8ff", c2: "#2f5fa8", glow: "#ffd54f", label: "M", name: "Meta the Economist", title: "Builder and Breaker", taunts: ["Catabolism or anabolism?", "Where does it all meet?"] },
      502: { arch: "crystal", c1: "#ffe1b3", c2: "#c46f12", glow: "#5cf2ff", label: "TCA", crown: true, name: "Krebs the Carousel", title: "Spinner of Acetyl", taunts: ["12 ATP a turn!", "Who refills my oxaloacetate?"] },
      503: { arch: "blob", c1: "#fff0c2", c2: "#b8901a", glow: "#ff8a3d", label: "AMY", name: "Amylase Annie", title: "Cutter of Starch", taunts: ["Only monomers pass!", "Who drinks milk badly?"] },
      504: { arch: "demon", c1: "#ffd0c2", c2: "#b23a1e", glow: "#fff176", label: "PFK", crown: true, name: "Glyco the Splitter", title: "Lord of Ten Steps", taunts: ["Spend 2, earn 4!", "No oxygen? Lactate!"] },
      505: { arch: "serpent", c1: "#d9ffd0", c2: "#2f8a2a", glow: "#ff5c8a", label: "G6PD", name: "Pentos the Shunt", title: "Maker of NADPH", taunts: ["Fava beans, anyone?", "Swap 2, swap 3!"] },
      506: { arch: "ghost", c1: "#ffe0f0", c2: "#a8327a", glow: "#5cf2ff", label: "GALT", name: "Galacto the Milk Ghost", title: "Haunter of Newborns", taunts: ["Aldolase B or GALT?", "Fruit makes you sick!"] },
      507: { arch: "golem", c1: "#e0f7ff", c2: "#1f7a99", glow: "#ffd54f", label: "PEPCK", name: "Neo the Builder", title: "Climber of One-Way Bridges", taunts: ["Four bypasses, name them!", "Biotin or bust!"] },
      508: { arch: "crystal", c1: "#f2e6ff", c2: "#6a3ab2", glow: "#ffd54f", label: "GLY", crown: true, name: "Glycogenius", title: "Keeper of the Sugar Wallet", taunts: ["Phosphate on, who wakes?", "Von Gierke or McArdle?"] },
      509: { arch: "blob", c1: "#fff5d6", c2: "#c28a1e", glow: "#5cf2ff", label: "BG", name: "Banker Glucose", title: "Guardian of 5 mmol", taunts: ["Only one hormone lowers me!", "Day 3 of starvation?"] },
      510: { arch: "demon", c1: "#ffd6d6", c2: "#8f1d2c", glow: "#fff176", label: "DM", crown: true, name: "Diabeticus", title: "Starver in Plenty", taunts: ["Sugar everywhere, none inside!", "Ketones or hyperosmolar?"] },
      601: { arch: "demon", c1: "#ffd0c2", c2: "#b23a1e", glow: "#fff176", label: "CP1", name: "Ladder of Ten", title: "Glycolysis", taunts: ["Formulas, please!"] },
      602: { arch: "golem", c1: "#e8e0ff", c2: "#4a3aa8", glow: "#ffd54f", label: "CP2", name: "Triple Bench", title: "PDH complex", taunts: ["Five cofactors!"] },
      603: { arch: "crystal", c1: "#ffe1b3", c2: "#c46f12", glow: "#5cf2ff", label: "CP3", name: "The Wheel", title: "Krebs cycle", taunts: ["Eight stations!"] },
      604: { arch: "serpent", c1: "#d9ffd0", c2: "#2f8a2a", glow: "#ff5c8a", label: "CP4", name: "Swap Shop", title: "PPP", taunts: ["2 NADPH!"] },
      605: { arch: "golem", c1: "#e0f7ff", c2: "#1f7a99", glow: "#ffd54f", label: "CP5", name: "Bridge Builder", title: "Gluconeogenesis", taunts: ["Four bypass enzymes!"] },
      606: { arch: "blob", c1: "#f2e6ff", c2: "#6a3ab2", glow: "#ffd54f", label: "CP6", name: "Stacker", title: "Glycogenesis", taunts: ["UDP-what?"] },
      607: { arch: "ghost", c1: "#f2e6ff", c2: "#6a3ab2", glow: "#5cf2ff", label: "CP7", name: "Trimmer", title: "Glycogenolysis", taunts: ["Trim, move, snip!"] },
      608: { arch: "ghost", c1: "#ffe0f0", c2: "#a8327a", glow: "#fff176", label: "CP8", name: "Side Roads", title: "Fructose and galactose", taunts: ["Which aldolase?"] }
    };
    for (var k in NB) window.BOSSES[k] = NB[k];
  }
})();
