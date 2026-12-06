/*
  Lecture pictures, named professional-rapport notes, and essay ↔ pathway links.
  Pictures are slides from the department's own lectures, chosen only where a picture explains
  more than words (structures/formulas, graphs, schemes). Each is tied to one part of the chapter.
  Made by Ibad Siddiqui.
*/
(function () {
  "use strict";
  var I = "img/f/";
  // [file, caption, part index (0-based)]
  var PICS = {
    401: [["pe1_9.jpg", "Glucose and fructose: open chain (Fischer) → ring (Haworth). Watch the anomeric carbon's OH go up (β) or down (α).", 1]],
    402: [["pe2_5.jpg", "Non-polar aliphatic amino acids: the R group is just carbon and hydrogen (Gly, Ala, Val, Leu, Ile, Met, Pro).", 1],
          ["pe2_6.jpg", "Aromatic amino acids: Phe and Trp (non-polar), Tyr (polar, has an OH).", 1],
          ["pe2_7.jpg", "Polar uncharged: Ser, Thr (OH), Cys (SH), Asn, Gln (amide).", 1],
          ["pe2_8.jpg", "Charged: acidic Asp, Glu (extra COOH); basic Lys, Arg, His (extra N).", 1]],
    403: [["pe2_38.jpg", "All the forces holding a protein's shape in one picture: hydrophobic, H-bond, disulfide bridge, ionic bond.", 0],
          ["pe2_55.jpg", "Quaternary structure: haemoglobin is 4 chains working as a team (HbA 2α2β, HbF 2α2γ).", 1]],
    404: [["pe3_5.jpg", "Serum electrophoresis: the 5 bands (albumin, α1, α2, β, γ) and the density curve.", 1]],
    405: [["pe5_8.jpg", "The enzyme lowers the energy hill (ΔG‡): same start, same end, just an easier path.", 0],
          ["pe5_33.jpg", "Lock-and-key (Fischer) vs induced fit (Koshland).", 3],
          ["pe5_26.jpg", "LDH isoenzymes: 2 subunit types (M, H) make 5 tetramers; that's why LDH1 points to the heart.", 3]],
    406: [["pe6_8.jpg", "Michaelis–Menten curve: Vmax is the ceiling, Km is [S] at half of it.", 1],
          ["pe6_13.jpg", "Lineweaver–Burk: 1/v vs 1/[S] gives a straight line; y-intercept 1/Vmax, x-intercept −1/Km.", 3]],
    407: [["pe7_14.jpg", "The three reversible inhibitors side by side: where they bind and what more substrate does.", 1]],
    408: [["pe8_7.jpg", "Feedback inhibition (end product stops the first enzyme) and feed-forward activation.", 1],
          ["pe8_18.jpg", "Allosteric enzymes give an S-shaped (sigmoid) curve, not a hyperbola.", 3],
          ["pe8_29.jpg", "Phosphorylation switch: PKA turns glycogen synthase off, PP1 turns it back on.", 3]],
    409: [["pe9_15.jpg", "Myocardial infarction: CK rises first and falls first, LDH rises last and stays longest.", 2]],
    410: [["pe9_25.jpg", "The block scheme: E4 is broken → P not made, feedback lost, everything before piles up.", 1]],
    411: [["pe10_3.jpg", "B1 thiamine: pyrimidine + thiazole joined by CH₂. TPP adds pyrophosphate.", 0],
          ["pe10_6.jpg", "B2: riboflavin and FAD (flavin + ribitol + ADP).", 1],
          ["pe10_11.jpg", "B3: nicotinic acid and NAD⁺; the ring carbon that takes the hydride is circled.", 1],
          ["pe10_35.jpg", "B5 pantothenic acid: pantoic acid + β-alanine.", 1],
          ["pe10_14.jpg", "B6: pyridoxol, pyridoxal, pyridoxamine, and the cofactor pyridoxal-5′-phosphate.", 2],
          ["pe10_18.jpg", "Biotin → biocytin (bound to lysine) → carboxy-biocytin carrying CO₂.", 2],
          ["pe10_19.jpg", "Folic acid: pteridine + PABA + glutamate.", 3],
          ["pe10_30.jpg", "B12: corrin ring with cobalt; its two cofactor jobs.", 3],
          ["pe10_37.jpg", "Vitamin C (ascorbic acid).", 4],
          ["pe10_38.jpg", "Why scurvy happens: prolyl hydroxylase (Fe²⁺, vitamin C) turns proline into hydroxyproline in collagen.", 4]],
    412: [["pe11_24.jpg", "Vitamin D: skin (UV) → liver (25-OH) → kidney (1,25-(OH)₂, calcitriol).", 1],
          ["pe11_40.jpg", "Vitamin K cycle: γ-carboxylase makes Gla on clotting factors; warfarin (VKA) blocks the epoxide reductase.", 3]],
    413: [["be12_62.jpg", "ATP sits in the middle: high-energy compounds charge it, other reactions spend it; creatine phosphate is the reserve.", 2]],
    414: [["be13_32.jpg", "Redox potential table: electrons flow from the more negative couple (NADH) to the more positive (O₂).", 2]],
    415: [["be14_42.jpg", "The respiratory chain in one picture: I and II feed Q, then III → cyt c → IV → O₂.", 1],
          ["be14_70.jpg", "ATP synthase: a rotary motor, F₀ in the membrane and F₁ in the matrix.", 2],
          ["be14_87.jpg", "How cytosolic NADH gets in: glycerophosphate shuttle (left) and malate–aspartate shuttle (right).", 3]],
    416: [["be15_8.jpg", "Brown fat: thermogenin (UCP1) lets protons back without ATP synthase, so the energy becomes heat.", 0]],
    501: [["c17_4.jpg", "The three phases: nutrients → building blocks → acetyl-CoA → Krebs cycle and respiratory chain → ATP, CO₂, H₂O, urea.", 0]],
    502: [["c18_5.jpg", "The cycle by carbon count: 2C + 4C → 6C → 5C → 4C, with each CO₂ and each 2H marked.", 1]],
    503: [["c19_16.jpg", "Absorption: SGLT1 (Na⁺ + glucose/galactose) and GLUT5 (fructose) on the gut side, GLUT2 out to blood, Na⁺/K⁺-ATPase keeping Na⁺ low.", 2]],
    504: [["c20_64.jpg", "Where the ATP of one glucose comes from (this slide uses the glycerol-phosphate shuttle total, 36; with the malate–aspartate shuttle it's 38).", 3]],
    505: [["c21_24.jpg", "Why red cells need the PPP: G6PD makes NADPH → glutathione reductase keeps GSH → glutathione peroxidase destroys H₂O₂.", 3]],
    506: [["c22_8.jpg", "Fructose in the liver: fructokinase → fructose-1-P → aldolase B → trioses, entering below PFK-1.", 0], ["c22_19.jpg", "Galactose in the liver: galactokinase → GALT (the block in galactosaemia) → glucose-1-P; the epimerase recycles UDP-glucose.", 2]],
    507: [["c23_6.jpg", "Cori cycle: muscle makes lactate (2 ATP), liver turns it back to glucose (costs 6 ATP).", 2]],
    508: [["c24_10.jpg", "Debranching: transferase moves 3 residues, α-1,6-glucosidase frees the last glucose.", 2], ["c24_42.jpg", "The hormone cascade: adrenaline/glucagon → cAMP → PKA → phosphorylase kinase → phosphorylase a.", 3]],
    509: [["c25_26.jpg", "What insulin does (top) and what happens when it's low (bottom) in muscle, fat and liver.", 1]],
    510: [["c46_9.jpg", "The symptoms you'll be asked to explain: polyuria, polydipsia, Kussmaul breathing, acetone breath, weight loss.", 3]],
    601: [["c20_8.jpg", "All 10 steps of glycolysis with structures and ΔG values.", 0]],
    603: [["c18_10.jpg", "The Krebs cycle with every formula, enzyme and cofactor — the version to draw in the exam.", 0]],
    604: [["c21_13.jpg", "Non-oxidative phase: transketolase and transaldolase swap carbons (C5 + C5 → C7 + C3 → C4 + C6).", 1]],
    607: [["c24_10.jpg", "Debranching enzyme in two moves.", 0]],
    608: [["c22_8.jpg", "Fructose metabolism overview.", 0], ["c22_19.jpg", "Galactose metabolism overview with the GALT block.", 1]],
    417: [["be16_18.jpg", "Where ROS come from in mitochondria: complexes I and III leak electrons to O₂ → superoxide → SOD → H₂O₂.", 1]]
  };

  // [teacher, why it links to them, a line you can say]
  var VL = "Prof. Tatyana Vlaykova (lecturer; research: COPD and asthma genetics, proteases/antiproteases, oxidative stress, GST and other xenobiotic-metabolising enzymes, cancer markers)";
  var TA = "Assoc. Prof. Tanya Tacheva (colloquia; research with Prof. Vlaykova on COPD, asthma, MMPs and inflammation markers)";
  var AL = "Asst. Prof. Elina Aleksandrova (practical classes; expects formulas, cofactors, metabolite and enzyme names; co-author on MMP-8 in asthma)";
  var ZH = "Prof. Zhivko Zhelev (gave the bioenergetics lectures)";
  var RAP = {
    401: [[VL, "Alloproteins and SNPs (this topic)", "Alloproteins explain why people differ in disease risk; for example α1-antitrypsin variants and GST null genotypes change susceptibility to COPD."]],
    402: [[VL, "Biologically important peptides: glutathione", "Glutathione is the main cellular antioxidant and the substrate of glutathione-S-transferases, so it links amino acids to detoxification and to oxidative stress in smokers' lungs."]],
    403: [[TA, "Fibrous proteins (collagen, elastin) and their breakdown", "Fibrous proteins like elastin and collagen are degraded by matrix metalloproteinases; that breakdown is part of emphysema in COPD."]],
    404: [[VL, "Conjugated and plasma proteins: α1-antitrypsin, ceruloplasmin", "α1-Antitrypsin deficiency leaves neutrophil elastase unopposed → early emphysema; ceruloplasmin is a copper protein that rises as an acute-phase protein."], [AL, "Electrophoresis (a practical-class method)", "Be able to draw the five bands and say which proteins are in each."]],
    418: [[VL, "Membrane transport: ABC pumps", "ABC transporters and glutathione-S-transferases both help tumour cells resist chemotherapy by pumping out or conjugating drugs."]],
    405: [[VL, "Isoenzymes and alloenzymes", "Alloenzymes are population variants of one enzyme, like GSTP1 Ile105Val, which has been studied as a colorectal cancer risk factor."]],
    406: [[AL, "Units of enzyme activity (measured in practicals)", "Define IU and katal precisely, and say activity is measured at saturating substrate, optimal pH and 37 °C."]],
    407: [[VL, "Competitive inhibitors as drugs", "5-Fluorouracil inhibits thymidylate synthase, the only de novo source of thymidylate for DNA, which is why it's an anticancer drug."]],
    408: [[TA, "Proteolytic activation of zymogens", "Matrix metalloproteinases are secreted as pro-enzymes, activated by cleavage and held back by TIMPs; the imbalance drives tissue damage in COPD and asthma."]],
    409: [[TA, "Enzymes as biomarkers", "Beyond organ damage, serum enzymes are used as biomarkers, e.g. MMP-3 and MMP-8 levels have been studied in asthma."], [AL, "Diagnostic enzymes (practical)", "Know the MI timeline and the De Ritis ratio."]],
    410: [[VL, "Enzymopathies (she taught this lecture)", "Use her scheme: a block gives deficiency of product, loss of feedback and accumulation; give one example for each."]],
    411: [[VL, "Folate and B12", "The MTHFR 677C>T variant lowers MTHFR activity and raises homocysteine; it has been studied as a risk factor in COPD."], [AL, "Vitamin seminar", "Write the formula of the free and cofactor form for each vitamin."]],
    412: [[VL, "Vitamin E as an antioxidant", "Vitamin E stops lipid peroxidation; malondialdehyde (MDA) is the marker of that damage, measured in patients with cancer and COPD."]],
    413: [[ZH, "Bioenergetics basics", "Use his 'two engines' picture: the heart and a car engine both burn fuel with O₂ to CO₂ and H₂O, releasing energy; the body captures part of it as ATP."]],
    414: [[ZH, "Redox systems", "Electrons flow from the couple with the more negative redox potential (NAD⁺/NADH) to the more positive (O₂/H₂O), and the free energy released is ΔG = −nFΔE."]],
    415: [[ZH, "ATP synthase", "Describe ATP synthase as he does: a molecular motor, a natural electrochemical turbine with a rotor and stator."], [VL, "ROS from the chain", "Complexes I and III leak electrons and form superoxide, the main source of mitochondrial oxidative stress."]],
    416: [[ZH, "Thermogenesis", "Brown fat uncouples with thermogenin (UCP1): protons return without ATP synthase, so energy becomes heat."], [VL, "Cytochrome P450 and phase II", "P450 does phase I biotransformation; phase II conjugation by glutathione-S-transferases (GSTM1, GSTT1, GSTP1) finishes detoxification, and null GST genotypes increase risk in smokers."]],
    501: [[TA, "Regulation of metabolism", "Hormonal dysregulation is the common thread of metabolic disease: in obesity and type 2 diabetes insulin no longer switches the body from release to storage."]],
    502: [[VL, "TCA cycle in cancer", "Mutations of TCA enzymes (succinate dehydrogenase, fumarase) are found in some tumours, so the cycle isn't just energy: it's also linked to cancer biology."]],
    503: [[AL, "Digestion (practical classes)", "Be ready to name each digestive enzyme with its bond and activator (salivary amylase needs Cl⁻) and the transporter for each monosaccharide."]],
    504: [[VL, "Glycolysis in tumours", "Tumour cells keep high glycolysis even with oxygen (Warburg effect); that's why serum LDH is a prognostic marker, for example in metastatic melanoma, and why FDG-PET finds tumours."]],
    505: [[VL, "NADPH and antioxidant defence", "The PPP supplies NADPH to keep glutathione reduced: it protects red cells and the lungs of smokers against oxidants, and tumour cells use it to resist oxidative stress and drugs; glutathione is also the substrate of the GST enzymes."]],
    506: [[TA, "Fructose and metabolic disorders", "Hepatic fructose bypasses PFK-1, so a high-fructose diet drives fatty acid and triglyceride synthesis; fructose loading is used to model metabolic syndrome and insulin resistance."]],
    507: [[TA, "Gluconeogenesis in obesity and type 2 diabetes", "In insulin resistance the liver keeps making glucose even after meals because insulin can't repress PEPCK and glucose-6-phosphatase; metformin works partly by lowering hepatic gluconeogenesis."]],
    508: [[AL, "Glycogen pathways (written with formulas)", "Write glycogenesis and glycogenolysis with structures, UDP-glucose, the enzymes and PLP for phosphorylase, then the cAMP cascade."]],
    509: [[VL, "Stress and blood glucose", "Psycho-emotional stress raises adrenaline and cortisol, which raise blood glucose and triglycerides and increase lipid peroxidation: stress is a risk factor for metabolic syndrome."]],
    510: [[VL, "Glycation and oxidative stress", "Hyperglycaemia makes advanced glycation end-products (AGEs) and oxidised LDL, which act through receptors like RAGE and LOX-1 and drive oxidative stress and inflammation; these are studied as biomarkers in chronic diseases including COPD."], [TA, "Obesity and insulin resistance", "Adipose tissue in obesity releases inflammatory signals and less adiponectin, causing insulin resistance: the link between obesity and type 2 diabetes."]],
    417: [[VL, "Oxidative stress and antioxidant enzymes", "Cu/Zn-SOD (cytosol) and Mn-SOD (mitochondria), catalase and GPx are the enzymatic defence; MDA and total antioxidant capacity are used as oxidative-stress markers, e.g. in COPD and cancer."]]
  };

  // essay id → [[pathway id, how it helps]]
  var PWH = {
    501: [[603, "The Krebs cycle is stage 3 of metabolism."]],
    502: [[603, "This essay is the Krebs cycle explained; the pathway adds the formulas."], [602, "PDH feeds the cycle with acetyl-CoA."]],
    504: [[601, "Every step of glycolysis is the pathway."], [602, "Oxidative decarboxylation of pyruvate is part of this essay."]],
    505: [[604, "This essay is the PPP explained; the pathway adds the formulas."]],
    506: [[608, "Fructose and galactose entry is the pathway."]],
    507: [[605, "The bypass reactions are the pathway."]],
    508: [[606, "Glycogenesis with formulas."], [607, "Glycogenolysis with formulas."]],
    509: [[605, "Fasting relies on gluconeogenesis…"], [607, "…and glycogenolysis."]],
    3: [[101, "Tyrosine aminotransferase (PLP) is step 2 of the Phe/Tyr pathway."], [102, "AST supplies the aspartate that enters the urea cycle."]],
    4: [[102, "Glutamate dehydrogenase releases the NH₃ that carbamoyl-phosphate synthetase I uses."]],
    6: [[101, "Catecholamines branch off tyrosine; phenylalanine hydroxylase and BH4 are shared."]],
    7: [[102, "Ammonia is what the urea cycle disposes of."]],
    8: [[102, "Glutamine carries NH₃ to the liver for the urea cycle."]],
    9: [[102, "Explains fumarate and aspartate in the urea cycle (the Krebs–urea bicycle)."]],
    10: [[101, "Every disease here is a broken enzyme of the Phe/Tyr pathway (PKU, tyrosinaemia, alkaptonuria)."]],
    11: [[105, "Regulation of ALA synthase, the first step of heme synthesis."]],
    12: [[105, "Each porphyria is a block at one step of heme synthesis."]],
    13: [[105, "Iron is inserted at the last step (ferrochelatase)."]],
    18: [[104, "Gout and xanthine oxidase sit at the end of purine catabolism."]],
    19: [[103, "dTMP synthesis (thymidylate synthase, ribonucleotide reductase) ends the pyrimidine pathway."]],
    20: [[103, "Orotic aciduria is a block in UMP synthesis."]],
    205: [[301, "Activation and the carnitine shuttle are the first steps of β-oxidation."]],
    206: [[301, "Carnitine and MCAD defects are blocks in β-oxidation."], [302, "Propionyl-CoA and methylmalonyl-CoA defects are in odd-chain oxidation."]],
    207: [[304, "Ketosis = ketogenesis running fast."], [305, "Ketolysis is the other half."]],
    208: [[303, "Citrate shuttle and NADPH feed fatty acid synthesis."]],
    209: [[303, "Acetyl-CoA carboxylase is the first, regulated step of fatty acid synthesis."]],
    210: [[303, "Fatty acid synthase carries out every step after malonyl-CoA."]],
    213: [[301, "Lipolysis releases the fatty acids that β-oxidation burns."]],
    214: [[306, "HMG-CoA reductase regulation is the key step of cholesterol synthesis."]],
    215: [[306, "Cellular cholesterol from LDL represses cholesterol synthesis (SREBP)."]],
    217: [[307, "Bile acid synthesis is the main way cholesterol leaves the body."]],
    218: [[307, "This essay is the bile acid pathway explained in words."]],
    224: [[301, "Liver does β-oxidation…"], [303, "…fatty acid synthesis…"], [304, "…ketogenesis…"], [306, "…cholesterol synthesis…"], [308, "…and TAG synthesis."]]
  };

  var pwsExtra = [];
  var all = [].concat((window.COURSE && window.COURSE.essays) || [], (window.LIPIDS && window.LIPIDS.essays) || []);
  (window.ESSAY_PACKS || []).forEach(function (p) { all = all.concat(p.essays || []); pwsExtra = pwsExtra.concat(p.pathways || []); });
  var pws = [].concat((window.PATHWAYS && window.PATHWAYS.items) || [], (window.LIPIDS && window.LIPIDS.pathways) || [], pwsExtra);
  var byId = {}; all.concat(pws).forEach(function (e) { byId[e.id] = e; });
  Object.keys(PICS).forEach(function (id) { if (byId[id]) byId[id].pics = PICS[id].map(function (p) { return [I + p[0], p[1], p[2]]; }); });
  Object.keys(RAP).forEach(function (id) { if (byId[id]) byId[id].rapport = RAP[id]; });
  Object.keys(PWH).forEach(function (id) {
    var e = byId[id]; if (!e) return;
    e.pwHelp = PWH[id];
    PWH[id].forEach(function (h) { var p = byId[h[0]]; if (p) { (p.helpedBy = p.helpedBy || []).push([+id, h[1]]); } });
  });
})();
