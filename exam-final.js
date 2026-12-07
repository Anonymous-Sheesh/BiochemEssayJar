/*
  Final-exam filter: keeps ONLY the 78 syllabus essays and the 16 exam pathways (department lists, 2026/27).
  Colloquium essays (lipids, N-compounds) are merged into their syllabus topic; old pathways are merged or dropped.
  Formulas are removed from pathway maps (names, enzymes, cofactors, regulation and diseases stay).
  Exam format: MCQ stop-test, then 2 essays + 1 pathway. Made by Ibad Siddiqui.
*/
(function () {
  "use strict";
  var W = window, all = {};
  var add = function (arr) { (arr || []).forEach(function (e) { all[e.id] = e; }); };
  add(W.COURSE && W.COURSE.essays); add(W.LIPIDS && W.LIPIDS.essays); add(W.LIPIDS && W.LIPIDS.pathways); add(W.PATHWAYS && W.PATHWAYS.items);
  (W.ESSAY_PACKS || []).forEach(function (p) { add(p.essays); add(p.pathways); });
  var cat = function (k) { return function (src) { return [].concat.apply([], src.map(function (e) { return e[k] || []; })); }; };
  var merge = function (id, num, topic, q, ids, kind) {
    var src = ids.map(function (i) { return all[i]; }).filter(Boolean);
    var links = [], parts = [], sections = [], pics = [], partOff = 0, map = [];
    src.forEach(function (e) {
      var L = String(e.chain || "").split(" → ").filter(Boolean), off = links.length;
      (e.parts || [[0, e.q]]).forEach(function (p) { parts.push([p[0] + off, p[1]]); });
      links = links.concat(L); sections = sections.concat(e.sections || []);
      (e.pics || []).forEach(function (p) { pics.push([p[0], p[1], p[2] + partOff]); });
      partOff += (e.parts || [1]).length; map = map.concat(e.map || []);
    });
    var f = src[0] || {};
    var o = { id: id, num: num, topic: topic, lecture: f.lecture, day: f.day || 1, q: q, kind: kind,
      hook: src.map(function (e) { return e.hook; }).filter(Boolean).join(" "),
      draw: src.map(function (e) { return e.draw; }).filter(Boolean).join(" · "),
      links: f.links, chain: links.join(" → "), parts: parts, sections: sections, pics: pics,
      baby: cat("baby")(src), oral: cat("oral")(src), fun: cat("fun")(src), rapport: cat("rapport")(src),
      cast: cat("cast")(src), twists: cat("twists")(src), disease: cat("disease")(src), connect: cat("connect")(src),
      angle: cat("angle")(src), rapid: cat("rapid")(src), setting: f.setting, rapidCols: f.rapidCols, foot: cat("foot")(src), map: map.length ? map : undefined,
      sources: ids };
    ["SPICY", "CLEAN"].forEach(function (k) { if (W[k]) { var t = [].concat.apply([], src.map(function (e) { return W[k][e.id] || []; })); if (t.length) W[k][id] = t; } });
    ["SPICY_TITLES", "CLEAN_TITLES", "SPICY_TEASE", "CLEAN_TEASE"].forEach(function (k) { if (W[k] && W[k][f.id]) W[k][id] = W[k][f.id]; });
    if (W.CALL_HINTS) { var h = [].concat.apply([], src.map(function (e) { return W.CALL_HINTS[e.id] || (e.parts || [1]).map(function () { return []; }); })); W.CALL_HINTS[id] = h; }
    if (W.BOSSES && W.BOSSES[f.id]) { W.BOSSES[id] = Object.assign({}, W.BOSSES[f.id], { label: String(num) }); }
    ["cast", "twists", "disease", "connect", "angle", "rapid", "baby", "oral", "fun", "rapport", "pics", "foot"].forEach(function (k) { if (!o[k] || !o[k].length) delete o[k]; });
    return o;
  };

  var ESS = [
    [826, "26", "l", "Classification, properties and biological functions of lipids. Digestion and absorption.", [201]],
    [827, "27", "l", "Transportation of lipids in the blood. Lipoproteins - synthesis and degradation. Functional significance of the different factions.", [202, 203, 204]],
    [828, "28", "l", "Catabolism of triacylglycerols and oxidation of the fatty acids: a) beta-oxidation of fatty acids with an even number of carbon atoms. Energetic balance of beta-oxidation. b) oxidation of fatty acids with an odd number of carbon atoms. Disorders.", [213, 205, 206]],
    [829, "29", "l", "Ketone bodies metabolism. Ketosis and ketoacidosis.", [207]],
    [830, "30", "l", "Biosynthesis of fatty acids. Fatty acid synthase complex. Regulation of the process of synthesis.", [208, 209, 210]],
    [831, "31", "l", "Essential fatty acids and their derivatives: prostanoides (prostaglandins, thromboxanes, prostacyclins) and leukotrienes etc. Mechanism of action of steroid and non-steroid anti-inflammatory drugs.", [211, 212]],
    [832, "32", "l", "Metabolism of triacylglycerols. Metabolism of phospholipids and sphingolipids. Lipidoses.", [213]],
    [833, "33", "l", "Function, transport and synthesis of cholesterol. Regulation.", [214, 215]],
    [834, "34", "l", "Cholesterol derivatives. Synthesis, transport and role of bile acids, steroid hormones and vitamin D3.", [218, 217, 219, 220, 221]],
    [835, "35", "l", "Role of different tissues and hormones in lipid metabolism. Role of adipose tissue as an endocrine gland - adipokines.", [222, 223, 224]],
    [836, "36", "l", "Biochemical features of the diseases related to lipid metabolism disorders - obesity, fatty liver diseases, atherosclerosis, hyperlipoproteinemias.", [216]],
    [837, "37", "n", "Digestion of proteins and absorption of amino acids. Dynamic state of proteins. Degradation of endogenous proteins. Overview of amino acid metabolism.", [1, 2]],
    [838, "38", "n", "Transamination. Transaminases. Role of pyridoxal cofactors. Deamination of amino acids – oxidative and non-oxidative deamination. Role of glutamate dehydrogenase and glutamate.", [3, 4]],
    [839, "39", "n", "Decarboxylation of the amino acids. Biogenic amines and their biological functions.", [5, 6]],
    [840, "40", "n", "Disposal of ammonia. Synthesis of urea. Formation of glutamine and its role. Disorders in the metabolism of ammonia.", [7, 8, 9]],
    [841, "41", "n", "Degradation of the carbon skeleton of amino acids. Glycogenic and ketogenic amino acids. Degradation of phenylalanine and tyrosine. Disorders in the degradation of amino acids.", [10]],
    [842, "42", "n", "Synthesis of biologically active substances derived from the amino acids tyrosine and tryptophan: catecholamines, thyroid hormone, melanin, serotonin, melatonin, NAD+.", [6, 5]],
    [847, "47", "n", "Porphyrins. Synthesis of porphyrins and heme. Disorders in the synthesis. Porphyrias.", [11, 12]],
    [848, "48", "n", "Degradation of hemoproteins. Iron metabolism. Movement of bile pigments in the body. Disorders, types of jaundice.", [13, 14, 15, 16]],
    [849, "49", "n", "Metabolism of purine nucleotides. Diseases.", [17, 18]],
    [850, "50", "n", "Metabolism of pyrimidine nucleotides. Diseases.", [19, 20]]
  ];
  var PW = [
    [901, 1, "Tricarboxylic acid cycle (Krebs cycle) - TCA", [603]],
    [902, 2, "Anaerobic glycolysis", [601]],
    [903, 3, "Glycolysis and oxidative decarboxylation of pyruvate", [601, 602]],
    [904, 4, "Gluconeogenesis (from pyruvate to glucose)", [605]],
    [905, 5, "Biosynthesis and catabolism of glycogen (glycogenogenesis and glycogenolysis)", [606, 607]],
    [906, 6, "Pentose phosphate pathway (PPP)", [604]],
    [907, 7, "Fructose metabolism", [608]],
    [908, 8, "Galactose metabolism – conversion of galactose to glucose-1-phosphate and glycogen", [608]],
    [909, 9, "β-oxidation of fatty acids (including activation of FA)", [301]],
    [910, 10, "Fatty acid biosynthesis (1st turn)", [303]],
    [911, 11, "Biosynthesis of cholesterol", [306]],
    [912, 12, "Catabolism of phenylalanine and tyrosine (major degradation pathway)", [101]],
    [913, 13, "Urea synthesis - Urea cycle (Ornithine cycle)", [102]],
    [914, 14, "Biosynthesis of pyrimidine nucleotides (UMP, CTP, deoxynucleotides, dTMP)", [103]],
    [915, 15, "Catabolism of purine nucleotides (AMP and GMP)", [104]],
    [916, 16, "Metabolism of porphyrins and heme", [105]]
  ];
  var newE = ESS.map(function (r) { return merge(r[0], r[1], r[2], r[3], r[4]); });

  // topics 43–45 had no colloquium essay: short complete versions
  var T = function (id, num, q, hook, parts, baby, oral) {
    var links = [], starts = [], sections = [];
    parts.forEach(function (pt) { starts.push([links.length, pt[0]]); pt[1].forEach(function (x) { links.push(x.replace(/→/g, "to")); });
      sections.push({ h: pt[0], atoms: pt[1].map(function (x) { var w = (x.toLowerCase().match(/[a-z0-9\-]{6,}/g) || []).slice(0, 2); return { tier: "pass", s: x, k: w.join("; "), src: "Syllabus " + num }; }) }); });
    var o = { id: id, num: num, topic: "n", lecture: "N" + num, day: 4, q: q, hook: hook, chain: links.join(" → "), parts: starts, sections: sections, baby: baby, oral: oral };
    ["SPICY", "CLEAN"].forEach(function (k) { if (W[k]) W[k][id] = sections.map(function (sc) { return sc.atoms.map(function (a) { return a.s; }).join(" "); }); });
    if (W.CALL_HINTS) W.CALL_HINTS[id] = sections.map(function () { return []; });
    if (W.SPICY_TITLES) W.SPICY_TITLES[id] = W.CLEAN_TITLES[id] = baby[0][0];
    return o;
  };
  newE.push(T(843, "43", "Synthesis of biologically active substances derived from the amino acids: creatine phosphate, role of the S-adenosylmethionine, folic acid and its derivatives for the transfer of one carbon groups (fragments) etc.",
    "Amino acids are also raw material for small but vital molecules: creatine (muscle energy reserve), SAM (the body's methyl donor) and the one-carbon units carried by folate.",
    [["Creatine and creatine phosphate", ["Creatine is made from glycine, arginine and methionine (SAM): kidney makes guanidinoacetate (arginine:glycine amidinotransferase), liver methylates it with SAM.", "Muscle creatine kinase makes creatine phosphate, the quick ATP reserve; creatine phosphate turns non-enzymatically into creatinine, excreted in urine and used to assess kidney function."]],
     ["S-adenosylmethionine", ["Methionine + ATP → SAM (methionine adenosyltransferase); SAM donates methyl groups (adrenaline, creatine, phosphatidylcholine, DNA methylation) and becomes S-adenosylhomocysteine → homocysteine.", "Homocysteine is remethylated to methionine (methionine synthase, B12 and N5-methyl-THF) or goes to cysteine via cystathionine (B6); high homocysteine is a vascular risk factor and occurs in B12, folate or B6 deficiency and homocystinuria."]],
     ["Folate and one-carbon units", ["Folic acid is reduced by dihydrofolate reductase to tetrahydrofolate (THF), which carries one-carbon units: N5-methyl, N5,N10-methylene, N10-formyl, N5,N10-methenyl, formimino.", "Sources: serine (serine hydroxymethyltransferase), glycine, histidine, formate; uses: purine synthesis (formyl), dTMP synthesis (methylene, thymidylate synthase), methionine regeneration (methyl).", "Folate or B12 deficiency → megaloblastic anaemia; methotrexate blocks DHFR; MTHFR variants raise homocysteine."]],
     ["Other derivatives", ["Glutathione (Glu, Cys, Gly) is the main antioxidant; nitric oxide comes from arginine; GABA from glutamate (PLP); histamine from histidine; polyamines from ornithine; carnitine from lysine and methionine; heme from glycine and succinyl-CoA."]]],
    [["Small but vital molecules", "Some amino acids are used to make tiny molecules with big jobs, not only proteins."], ["Creatine phosphate", "Made from three amino acids; muscles keep it as an instant ATP refill. Its waste, creatinine, tells doctors how well kidneys filter."], ["SAM, the methyl donor", "Methionine + ATP = SAM, which hands methyl groups to make adrenaline, creatine, phospholipids and to switch genes off on DNA. Leftover homocysteine is recycled with B12 and folate."], ["Folate's carbon delivery", "Folate (as THF) carries single carbons to build DNA bases. No folate or B12 = cells can't divide properly = megaloblastic anaemia."]],
    [["Creatine phosphate synthesis and role.", "Glycine + arginine (kidney) → guanidinoacetate → SAM methylation (liver) → creatine → creatine kinase in muscle → creatine phosphate; creatinine as marker."], ["Role of SAM and folate in one-carbon transfer.", "SAM cycle, homocysteine fate, THF forms and sources, uses in purine/dTMP synthesis, B12–folate link, deficiencies and drugs (methotrexate)."]]));
  newE.push(T(844, "44", "Relationship between tissues in amino acid metabolism and movement of the amino acids in the body. Influence of hormones on the protein and amino acid metabolism.",
    "Amino acids move between organs like goods between cities: muscle exports alanine and glutamine, liver turns them into glucose and urea, kidney uses glutamine to excrete acid, and hormones decide whether protein is built or broken.",
    [["Interorgan exchange", ["After a meal the liver takes up most amino acids except branched-chain ones (Leu, Ile, Val), which go to muscle.", "In fasting, muscle breaks protein and exports nitrogen mainly as alanine (glucose–alanine cycle) and glutamine.", "The liver uses alanine for gluconeogenesis and urea; the gut uses glutamine as fuel; the kidney uses glutamine to make NH4+ (acid excretion) and glucose."]],
     ["Hormonal regulation", ["Anabolic: insulin (amino acid uptake, protein synthesis, less breakdown), growth hormone and IGF-1, testosterone, thyroid hormones in normal amounts.", "Catabolic: cortisol (muscle proteolysis, induces gluconeogenic and transaminase enzymes), glucagon (liver uptake for gluconeogenesis and urea), adrenaline; excess thyroid hormone also breaks protein.", "Nitrogen balance: positive in growth, pregnancy, recovery; negative in starvation, diabetes, trauma, burns, infection and cancer cachexia."]]],
    [["Organs share amino acids", "Muscle is a protein bank. When you fast, it sends out alanine and glutamine; the liver turns them into glucose and urea, the kidney uses glutamine to remove acid."], ["Hormones decide build or break", "Insulin, growth hormone and testosterone build protein. Cortisol and glucagon break it down for glucose. More nitrogen in than out = positive balance (growth); more out = negative (illness, starvation)."]],
    [["Interorgan amino acid metabolism.", "Fed vs fasting flows, BCAA in muscle, alanine and glutamine as nitrogen carriers, roles of liver, gut, kidney, brain; nitrogen balance."], ["Hormonal influence on protein metabolism.", "Anabolic vs catabolic hormones with mechanisms; diabetes, stress and cachexia."]]));
  newE.push(T(845, "45", "Integration of metabolism: Relationship between carbohydrate, lipid and protein exchange. Key metabolites. Shuttle mechanisms. Exchange and conversion of carbohydrates, lipids and proteins in the body.",
    "Metabolism is one connected city map: three crossroads (glucose-6-phosphate, pyruvate, acetyl-CoA) link sugars, fats and amino acids, and shuttles carry molecules across the mitochondrial wall.",
    [["Key metabolites", ["Glucose-6-phosphate: crossroads of glycolysis, glycogen, PPP and gluconeogenesis.", "Pyruvate: to lactate, alanine, oxaloacetate (pyruvate carboxylase) or acetyl-CoA (PDH, irreversible).", "Acetyl-CoA: from glucose, fatty acids and ketogenic amino acids; to TCA cycle, fatty acids, cholesterol and ketone bodies.", "TCA intermediates (oxaloacetate, α-ketoglutarate, succinyl-CoA, fumarate) link to amino acids, heme and gluconeogenesis."]],
     ["Conversions between nutrients", ["Carbohydrates → fat easily (glycolysis → acetyl-CoA → citrate shuttle → fatty acids; glycerol-3-P from DHAP).", "Fatty acids cannot give net glucose (PDH irreversible) except glycerol and odd-chain propionyl-CoA.", "Glucogenic amino acids give glucose; ketogenic ones (Leu, Lys) give acetyl-CoA or ketone bodies; carbohydrate and TCA intermediates give non-essential amino acids."]],
     ["Shuttle mechanisms", ["Malate–aspartate and glycerol-3-phosphate shuttles carry cytosolic NADH electrons into mitochondria.", "Citrate shuttle exports acetyl-CoA for fatty acid synthesis; carnitine shuttle imports fatty acids for β-oxidation.", "Fed state (insulin): storage pathways on; fasting (glucagon, cortisol): glycogenolysis, gluconeogenesis, lipolysis, ketogenesis, protein breakdown."]]],
    [["Three crossroads", "Glucose-6-phosphate, pyruvate and acetyl-CoA are the main junctions where sugar, fat and protein pathways meet."], ["What can become what", "Sugar easily becomes fat. Fat (fatty acids) can't become glucose. Many amino acids can become glucose or fat."], ["Shuttles", "The mitochondrial membrane is a wall; shuttles carry NADH electrons, acetyl-CoA (as citrate) and fatty acids (with carnitine) across."]],
    [["Integration of carbohydrate, lipid and protein metabolism.", "Key metabolites with their fates, possible and impossible conversions with reasons, glucogenic vs ketogenic amino acids, shuttles, organ roles and fed/fasting hormonal switch."]]));
  var newP = PW.map(function (r) { var o = merge(r[0], r[1], "p", r[2], r[3], "pathway"); o.lecture = "Exam pathways"; return o; });
  // fructose / galactose: keep the matching lane only
  newP.forEach(function (p) {
    if (p.id === 907 && p.map) p.map = p.map.slice(0, 1);
    if (p.id === 908 && p.map) p.map = p.map.slice(1, 2);
    // remove formulas everywhere in maps
    (p.map || []).forEach(function (lane) { (lane.rows || []).forEach(function (r) { if (r && r.f) delete r.f; }); });
  });

  // keep: finals packs' essays (topics 1–25, 46, 51–78); replace everything else
  if (W.COURSE) W.COURSE.essays = [];
  if (W.LIPIDS) { W.LIPIDS.essays = []; W.LIPIDS.pathways = []; }
  if (W.PATHWAYS) W.PATHWAYS.items = [];
  (W.ESSAY_PACKS || []).forEach(function (p) { p.pathways = []; });
  W.TOPIC_PACKS = W.TOPIC_PACKS || [];
  W.TOPIC_PACKS.push({ key: "p", name: "Exam pathways", short: "Pathways", pre: "P", word: "Pathway", ppre: "Pathway ", pword: "Pathway", order: 50 });
  W.ESSAY_PACKS = W.ESSAY_PACKS || [];
  W.ESSAY_PACKS.push({ topic: "p", lectures: { "Exam pathways": "The 16 exam pathways" }, essays: newE, pathways: newP });
  W.EXAM_FORMAT = "MCQ stop-test, then 2 essays + 1 pathway";
})();
