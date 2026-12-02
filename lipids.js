/*
  Lipids pack for Essay Jar: Colloquium 4 (Lipid metabolism), 24 essay questions + 8 metabolic pathways.
  Source: "Questions for Colloquium 4 (Lipid Metabolism)", "Metabolic pathways – Colloquium 4" and lectures 26–36.
  Made by Ibad Siddiqui.

  Same format as essays.js / pathways.js. Each item has topic "l" so the app can show N-compounds and Lipids apart.
  CH([[part label, [chain links...]], ...]) builds the chain and the part start points (used by Learn, Build and On call).
*/
(function () {
  "use strict";
  var P = function (s, k, src, note) { return { tier: "pass", s: s, k: k, src: src, note: note }; };
  var B = function (s, k, src, note) { return { tier: "boost", s: s, k: k, src: src, note: note }; };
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

  // keyword alternatives people actually type
  var CII = "apoc ii|apo c ii|apocii|apoc2|apo c2|c ii|cii";
  var CIII = "apoc iii|apo c iii|apociii|apoc3|apo c3|c iii|ciii";
  var AE = "apoe|apo e";
  var B48 = "apob 48|apo b 48|apob48|b 48|b48";
  var B100 = "apob 100|apo b 100|apob100|b 100|b100";
  var AI = "apoa i|apo a i|apoai|apoa1|apo a1|a i|a1";
  var LDLR = "ldl receptor|ldlr|ldl r|ldl receptors";
  var LPL = "lipoprotein lipase|lpl";
  var HSL = "hormone sensitive lipase|hsl|hormone sensitive";
  var ACC = "acetyl coa carboxylase|acc";
  var HMGR = "hmg coa reductase|hmgr|hmg reductase";
  var CPT1 = "carnitine palmitoyltransferase i|carnitine palmitoyl transferase i|cpt i|cpt1|cpt 1|cpti";
  var MALO = "malonyl coa|malonyl";
  var SRC = "Pathways list";

  var essays = [];
  var pathways = [];

  /* ---------------------------------------------------------------- L1 */
  essays.push(X({
    id: 201, num: 1, topic: "l", lecture: "L26", day: 1,
    q: "Digestion and resorption of lipids - function of enzymes and bile acids; transport of dietary lipids to tissues – structure and metabolism of chylomicrons.",
    draw: "Gut lumen (TAG → lipase + colipase, bile acids emulsify → 2-MAG + 2 FFA) → mixed micelle → enterocyte (re-esterified to TAG + apoB-48 → chylomicron) → lymph → blood (HDL gives apoC-II, apoE) → LPL on capillaries (FFA into muscle/adipose) → remnant → liver via apoE.",
    hook: "Fat is too big and too oily to get in. Bile acids are the soap that breaks it into tiny droplets, pancreatic lipase (with its wingman colipase) snips the outer two fatty acids off, and micelles ferry the bits into the gut cell. Inside, they are glued back into TAG and packed into a huge boat, the chylomicron, with an apoB-48 flag. It sails out through the lymph, HDL hands it apoC-II, and lipoprotein lipase unloads the fat into muscle and adipose. The empty remnant goes to the liver.",
    links: "Lipoprotein enzymes in L3, apoproteins in L4, bile acids in L18, TAG breakdown in L13.",
    sections: [
      S("Digestion",
        P("Dietary lipids are mainly TAG; a minor part is digested in the mouth and stomach by lingual and gastric lipase (TAG with short and medium chains, 12 C or fewer), important in infants.", "lingual|tongue|gastric lipase; infant|short|medium", "L26"),
        P("Bile acids emulsify the fat into small droplets, so lipase has a large surface to work on.", "bile; emulsif", "L26, L34"),
        P("Pancreatic lipase with its activator colipase (activated by trypsin) works at pH 6–8, reached by bicarbonate (HCO₃⁻) from bile and pancreatic juice.", "pancreatic lipase; colipase", "L26"),
        P("Lipase hydrolyses the ester bonds at positions 1 and 3: TAG → 2-monoacylglycerol + 2 free fatty acids.", "monoacylglycerol|2 mag|mag; position|1 and 3|fatty acid", "L26"),
        P("Pancreatic phospholipase A₂ hydrolyses phospholipids; cholesterol esterase hydrolyses cholesterol esters.", "phospholipase a2|pla2|phospholipase; esterase", "L26")
      ),
      S("Absorption",
        P("The products and bile acids form mixed micelles, which carry them to the brush border of the enterocytes.", "micelle", "L26"),
        B("Short- and medium-chain fatty acids pass straight into portal blood.", "portal; short|medium", "L26"),
        B("Bile acids are reabsorbed in the ileum and return to the liver (enterohepatic circulation).", "ileum|enterohepatic", "L34")
      ),
      S("Chylomicrons: structure",
        P("In the enterocyte fatty acids are activated to acyl-CoA and re-esterified with 2-monoacylglycerol back to TAG (monoacylglycerol acyltransferase).", "re esterif|reesterif|resynthes|monoacylglycerol acyltransferase|acyltransferase", "L32, L35"),
        P("TAG, cholesterol esters and phospholipids are packed with apoB-48 into chylomicrons.", B48, "L27"),
        P("Chylomicrons: largest, lowest-density lipoproteins, about 85–88% TAG and 1–2% protein; core of TAG and cholesterol esters, surface of phospholipids, free cholesterol and apoproteins.", "triacylglycerol|tag|triglycerid; core|surface|lowest density|largest|85", "L27"),
        B("apoB-48 is made from the apoB-100 gene by RNA editing (C → U gives a stop codon) and lacks the LDL-receptor binding domain.", "rna editing|editing", "L27")
      ),
      S("Chylomicrons: metabolism",
        P("Nascent chylomicrons go into the lymph (lacteals) and reach the blood through the thoracic duct, bypassing the liver.", "lymph|lacteal|thoracic", "L27"),
        P("In blood HDL gives them apoC-II and apoE, making mature chylomicrons.", "hdl; " + CII + "|" + AE, "L27"),
        P("Lipoprotein lipase on the capillary endothelium of muscle and adipose tissue, activated by apoC-II, hydrolyses their TAG into free fatty acids and glycerol.", LPL, "L27"),
        P("The fatty acids enter muscle (energy) and adipose tissue (storage as TAG).", "adipose; muscle|energy|storage", "L27"),
        P("The chylomicron remnant, rich in cholesterol esters, is taken up by the liver through apoE (remnant receptor / LRP and LDL receptor).", "remnant; " + AE + "|liver", "L27, L33")
      )
    ]
  }, CH([
    ["Digestion", [
      "dietary lipids are mainly TAG, plus phospholipids and cholesterol esters",
      "a small part is digested in the mouth and stomach by lingual and gastric lipase, which prefer short and medium chains (12 C or fewer), important in infants",
      "the main digestion is in the small intestine",
      "bile acids emulsify the fat into tiny droplets, giving lipase a large surface",
      "bicarbonate from bile and pancreatic juice neutralises the acid chyme to pH 6–8, the optimum of pancreatic lipase",
      "pancreatic lipase, with its activator colipase (switched on by trypsin), cuts the ester bonds at positions 1 and 3",
      "TAG becomes 2-monoacylglycerol and 2 free fatty acids",
      "phospholipase A2 cuts phospholipids into lysophospholipid and fatty acid",
      "cholesterol esterase cuts cholesterol esters into free cholesterol and fatty acid"
    ]],
    ["Absorption", [
      "the products join bile acids in mixed micelles",
      "micelles carry them to the brush border of the enterocyte",
      "fatty acids, 2-monoacylglycerol, cholesterol and fat-soluble vitamins enter the cell",
      "short and medium-chain fatty acids go straight into portal blood",
      "bile acids stay behind and are reabsorbed in the ileum (enterohepatic circulation)"
    ]],
    ["Chylomicrons: structure", [
      "inside the enterocyte fatty acids are activated to acyl-CoA",
      "monoacylglycerol acyltransferase re-esterifies them with 2-monoacylglycerol back into TAG",
      "TAG, cholesterol esters and phospholipids are packed with apoB-48 into chylomicrons",
      "chylomicron: the largest and lowest-density lipoprotein, 85–88% TAG and only 1–2% protein",
      "non-polar core of TAG and cholesterol esters, surface of phospholipids, free cholesterol and apoproteins",
      "apoB-48 comes from the apoB-100 gene by RNA editing and has no LDL-receptor binding domain"
    ]],
    ["Chylomicrons: metabolism", [
      "nascent chylomicrons leave through the lymph (lacteals) and enter blood via the thoracic duct, bypassing the liver",
      "in blood HDL gives them apoC-II and apoE, so they become mature chylomicrons",
      "lipoprotein lipase on the capillary walls of muscle and adipose tissue, activated by apoC-II, hydrolyses their TAG",
      "free fatty acids enter muscle for energy and adipose tissue for storage, glycerol goes to the liver",
      "apoC-II goes back to HDL",
      "what is left is the chylomicron remnant, rich in cholesterol esters",
      "the liver takes up the remnant through apoE binding to the remnant receptor (LRP) and LDL receptor",
      "so chylomicrons deliver dietary TAG to tissues and dietary cholesterol to the liver"
    ]]
  ])));

  /* ---------------------------------------------------------------- L2 */
  essays.push(X({
    id: 202, num: 2, topic: "l", lecture: "L27", day: 2,
    q: "Structure, role and metabolism of VLDL, LDL and HDL.",
    draw: "Liver → VLDL (TAG, apoB-100, gets C-II + E from HDL) → LPL → IDL → hepatic lipase → LDL (cholesterol esters, apoB-100) → LDL receptor on cells and liver. HDL: nascent discoidal (apoA-I) from liver/intestine → ABCA1 takes cell cholesterol → LCAT esterifies → HDL3 → HDL2 → liver (SR-B1), CETP swaps CE ↔ TAG.",
    hook: "The liver ships its own fat in VLDL trucks. Lipoprotein lipase unloads the TAG; the shrinking truck becomes IDL, then LDL, a cholesterol-only van with an apoB-100 key that fits the LDL receptor: the 'bad' cholesterol delivering to cells. HDL is the garbage truck going the other way: it starts empty and flat, sucks cholesterol off cells, LCAT seals it into esters so it fattens into a sphere, and it brings it home to the liver: the 'good' cholesterol.",
    links: "Chylomicrons in L1, enzymes in L3, apoproteins in L4, LDL receptor in L15, atherosclerosis in L16.",
    sections: [
      S("Structure (general)",
        P("Lipoproteins: spherical particles with a non-polar core (TAG, cholesterol esters) and a polar surface (phospholipids, free cholesterol, apoproteins), held together non-covalently.", "core; surface|shell|phospholipid", "L27"),
        P("Classified by density: the more lipid relative to protein, the larger and lighter (chylomicrons < VLDL < IDL < LDL < HDL).", "density", "L27")
      ),
      S("VLDL and IDL",
        P("VLDL is made in the liver; transports endogenous TAG (50–55% TAG) to tissues; main apo is apoB-100.", "vldl; endogenous|liver; " + B100, "L27"),
        P("In blood VLDL takes apoC-II and apoE from HDL; LPL hydrolyses its TAG.", LPL + "; " + CII, "L27"),
        P("VLDL becomes IDL; part of IDL is taken by the liver (apoE), the rest is turned into LDL by hepatic lipase.", "idl; hepatic lipase|liver", "L27")
      ),
      S("LDL",
        P("LDL: mostly cholesterol esters (37–48%), single apoB-100; carries cholesterol from the liver to peripheral tissues.", "ldl; cholesterol; peripheral|tissue|cells", "L27, L33"),
        P("Taken up by the LDL receptor (recognises apoB-100) by endocytosis.", LDLR, "L33"),
        P("“Bad” β-cholesterol, the sclerogenic fraction: high LDL → atherosclerosis.", "bad|sclerogenic|atherogen|atheroscler", "L27")
      ),
      S("HDL",
        P("HDL: made by the liver and intestine as nascent, discoidal pre-β HDL (phospholipids + apoA-I).", "hdl; discoid|nascent|pre beta|pre b; " + AI + "|liver", "L27"),
        P("Collects free cholesterol from cell membranes (ABCA1) and other lipoproteins: reverse cholesterol transport to the liver.", "reverse; cholesterol transport|liver", "L27, L33"),
        P("LCAT (activated by apoA-I) esterifies the cholesterol, the esters move to the core: HDL3 → spherical HDL2.", "lcat", "L27"),
        P("HDL delivers cholesterol to the liver (SR-B1 receptor) and gives cholesterol esters to VLDL/LDL via CETP; it is also the store of apoC-II and apoE.", "liver; cetp|sr b1|scavenger|apoc|apoe|store", "L27"),
        P("“Good” α-cholesterol, antisclerogenic: high HDL protects.", "good|antisclerogen|anti sclerogen|protect", "L27")
      )
    ]
  }, CH([
    ["Structure (general)", [
      "lipids don't dissolve in plasma, so they travel as lipoproteins",
      "spherical particles: non-polar core of TAG and cholesterol esters",
      "polar surface of phospholipids, free cholesterol and apoproteins, all held non-covalently",
      "classified by density: more lipid means bigger and lighter, so chylomicrons, VLDL, IDL, LDL, HDL"
    ]],
    ["VLDL and IDL", [
      "VLDL is made in the liver from TAG the liver synthesised (endogenous TAG)",
      "50–55% TAG, main apoprotein apoB-100",
      "in blood HDL gives VLDL apoC-II and apoE",
      "lipoprotein lipase on the capillaries of muscle and adipose tissue, activated by apoC-II, hydrolyses its TAG",
      "VLDL shrinks into IDL",
      "some IDL is taken by the liver through apoE, the rest is trimmed by hepatic lipase"
    ]],
    ["LDL", [
      "IDL becomes LDL: mostly cholesterol esters, only apoB-100 left",
      "role: carries cholesterol from the liver to peripheral tissues",
      "cells take it up by the LDL receptor, which recognises apoB-100, by endocytosis",
      "LDL cholesterol is the bad β-cholesterol, the sclerogenic fraction: too much leads to atherosclerosis"
    ]],
    ["HDL", [
      "HDL is made by the liver and intestine as nascent discoidal pre-β HDL: phospholipids plus apoA-I",
      "it collects free cholesterol from cell membranes through the ABCA1 transporter",
      "LCAT, activated by apoA-I, esterifies the cholesterol using lecithin",
      "the esters move to the core, the disc turns into spherical HDL3 and then larger HDL2",
      "HDL brings the cholesterol to the liver through the SR-B1 receptor: reverse cholesterol transport",
      "CETP swaps HDL cholesterol esters for TAG from VLDL and LDL",
      "HDL also stores apoC-II and apoE and lends them to chylomicrons and VLDL",
      "HDL cholesterol is the good α-cholesterol, antisclerogenic"
    ]]
  ])));

  /* ---------------------------------------------------------------- L3 */
  essays.push(X({
    id: 203, num: 3, topic: "l", lecture: "L27", day: 2,
    q: "Enzymes involved in metabolizing of lipoprotein complexes - types, function, regulation.",
    draw: "Four boxes: LPL (capillary wall, heparan sulfate; TAG of chylomicrons + VLDL; + apoC-II, insulin; − apoC-III, apoA-II) · hepatic lipase (liver sinusoids; remnants, IDL → LDL, HDL) · LCAT (plasma, from liver; cholesterol + lecithin → CE + lysolecithin; + apoA-I) · CETP (apoD; CE from HDL ↔ TAG to HDL).",
    hook: "Four workers run the lipoprotein port. LPL is the dock crane on the capillary walls: it unloads TAG from chylomicron and VLDL ships, but only when apoC-II shows the pass and insulin is boss; apoC-III blocks it. Hepatic lipase is the liver's own crane for the leftovers (remnants, IDL, HDL). LCAT is the packer on HDL: it staples a fatty acid from lecithin onto cholesterol, so it can be stored in the core, and only works when apoA-I says go. CETP is the swap trader: cholesterol esters out of HDL, TAG in.",
    links: "Chylomicrons in L1, VLDL/LDL/HDL in L2, apoproteins in L4.",
    sections: [
      S("Lipoprotein lipase (LPL)",
        P("On the capillary walls, anchored to the endothelium by heparan sulfate; in heart, adipose tissue, muscle, lung, lactating mammary gland; not active in adult liver.", "capillar|endothel|heparan", "L27"),
        P("Hydrolyses the TAG of chylomicrons and VLDL into fatty acids and glycerol.", "chylomicron; vldl", "L27"),
        P("Activated by apoC-II (cofactor); inhibited by apoC-III and apoA-II.", CII + "; " + CIII + "|inhibit", "L27"),
        P("Synthesis, secretion and activation stimulated by insulin.", "insulin", "L27")
      ),
      S("Hepatic lipase",
        P("Bound to the sinusoidal surface of liver cells, released by heparin.", "hepatic lipase; liver|sinusoid", "L27"),
        P("Does not act readily on chylomicrons or VLDL; important for chylomicron remnants, IDL → LDL and HDL metabolism.", "remnant|idl|hdl", "L27"),
        B("apoA-II increases its activity.", "a ii|aii|apoa ii", "L27")
      ),
      S("LCAT",
        P("Lecithin:cholesterol acyltransferase: plasma enzyme made in the liver, acting on HDL.", "lcat|lecithin cholesterol acyltransferase", "L27"),
        P("Cholesterol + phosphatidylcholine (lecithin) → cholesterol ester + lysolecithin.", "lysolecithin|ester", "L27"),
        P("Activated by apoA-I (and apoC-I); inhibited by apoA-II.", AI, "L27"),
        B("Makes the cholesterol esters move to the core: discoidal HDL becomes spherical, keeps the gradient for reverse transport.", "spherical|core|reverse", "L27")
      ),
      S("CETP and others",
        P("CETP (cholesterol ester transfer protein, apoD): transfers cholesterol esters from HDL to LDL/VLDL and TAG back to HDL.", "cetp|transfer protein", "L27"),
        B("Hormone-sensitive lipase in adipocytes is the intracellular lipase (not on lipoproteins), activated by glucagon/adrenaline, inhibited by insulin.", HSL, "L32"),
        B("ACAT esterifies cholesterol inside cells for storage.", "acat", "L33")
      )
    ]
  }, CH([
    ["Lipoprotein lipase", [
      "lipoprotein lipase (LPL) sits on the walls of blood capillaries, anchored to the endothelium by heparan sulfate",
      "found in heart, adipose tissue, muscle, lung, lactating mammary gland, not active in adult liver",
      "function: hydrolyses the TAG in chylomicrons and VLDL into free fatty acids and glycerol",
      "regulation: apoC-II is its required activator",
      "apoC-III and apoA-II inhibit it",
      "insulin stimulates its synthesis, secretion and activity, so fat is stored after a meal"
    ]],
    ["Hepatic lipase", [
      "hepatic lipase is bound to the sinusoidal surface of liver cells and released by heparin",
      "it barely touches chylomicrons or VLDL",
      "it works on chylomicron remnants, turns IDL into LDL and remodels HDL",
      "apoA-II increases its activity"
    ]],
    ["LCAT", [
      "LCAT (lecithin:cholesterol acyltransferase) is a plasma enzyme made in the liver",
      "it moves a fatty acid from lecithin onto cholesterol on HDL",
      "cholesterol plus lecithin gives cholesterol ester plus lysolecithin",
      "activated by apoA-I (also apoC-I), inhibited by apoA-II",
      "the esters sink into the core, discoidal HDL becomes spherical and can take more cholesterol"
    ]],
    ["CETP and others", [
      "CETP (apoD) moves cholesterol esters from HDL to LDL and VLDL",
      "and moves TAG back from them to HDL",
      "inside adipocytes the lipase is hormone-sensitive lipase: on with glucagon and adrenaline, off with insulin",
      "inside cells ACAT esterifies cholesterol for storage"
    ]]
  ])));

  /* ---------------------------------------------------------------- L4 */
  essays.push(X({
    id: 204, num: 4, topic: "l", lecture: "L27", day: 3,
    q: "Types of apolipoproteins and their functions",
    draw: "Table: apo → where → job. A-I (HDL, activates LCAT) · A-II (HDL, ↑ hepatic lipase, ↓ LCAT, ↓ LPL) · A-IV (chylomicrons) · B-48 (chylomicrons, structural, RNA editing) · B-100 (VLDL/IDL/LDL, binds LDL receptor) · C-I (activates LCAT) · C-II (activates LPL) · C-III (inhibits LPL) · D (CETP) · E (remnants, VLDL, IDL, HDL; binds LDL/apoE receptors; E4 → Alzheimer's).",
    hook: "Apoproteins are the ID badges on the lipoprotein boats. B-48 is the chylomicron's hull, B-100 the hull of VLDL and LDL and the key to the LDL receptor. C-II is the pass that turns on the LPL crane, C-III the stop sign. A-I is HDL's badge and switches on LCAT. E is the address label that lets the liver catch remnants; carry E4 and Alzheimer's comes knocking. D is the swap trader CETP.",
    links: "Chylomicrons in L1, lipoproteins in L2, enzymes in L3, LDL receptor in L15.",
    sections: [
      S("General",
        P("Apolipoproteins: proteins on the lipoprotein surface; roles: structure, activators/inhibitors of enzymes, ligands for receptors.", "structur; activat|enzyme|cofactor; receptor|ligand", "L27")
      ),
      S("apoA",
        P("apoA-I: major protein of HDL (also chylomicrons); activates LCAT; ligand of HDL.", AI + "; lcat", "L27"),
        P("apoA-II: mainly HDL; increases hepatic lipase activity, inhibits LCAT (and LPL).", "a ii|aii|apoa ii|apoa2|a2", "L27"),
        B("apoA-IV: made in intestine, in chylomicrons, moves to HDL.", "a iv|aiv|apoa iv|apoa4", "L27")
      ),
      S("apoB",
        P("apoB-48: only in chylomicrons; made from the apoB-100 gene by RNA editing in the intestine; lacks the LDL-receptor binding domain; remnants bind liver receptors.", B48 + "; chylomicron", "L27"),
        P("apoB-100: VLDL, IDL and the only apo of LDL; binds the LDL receptor; one of the longest human proteins.", B100 + "; " + LDLR + "|ldl", "L27")
      ),
      S("apoC, apoD, apoE",
        P("apoC-I activates LCAT.", "c i|ci|apoc i|apoc1", "L27"),
        P("apoC-II activates lipoprotein lipase.", CII + "; " + LPL, "L27"),
        P("apoC-III inhibits lipoprotein lipase.", CIII, "L27"),
        P("apoD (in HDL) acts as cholesterol ester transfer protein (CETP).", "apod|apo d|cetp", "L27"),
        P("apoE: in chylomicron remnants, VLDL, IDL, HDL; binds the LDL receptor and apoE (remnant) receptors in the liver.", AE + "; receptor|remnant", "L27"),
        B("apoE alleles E2, E3, E4; E4 is associated with late-onset Alzheimer's disease.", "e4|alzheimer", "L27")
      )
    ]
  }, CH([
    ["General", [
      "apolipoproteins sit on the surface of lipoproteins",
      "three jobs: structure, switching enzymes on or off, and binding receptors"
    ]],
    ["apoA", [
      "apoA-I is the main protein of HDL, also in chylomicrons",
      "apoA-I activates LCAT and is the ligand of HDL",
      "apoA-II is mainly in HDL: it increases hepatic lipase and inhibits LCAT",
      "apoA-IV is made in the intestine, rides on chylomicrons and moves to HDL"
    ]],
    ["apoB", [
      "apoB-48 is found only in chylomicrons",
      "it comes from the apoB-100 gene by RNA editing in the intestine (C to U makes a stop codon)",
      "so it lacks the LDL-receptor binding domain",
      "apoB-100 is in VLDL and IDL and is the only apoprotein of LDL",
      "apoB-100 binds the LDL receptor, one of the longest proteins in humans"
    ]],
    ["apoC, apoD, apoE", [
      "apoC-I activates LCAT",
      "apoC-II activates lipoprotein lipase",
      "apoC-III inhibits lipoprotein lipase",
      "apoD in HDL works as the cholesterol ester transfer protein (CETP)",
      "apoE is on chylomicron remnants, VLDL, IDL and HDL",
      "apoE binds the LDL receptor and the apoE (remnant) receptors in the liver",
      "apoE has alleles E2, E3 and E4, and E4 is linked to late-onset Alzheimer's disease"
    ]]
  ])));

  /* ---------------------------------------------------------------- L5 */
  essays.push(X({
    id: 205, num: 5, topic: "l", lecture: "L28", day: 3,
    q: "Activation of fatty acids and transport to the mitochondrial matrix - carnitine shuttle. Regulation.",
    draw: "Cytosol: FA + ATP + CoA → acyl-CoA + AMP + PPi (acyl-CoA synthetase, outer membrane) → CPT I (outer membrane, − malonyl-CoA) → acylcarnitine → carnitine–acylcarnitine translocase (inner membrane) → CPT II (inner) → acyl-CoA in matrix → β-oxidation; carnitine goes back.",
    hook: "A fatty acid can't enter the mitochondrial club as it is. First it buys a CoA ticket with ATP, paying two high-energy bonds (ATP → AMP + PPi). At the outer door CPT I swaps the CoA for a carnitine wristband, the translocase walks it through the inner membrane, and CPT II gives it back its CoA inside. The bouncer at CPT I is malonyl-CoA: when you're busy making fat, he blocks the door so you don't burn what you just built.",
    links: "Next comes β-oxidation (pathway 1); malonyl-CoA from L9; diseases in L6.",
    sections: [
      S("Activation",
        P("Before oxidation fatty acids are activated to acyl-CoA (thioester, high-energy bond) by acyl-CoA synthetase (thiokinase).", "acyl coa; synthetase|thiokinase", "L28"),
        P("FA + ATP + CoA-SH → acyl-CoA + AMP + PPi; PPi is hydrolysed, so 2 high-energy bonds are used.", "amp; ppi|pyrophosphate|2 high energy|two", "L28"),
        P("The enzymes are on the outer mitochondrial membrane, ER and peroxisomes; different ones for different chain lengths.", "outer mitochondrial membrane|outer membrane", "L28")
      ),
      S("Carnitine shuttle",
        P("Long-chain acyl-CoA cannot cross the inner mitochondrial membrane; it crosses as acylcarnitine.", "inner; acylcarnitine|carnitine", "L28"),
        P("CPT I (carnitine palmitoyltransferase I, outer membrane): acyl-CoA + carnitine → acylcarnitine + CoA.", CPT1, "L28"),
        P("Carnitine–acylcarnitine translocase carries acylcarnitine in and carnitine out across the inner membrane.", "translocase", "L28"),
        P("CPT II (inner membrane) turns acylcarnitine back into acyl-CoA in the matrix; carnitine returns.", "cpt ii|cpt2|cpt 2|carnitine palmitoyltransferase ii|palmitoyltransferase 2", "L28"),
        B("Carnitine (β-hydroxy-γ-trimethylaminobutyrate) is made in liver and kidney from lysine and methionine; mostly in skeletal muscle.", "lysine|methionine", "L28"),
        B("Short- and medium-chain fatty acids enter the matrix without carnitine.", "short|medium", "L28")
      ),
      S("Regulation",
        P("CPT I is the regulatory (rate-limiting) step of β-oxidation.", "regulat|rate limiting; " + CPT1, "L28"),
        P("Malonyl-CoA, the first intermediate of fatty acid synthesis, allosterically inhibits CPT I, so synthesis and oxidation don't run together.", MALO, "L28"),
        P("After feeding (insulin) malonyl-CoA is high and CPT I is inhibited; in fasting/starvation (glucagon) malonyl-CoA falls and CPT I is active.", "insulin|fed|feeding; glucagon|fasting|starvation", "L28, L29")
      )
    ]
  }, CH([
    ["Activation", [
      "fatty acids must be activated before they can be oxidised",
      "acyl-CoA synthetase (thiokinase) on the outer mitochondrial membrane, ER and peroxisomes",
      "fatty acid plus ATP plus CoA-SH gives acyl-CoA plus AMP plus PPi",
      "pyrophosphate is then hydrolysed, so two high-energy bonds are spent",
      "acyl-CoA has a high-energy thioester bond, the active fatty acid"
    ]],
    ["Carnitine shuttle", [
      "long-chain acyl-CoA cannot cross the inner mitochondrial membrane",
      "CPT I on the outer membrane swaps CoA for carnitine: acyl-CoA becomes acylcarnitine",
      "carnitine–acylcarnitine translocase carries acylcarnitine in and carnitine out",
      "CPT II on the inner membrane swaps carnitine back for CoA: acyl-CoA in the matrix",
      "carnitine goes back out for the next round",
      "carnitine is made in liver and kidney from lysine and methionine, mostly stored in muscle",
      "short and medium chains don't need carnitine"
    ]],
    ["Regulation", [
      "CPT I is the regulatory step of β-oxidation",
      "malonyl-CoA, the first intermediate of fatty acid synthesis, allosterically inhibits CPT I",
      "after a meal insulin raises malonyl-CoA, CPT I is off, fat is stored not burned",
      "in fasting and starvation glucagon lowers malonyl-CoA, CPT I is on, β-oxidation and ketogenesis run"
    ]]
  ])));

  /* ---------------------------------------------------------------- L6 */
  essays.push(X({
    id: 206, num: 6, topic: "l", lecture: "L28", day: 4,
    q: "Disorders in the activation and oxidation of fatty acids - diseases.",
    draw: "The route (FA → acyl-CoA → CPT I → translocase → CPT II → β-oxidation → acetyl-CoA → ketones / ATP) with a red X at each block: carnitine deficiency, CPT I (liver), CPT II (muscle), MCAD, odd-chain (B12 → methylmalonic aciduria), peroxisomes (very long chains). Common result: hypoketotic hypoglycemia.",
    hook: "Block the fat-burning line anywhere and the body runs out of fuel when fasting: low sugar with no ketones to rescue it. No carnitine wristbands (newborns, dialysis): weak, cramping muscles and low sugar. CPT I broken in the liver: low sugar, no ketones. CPT II broken in muscle: pain and brown urine (myoglobin) after a workout. MCAD, the most common: vomiting, sleepiness, coma, odd dicarboxylic acids in urine. No B12: odd chains stall at methylmalonyl-CoA.",
    links: "Activation and shuttle in L5, odd-chain pathway 2, ketones in L7.",
    sections: [
      S("Why it matters",
        P("Fatty acid oxidation supplies energy in fasting and ATP for gluconeogenesis and acetyl-CoA for ketogenesis; a block gives hypoketotic (non-ketotic) hypoglycemia.", "hypoglyc; ketotic|ketone|ketogenesis", "L28")
      ),
      S("Carnitine and CPT",
        P("Carnitine deficiency (newborns, especially preterm; haemodialysis; organic acidurias): episodic hypoglycemia, muscle cramps, severe muscle weakness, even death.", "carnitine deficien; muscle|weakness|cramp", "L28"),
        P("Hepatic CPT I deficiency: decreased fatty acid oxidation in liver → hypoglycemia (no ATP for gluconeogenesis), decreased ketogenesis.", "cpt i|cpt1|cpt 1|palmitoyltransferase i; liver|hepatic", "L28"),
        P("Muscle CPT II deficiency: recurrent muscle pain, fatigue and myoglobinuria after intensive exercise.", "cpt ii|cpt2|cpt 2|palmitoyltransferase ii; myoglobin", "L28")
      ),
      S("Acyl-CoA dehydrogenases",
        P("Deficiency of acyl-CoA dehydrogenases: non-ketotic hypoglycemia, coma, fatty liver.", "acyl coa dehydrogenase; coma|fatty liver", "L28"),
        P("MCAD (medium-chain acyl-CoA dehydrogenase) deficiency is the most common: vomiting, lethargy, coma; urine full of medium-chain dicarboxylic acids and their glycine and carnitine esters.", "mcad|medium chain; dicarboxylic", "L28")
      ),
      S("Other disorders",
        P("Odd-chain fatty acids: propionyl-CoA → succinyl-CoA needs vitamin B12 (methylmalonyl-CoA mutase); B12 deficiency → methylmalonic aciduria with pernicious anemia.", "b12|cobalamin; methylmalon", "L28"),
        B("Very-long-chain fatty acids (C20–22) are shortened in peroxisomes (H₂O₂, no ATP); peroxisomal defects make them pile up (e.g. Zellweger syndrome, adrenoleukodystrophy).", "peroxisom; very long", "L28"),
        B("Unsaturated fatty acids need extra enzymes: enoyl-CoA isomerase and 2,4-dienoyl-CoA reductase (NADPH).", "isomerase|dienoyl", "L28")
      )
    ]
  }, CH([
    ["Why it matters", [
      "in fasting the liver and muscle live on fatty acid oxidation",
      "it gives ATP for gluconeogenesis and acetyl-CoA for ketone bodies",
      "so any block gives hypoketotic (non-ketotic) hypoglycemia when fasting"
    ]],
    ["Carnitine and CPT", [
      "carnitine deficiency in newborns (especially preterm), haemodialysis and organic acidurias",
      "fatty acids can't get into mitochondria: episodic hypoglycemia, muscle cramps, severe muscle weakness, even death",
      "hepatic CPT I deficiency: the liver can't oxidise fatty acids",
      "no ATP for gluconeogenesis, so hypoglycemia, and decreased ketogenesis",
      "muscle CPT II deficiency: recurrent muscle pain and fatigue",
      "myoglobinuria after intensive exercise"
    ]],
    ["Acyl-CoA dehydrogenases", [
      "acyl-CoA dehydrogenases are three isoenzymes (long, medium, short chain), flavoproteins with FAD",
      "their deficiency gives non-ketotic hypoglycemia, coma and fatty liver",
      "MCAD (medium-chain acyl-CoA dehydrogenase) deficiency is the most common",
      "vomiting, lethargy and often coma",
      "urine full of medium-chain dicarboxylic acids and their glycine and carnitine esters"
    ]],
    ["Other disorders", [
      "odd-chain fatty acids end as propionyl-CoA, turned into succinyl-CoA",
      "methylmalonyl-CoA mutase needs vitamin B12",
      "B12 deficiency gives methylmalonic aciduria together with pernicious anemia",
      "very long chains (C20–22) are first shortened in peroxisomes, making H2O2 and no ATP",
      "unsaturated fatty acids need enoyl-CoA isomerase and 2,4-dienoyl-CoA reductase with NADPH"
    ]]
  ])));

  /* ---------------------------------------------------------------- L7 */
  essays.push(X({
    id: 207, num: 7, topic: "l", lecture: "L29", day: 4,
    q: "Ketosis and ketoacidosis.",
    draw: "High glucagon/insulin → HSL on → FFA → liver β-oxidation (CPT I free) → acetyl-CoA (oxaloacetate used for gluconeogenesis) → acetoacetate, β-hydroxybutyrate, acetone → blood (ketonemia) → urine (ketonuria) = ketosis → acids use up buffers, lose Na⁺/K⁺ → pH falls = ketoacidosis. Starvation (mild) vs type 1 diabetes (severe, up to 20 mmol/l, coma; treat with insulin).",
    hook: "In starvation or diabetes the hormones flip: glucagon high, insulin low. Fat pours out of adipose, the liver burns it so fast that acetyl-CoA can't all go into Krebs (oxaloacetate is busy making glucose), so the liver bottles the excess as ketone bodies. A little is fuel for brain and muscle: ketosis. Too much and these acids eat up the blood's buffers, Na⁺ and K⁺ leak into urine, pH drops: ketoacidosis, the fruity-breath diabetic coma that insulin fixes.",
    links: "Ketogenesis and ketolysis are pathways 4 and 5; CPT I regulation in L5; hormone-sensitive lipase in L13.",
    sections: [
      S("Ketone bodies",
        P("Ketone bodies: acetoacetate, β-hydroxybutyrate and acetone; made in liver mitochondria from acetyl-CoA from β-oxidation.", "acetoacetate; hydroxybutyrate; acetone", "L29"),
        P("The liver cannot use them (lacks the activating enzyme); heart, skeletal muscle, kidney cortex, gut mucosa and the brain (in starvation) use them as fuel.", "liver; brain|muscle|heart|peripheral", "L29"),
        P("Normal blood level below 2 mmol/l (about 0.05), urine below 1 mg/day.", "2 mmol|mmol", "L29")
      ),
      S("Why ketogenesis rises",
        P("High glucagon/insulin ratio (starvation, diabetes) activates hormone-sensitive lipase → more FFA reach the liver.", "glucagon; insulin; " + HSL + "|lipolysis|ffa|fatty acid", "L29"),
        P("Malonyl-CoA falls (ACC inactive), so CPT I is not inhibited → more β-oxidation.", MALO + "|" + CPT1, "L29"),
        P("Oxaloacetate is used for gluconeogenesis and NADH inhibits citrate synthase, so acetyl-CoA can't enter the Krebs cycle and goes to ketogenesis.", "oxaloacetate|citrate synthase|krebs|citric acid cycle; gluconeogen", "L29")
      ),
      S("Ketosis",
        P("Ketonemia (blood) + ketonuria (urine) = ketosis: more ketone bodies made by the liver than used by peripheral tissues.", "ketonemia|ketonaemia; ketonuria", "L29"),
        B("Above about 12 mmol/l the peripheral tissues are saturated and can't oxidise more.", "12 mmol|saturat", "L29"),
        B("Acetone is formed by spontaneous decarboxylation of acetoacetate, can't be used and is exhaled (fruity breath).", "exhale|breath", "L29")
      ),
      S("Ketoacidosis",
        P("Acetoacetate and β-hydroxybutyrate are fairly strong acids; neutralised by cations (Na⁺) and lost in urine with Na⁺ and K⁺.", "acid; sodium|na|potassium|cation|buffer", "L29"),
        P("Prolonged high levels exhaust the blood buffers → pH falls → ketoacidosis, a type of metabolic acidosis.", "metabolic acidosis|ph", "L29"),
        P("Severity is judged by ketone bodies in blood, not urine.", "blood; not urine|severity", "L29"),
        P("Starvation: mild, physiological ketoacidosis (ketones stimulate some insulin secretion, which limits lipolysis).", "starvation|fasting; physiolog|mild", "L29"),
        P("Diabetic ketoacidosis (type 1): severe, ketones up to 20 mmol/l and FFA 3–4 mmol/l; can be lethal (6–10%), diabetic coma; treated with insulin.", "diabet; insulin; coma|lethal|20", "L29")
      )
    ]
  }, CH([
    ["Ketone bodies", [
      "ketone bodies are acetoacetate, β-hydroxybutyrate and acetone",
      "made in liver mitochondria from acetyl-CoA that comes from β-oxidation",
      "the liver can't use them, it lacks the activating enzyme",
      "heart, skeletal muscle, kidney cortex, gut mucosa and the brain in starvation burn them",
      "normally blood ketones are under 2 mmol/l and urine has under 1 mg a day"
    ]],
    ["Why ketogenesis rises", [
      "in starvation and diabetes the glucagon/insulin ratio is high",
      "hormone-sensitive lipase is phosphorylated and active, so adipose TAG is broken down and FFA flood the blood",
      "the liver takes about 30% of the FFA passing through",
      "acetyl-CoA carboxylase is off, malonyl-CoA falls, CPT I is free, so β-oxidation runs fast",
      "oxaloacetate is pulled into gluconeogenesis and NADH inhibits citrate synthase",
      "acetyl-CoA can't enter the Krebs cycle, so it is turned into ketone bodies"
    ]],
    ["Ketosis", [
      "ketone bodies in blood is ketonemia, in urine is ketonuria",
      "together they are ketosis: the liver makes more than the tissues can use",
      "above about 12 mmol/l the peripheral tissues are saturated",
      "acetone forms by spontaneous decarboxylation of acetoacetate and is exhaled, fruity breath"
    ]],
    ["Ketoacidosis", [
      "acetoacetate and β-hydroxybutyrate are fairly strong acids",
      "they are neutralised by cations, mainly Na+, and Na+ and K+ are lost in the urine",
      "when levels stay high the blood buffers run out and pH falls",
      "that is ketoacidosis, a type of metabolic acidosis",
      "severity is judged by ketones in blood, not in urine",
      "starvation gives a mild, physiological ketoacidosis, because ketones trigger some insulin that limits lipolysis",
      "diabetic ketoacidosis in type 1 diabetes is severe: ketones up to 20 mmol/l, FFA 3–4 mmol/l",
      "it can end in diabetic coma and death (6–10%), the treatment is insulin"
    ]]
  ])));

  /* ---------------------------------------------------------------- L8 */
  essays.push(X({
    id: 208, num: 8, topic: "l", lecture: "L30", day: 5,
    q: "Export of Acetyl-CoA from mitochondria for fatty acid synthesis - citrate shuttle. Sources of NADPH.",
    draw: "Mitochondrion: acetyl-CoA + oxaloacetate → citrate (citrate synthase) → citrate transporter → cytosol: citrate + ATP + CoA → acetyl-CoA + oxaloacetate (ATP-citrate lyase) → OAA + NADH → malate (malate DH) → malate + NADP⁺ → pyruvate + CO₂ + NADPH (malic enzyme) → pyruvate back into mitochondria → pyruvate carboxylase → OAA. NADPH: PPP, malic enzyme, cytosolic isocitrate DH.",
    hook: "Acetyl-CoA is made inside the mitochondria but fat is built in the cytosol, and acetyl-CoA has no passport. So it hides inside citrate (joined to oxaloacetate), crosses the border, and ATP-citrate lyase breaks it out again. The oxaloacetate gets home the long way: turned into malate, then malic enzyme turns malate into pyruvate and pays a bonus NADPH, exactly what fat synthesis needs. More NADPH comes from the pentose phosphate pathway and cytosolic isocitrate dehydrogenase.",
    links: "ACC regulation in L9, fatty acid synthase in L10, synthesis pathway 3.",
    sections: [
      S("Why a shuttle",
        P("Acetyl-CoA is formed in mitochondria (pyruvate dehydrogenase, amino acids, β-oxidation) but fatty acids are made in the cytosol; the inner membrane is impermeable to acetyl-CoA.", "mitochondri; cytosol|cytoplasm; impermeab|cannot cross|can t cross", "L30")
      ),
      S("Citrate shuttle",
        P("In the matrix acetyl-CoA + oxaloacetate → citrate (citrate synthase).", "citrate synthase", "L30"),
        P("Citrate leaves through the citrate transporter (tricarboxylate carrier) of the inner membrane.", "citrate; transporter|carrier", "L30"),
        P("In the cytosol ATP-citrate lyase: citrate + ATP + CoA → acetyl-CoA + oxaloacetate + ADP + Pi.", "citrate lyase|atp citrate lyase|acly", "L30"),
        P("Oxaloacetate + NADH → malate (cytosolic malate dehydrogenase).", "malate dehydrogenase|malate", "L30"),
        P("Malate + NADP⁺ → pyruvate + CO₂ + NADPH (malic enzyme); pyruvate returns to the mitochondria and pyruvate carboxylase makes oxaloacetate again.", "malic enzyme|malate enzyme; pyruvate", "L30"),
        B("Export costs 1 ATP per acetyl-CoA (8 ATP for the 8 acetyl-CoA of palmitate).", "1 atp|8 atp|one atp", "L30")
      ),
      S("Sources of NADPH",
        P("Fatty acid synthesis uses NADPH as reductant: 14 NADPH per palmitate (2 per cycle).", "nadph; 14|reduc", "L30"),
        P("Pentose phosphate pathway (oxidative phase: glucose-6-phosphate and 6-phosphogluconate dehydrogenases): the main source.", "pentose phosphate|ppp|glucose 6 phosphate dehydrogenase", "L30"),
        P("Malic enzyme: oxidative decarboxylation of malate to pyruvate in the cytosol.", "malic enzyme|malate enzyme", "L30"),
        P("Cytosolic isocitrate dehydrogenase (NADP⁺-dependent isoenzyme): isocitrate → α-ketoglutarate.", "isocitrate dehydrogenase|isocitrate", "L30")
      )
    ]
  }, CH([
    ["Why a shuttle", [
      "fatty acids are made in the cytosol from acetyl-CoA",
      "acetyl-CoA is made in mitochondria by pyruvate dehydrogenase, from amino acids and β-oxidation",
      "the inner mitochondrial membrane is impermeable to acetyl-CoA, so it needs a shuttle"
    ]],
    ["Citrate shuttle", [
      "in the matrix citrate synthase joins acetyl-CoA and oxaloacetate into citrate",
      "citrate leaves through the citrate transporter of the inner membrane",
      "in the cytosol ATP-citrate lyase splits citrate using ATP and CoA",
      "giving back acetyl-CoA for fatty acid synthesis and oxaloacetate",
      "cytosolic malate dehydrogenase reduces oxaloacetate with NADH to malate",
      "malic enzyme decarboxylates malate to pyruvate and makes NADPH",
      "pyruvate goes back into the mitochondria and pyruvate carboxylase makes oxaloacetate again",
      "each acetyl-CoA exported costs 1 ATP, so 8 ATP for palmitate"
    ]],
    ["Sources of NADPH", [
      "fatty acid synthase uses NADPH, 2 per cycle, 14 for one palmitate",
      "main source: the pentose phosphate pathway, its oxidative phase (glucose-6-phosphate dehydrogenase and 6-phosphogluconate dehydrogenase)",
      "second: malic enzyme in the cytosol, malate to pyruvate",
      "third: the cytosolic NADP-dependent isocitrate dehydrogenase, isocitrate to α-ketoglutarate"
    ]]
  ])));

  /* ---------------------------------------------------------------- L9 */
  essays.push(X({
    id: 209, num: 9, topic: "l", lecture: "L30", day: 5,
    q: "Regulation of acetyl-CoA carboxylase.",
    draw: "ACC: acetyl-CoA + CO₂ + ATP → malonyl-CoA (biotin). Allosteric: citrate + (polymer, active) / palmitoyl-CoA − (monomer, inactive). Covalent: glucagon, adrenaline → cAMP → PKA and AMPK phosphorylate → less active; insulin → protein phosphatase → dephosphorylated, active. Long-term: insulin, thyroid hormones, carbohydrate diet induce the gene; fasting, fat diet, diabetes repress it.",
    hook: "ACC is the gatekeeper of fat making. Citrate (lots of fuel around) glues its units into a long active chain; palmitoyl-CoA, the finished product, breaks it back into lazy monomers. Glucagon and adrenaline (via PKA) and AMPK (low energy) slap a phosphate on it to switch it off; insulin's phosphatase takes the phosphate off. In the long run, sugary food, insulin and thyroid hormones build more ACC; fasting and diabetes build less.",
    links: "Malonyl-CoA blocks CPT I (L5). Citrate shuttle in L8, fatty acid synthase in L10.",
    sections: [
      S("The enzyme",
        P("Acetyl-CoA carboxylase catalyses the committed, rate-limiting step of fatty acid synthesis: acetyl-CoA + CO₂ (HCO₃⁻) + ATP → malonyl-CoA.", ACC + "; " + MALO, "L30"),
        P("Biotin-containing enzyme (biotin carboxylase, biotin-carboxyl carrier protein, transcarboxylase domains) with 10–20 identical subunits and an allosteric site.", "biotin", "L30")
      ),
      S("Allosteric regulation",
        P("Citrate activates: shifts the enzyme to the active polymeric (filament) form.", "citrate; polymer|activat", "L30"),
        P("Palmitoyl-CoA (long-chain acyl-CoA, the end product) inhibits: shifts it to the inactive monomer form.", "palmitoyl coa|acyl coa; monomer|inhibit", "L30")
      ),
      S("Covalent modification",
        P("Phosphorylated ACC is less active; dephosphorylated ACC is more active.", "phosphorylat; dephosphorylat", "L30"),
        P("Glucagon and adrenaline inhibit ACC through cAMP-dependent protein kinase A (PKA).", "glucagon|adrenaline|epinephrine; pka|camp|protein kinase", "L30"),
        P("AMP-activated protein kinase (AMPK, activated by AMPKK) phosphorylates and inhibits ACC when energy is low.", "ampk|amp activated", "L30"),
        P("Insulin activates ACC through an insulin-stimulated protein phosphatase.", "insulin; phosphatase", "L30"),
        B("Unphosphorylated ACC binds citrate with high affinity (active at low citrate) and is inhibited only by high acyl-CoA; phosphorylated ACC needs high citrate and is inhibited by low acyl-CoA.", "affinity", "L30")
      ),
      S("Long-term regulation",
        P("Adaptive enzyme: its gene is induced by a carbohydrate-rich, well-fed state, insulin and thyroid hormones.", "induc; insulin|thyroid|carbohydrate", "L30"),
        P("Repressed in starvation, a fat-rich diet and diabetes.", "starvation|fasting|fat rich|diabetes", "L30"),
        B("In adipocytes ChREBP (carbohydrate response element-binding protein) induces ACC1 and other lipogenic genes; SREBP-1 has a minor role.", "chrebp|srebp", "L30")
      )
    ]
  }, CH([
    ["The enzyme", [
      "acetyl-CoA carboxylase catalyses the committed step of fatty acid synthesis",
      "acetyl-CoA plus CO2 (as HCO3-) plus ATP gives malonyl-CoA",
      "it contains biotin and is built of 10–20 identical subunits with an allosteric site",
      "because it is the committed step it is regulated on three levels"
    ]],
    ["Allosteric regulation", [
      "citrate activates it, shifting the units into the active polymer",
      "palmitoyl-CoA, the end product, inhibits it, shifting it to the inactive monomer"
    ]],
    ["Covalent modification", [
      "phosphorylated ACC is the less active form, dephosphorylated is the more active form",
      "glucagon and adrenaline raise cAMP, protein kinase A phosphorylates and inhibits ACC",
      "AMP-activated protein kinase (AMPK) phosphorylates it when energy is low",
      "insulin activates a protein phosphatase that dephosphorylates and activates ACC",
      "the dephosphorylated enzyme binds citrate with high affinity, the phosphorylated one needs much more citrate"
    ]],
    ["Long-term regulation", [
      "ACC is an adaptive enzyme: its gene is induced in the well-fed state on a carbohydrate-rich diet",
      "insulin and thyroid hormones induce it",
      "starvation, a fat-rich diet and diabetes repress it",
      "in adipocytes ChREBP switches on ACC1 and the other lipogenic genes"
    ]]
  ])));

  /* ---------------------------------------------------------------- L10 */
  essays.push(X({
    id: 210, num: 10, topic: "l", lecture: "L30", day: 6,
    q: "Multienzyme complex for the synthesis of fatty acids (Fatty acid synthase) - structure, enzyme domains, prosthetic group, functional units.",
    draw: "Two identical subunits head-to-tail. Each: 7 enzyme domains + ACP with 4'-phosphopantetheine (–SH). Functional unit = ACP-SH of one subunit + Cys-SH of the other. Cycle: load acetyl (Cys) + malonyl (ACP) → condense (−CO₂) → reduce (NADPH) → dehydrate → reduce (NADPH) → repeat 7× → thioesterase → palmitate.",
    hook: "Fatty acid synthase is a factory of two identical workers lying head to tail. Each worker has 7 tools and one long robotic arm, ACP, ending in the 4'-phosphopantetheine hook. The arm of one worker and the cysteine hand of the other make one working unit: the chain sits on the hand, new malonyl sits on the arm, they join, then reduce-dehydrate-reduce. Seven laps and thioesterase cuts the finished palmitate free.",
    links: "Malonyl-CoA from ACC (L9), NADPH and acetyl-CoA from L8; full pathway 3.",
    sections: [
      S("Structure",
        P("Large multienzyme complex: a dimer of two identical subunits (polypeptide chains) in the cytosol.", "two|2|dimer; identical|subunit", "L30"),
        P("Each subunit is one continuous polypeptide with 8 domains: 7 with catalytic activity and one acyl carrier protein (ACP).", "7|seven; acyl carrier protein|acp", "L30")
      ),
      S("Domains",
        P("Malonyl/acetyl transacylase (loads acetyl and malonyl), β-ketoacyl synthase (condensing enzyme), β-ketoacyl reductase, β-hydroxyacyl dehydratase, enoyl reductase, thioesterase.", "ketoacyl synthase|condensing; reductase; dehydratase; thioesterase", "L30"),
        B("Two reductions use NADPH.", "nadph", "L30")
      ),
      S("Prosthetic group",
        P("ACP carries 4'-phosphopantetheine (from pantothenic acid, vitamin B5) with a terminal –SH that binds the growing chain as a thioester.", "phosphopantetheine", "L30"),
        B("Same group as in CoA-SH; in β-oxidation the thioester is with CoA, in synthesis with ACP.", "pantothen|coa", "L30")
      ),
      S("Functional units",
        P("The two subunits are head-to-tail: the ACP –SH of one subunit faces the cysteine –SH of the other; together they make one functional unit (so 2 units work at once).", "head to tail; cysteine|cys", "L30"),
        P("Acetyl is loaded onto ACP and moved to the Cys –SH; malonyl goes onto ACP; condensation releases CO₂ → 4-C β-ketoacyl on ACP.", "co2|carbon dioxide; malonyl", "L30"),
        P("After 7 cycles a C16 palmitoyl chain is released by thioesterase as palmitate.", "palmit; 7|seven", "L30"),
        B("In lactating mammary gland the thioesterase prefers medium chains (C6–12), so milk TAG contain medium-chain fatty acids.", "mammary|milk", "L30"),
        B("FAS is induced by insulin and carbohydrate diet, repressed by glucagon (cAMP), starvation, fat-rich diet, diabetes.", "insulin; induc", "L30")
      )
    ]
  }, CH([
    ["Structure", [
      "fatty acid synthase is a large multienzyme complex in the cytosol",
      "a dimer of two identical subunits",
      "each subunit is one long polypeptide chain with 8 domains",
      "7 domains have catalytic activity and 1 is the acyl carrier protein (ACP)"
    ]],
    ["Domains", [
      "malonyl/acetyl transacylase loads acetyl and malonyl groups",
      "β-ketoacyl synthase is the condensing enzyme",
      "β-ketoacyl reductase reduces with NADPH",
      "β-hydroxyacyl dehydratase removes water",
      "enoyl reductase reduces again with NADPH",
      "thioesterase releases the finished chain"
    ]],
    ["Prosthetic group", [
      "ACP carries the prosthetic group 4'-phosphopantetheine, made from pantothenic acid (vitamin B5)",
      "its terminal –SH holds the growing chain as a thioester",
      "the same group is in CoA-SH, which holds the chain in β-oxidation"
    ]],
    ["Functional units", [
      "the two subunits lie head-to-tail",
      "the ACP –SH of one subunit sits next to the cysteine –SH of the other",
      "that pair is one functional unit, so the dimer has two working units",
      "acetyl is loaded onto ACP and moved to the cysteine –SH",
      "malonyl is loaded onto the free ACP –SH",
      "they condense, CO2 is released, a 4-carbon β-ketoacyl sits on ACP",
      "reduction, dehydration and reduction give a saturated chain, which moves to the cysteine",
      "after 7 cycles thioesterase releases palmitate (C16)",
      "in the lactating mammary gland thioesterase cuts medium chains for milk fat"
    ]]
  ])));

  /* ---------------------------------------------------------------- L11 */
  essays.push(X({
    id: 211, num: 11, topic: "l", lecture: "L31", day: 6,
    q: "Types of eicosanoids and their functions.",
    draw: "Membrane PL → PLA₂ → arachidonic acid (C20:4, ω6) → COX → prostanoids (PG, PGI₂, TXA₂) · → LOX → leukotrienes, lipoxins. Table: TXA₂ (platelets: aggregation, vasoconstriction) vs PGI₂ (endothelium: anti-aggregation, vasodilation); PGE₂/PGF₂α; LTB₄ chemotaxis; LTC₄/D₄/E₄ slow-reacting substance of anaphylaxis.",
    hook: "Eicosanoids are 20-carbon local gossip: made on the spot, act on neighbours, die in seconds. Arachidonic acid is the gossip source. The COX route makes prostanoids: thromboxane A₂ from platelets screams 'clot and squeeze' while prostacyclin from the endothelium whispers 'relax and don't stick'. The LOX route makes leukotrienes: LTB₄ calls the white cells in, LTC₄/D₄/E₄ squeeze the bronchi in asthma and allergy.",
    links: "Enzymes and drugs in L12; glucocorticoids block PLA₂ (L19).",
    sections: [
      S("General",
        P("Eicosanoids are derived from 20-carbon polyunsaturated fatty acids, mainly arachidonic acid (C20:4, ω6), released from membrane phospholipids by phospholipase A₂.", "arachidon; 20|twenty|eicos; phospholipase a2|pla2", "L31"),
        P("Local hormones: made in almost all tissues (not glands) in small amounts, short-lived, act autocrine/paracrine through G-protein-coupled receptors.", "local hormone|autocrine|paracrine; short lived|fast|g protein", "L31")
      ),
      S("Types",
        P("Cyclooxygenase pathway → prostanoids: prostaglandins (PGE, PGF, PGD), prostacyclins (PGI₂) and thromboxanes (TXA₂).", "prostaglandin; prostacyclin; thromboxane", "L31"),
        P("Lipoxygenase pathway → leukotrienes (LTA₄, LTB₄, LTC₄, LTD₄, LTE₄), lipoxins (LXA₄...) and resolvins.", "leukotriene; lipoxin", "L31"),
        P("From arachidonic acid (ω6): series-2 prostanoids and series-4 leukotrienes, mainly pro-inflammatory, pro-aggregation; from EPA (ω3): series-3, mainly anti-inflammatory, anti-aggregation, vasodilating.", "epa|eicosapentaen|omega 3|w3|n 3; series|type 2|type 3", "L31")
      ),
      S("Functions",
        P("TXA₂ (platelets): platelet aggregation, vasoconstriction, blood clotting.", "txa2|thromboxane; aggregation", "L31"),
        P("PGI₂ (endothelium): inhibits platelet aggregation, vasodilation; opposite of TXA₂.", "pgi2|prostacyclin; vasodilat|inhibit", "L31"),
        P("PGE₂: vasodilation, bronchodilation, ↑ GI motility, ↓ gastric acid secretion, uterine contraction, fever, pain and inflammation; PGF₂α: vasoconstriction, bronchoconstriction, uterine contraction.", "pge2; pgf2|uter|bronch", "L31"),
        P("LTB₄: chemotaxis and aggregation of leukocytes, vascular permeability, T-cell proliferation.", "ltb4; chemota|leukocyte", "L31"),
        P("LTC₄, LTD₄, LTE₄: slow-reacting substance of anaphylaxis: bronchoconstriction, ↑ vascular permeability (asthma, allergy).", "ltc4|ltd4|lte4|slow reacting|slowly acting; bronch|anaphyla|allerg", "L31"),
        B("Roles in inflammation, reproduction, blood pressure, clotting, smooth muscle, HCl secretion, nerve transmission; inactivated fast (15-PG dehydrogenase in lung).", "inactiv|lung", "L31")
      )
    ]
  }, CH([
    ["General", [
      "eicosanoids come from 20-carbon polyunsaturated fatty acids, mainly arachidonic acid (C20:4, ω6)",
      "phospholipase A2 releases arachidonic acid from membrane phospholipids",
      "they are local hormones: made in almost every tissue, in tiny amounts, act nearby (autocrine, paracrine)",
      "they bind G-protein-coupled receptors and are inactivated within seconds"
    ]],
    ["Types", [
      "the cyclooxygenase pathway makes prostanoids: prostaglandins, prostacyclins and thromboxanes",
      "the lipoxygenase pathway makes leukotrienes, lipoxins and resolvins",
      "from arachidonic acid (ω6) come series-2 prostanoids and series-4 leukotrienes, mostly pro-inflammatory and pro-clotting",
      "from EPA (ω3) come series-3 eicosanoids, mostly anti-inflammatory, anti-aggregating and vasodilating"
    ]],
    ["Functions", [
      "thromboxane A2 from platelets: platelet aggregation, vasoconstriction, clotting",
      "prostacyclin PGI2 from endothelium: stops platelet aggregation and dilates vessels, the opposite of TXA2",
      "PGE2: vasodilation, bronchodilation, more gut motility, less stomach acid, fever, pain, inflammation",
      "PGF2α: constricts vessels and bronchi, contracts the uterus",
      "leukotriene B4: chemotaxis and aggregation of leukocytes, vessel permeability",
      "leukotrienes C4, D4 and E4 are the slow-reacting substance of anaphylaxis: bronchoconstriction in asthma and allergy",
      "overall they control inflammation, reproduction, blood pressure, clotting, smooth muscle and HCl secretion"
    ]]
  ])));

  /* ---------------------------------------------------------------- L12 */
  essays.push(X({
    id: 212, num: 12, topic: "l", lecture: "L31", day: 7,
    q: "Enzymes in the synthesis of prostanoids (isoforms). Medicaments that suppress enzymes. Enzymes in the synthesis of eicosanoids obtained by the lipoxygenase pathway.",
    draw: "Arachidonic acid → COX (PGH synthase: cyclooxygenase + peroxidase) → PGG₂ → PGH₂ → TXA₂ synthase / PGI₂ synthase / PGE synthase / PGD synthase. COX-1 (constitutive) vs COX-2 (inducible). Drugs: corticosteroids ⊣ PLA₂; aspirin ⊣ COX irreversibly; NSAIDs (ibuprofen, indomethacin) ⊣ COX competitively; coxibs ⊣ COX-2. LOX: 5-LOX → 5-HPETE → LTA₄ → LTA₄ hydrolase → LTB₄ / → LTC₄; 12-LOX, 15-LOX.",
    hook: "COX is a two-handed enzyme (cyclooxygenase + peroxidase) with twins: COX-1, the calm one always at work in platelets, stomach and kidney, and COX-2, the hothead who only shows up in inflammation. Aspirin handcuffs both for good (acetylation), ibuprofen and indomethacin just stand in the way (competitive), coxibs pick on COX-2 only. Down the other road, 5-LOX makes 5-HPETE and LTA₄, then LTA₄ hydrolase makes LTB₄.",
    links: "Types and functions in L11.",
    sections: [
      S("Cyclooxygenase",
        P("Cyclooxygenase = prostaglandin H synthase (PGHS, prostaglandin endoperoxide synthase), with two activities: cyclooxygenase and peroxidase.", "cyclooxygenase|cox|prostaglandin h synthase|pghs; peroxidase", "L31"),
        P("Arachidonic acid → PGG₂ → PGH₂, the common precursor of the prostanoids.", "pgh2|pgg2|endoperoxide", "L31"),
        P("COX-1: constitutive, always expressed: platelets, gastric epithelium, endothelium, kidney (protective functions).", "cox 1|cox1|constitutive|stabl", "L31"),
        P("COX-2: inducible in inflammation by cytokines, mitogens, FFA, tumour promoters: macrophages, smooth muscle, endothelium, neurons, tumour cells.", "cox 2|cox2|inducible|induced", "L31"),
        P("Then specific synthases: thromboxane A₂ synthase (platelets), prostacyclin (PGI₂) synthase (endothelium), PGE synthase, PGD synthase.", "thromboxane a2 synthase|thromboxane synthase|txa2 synthase; prostacyclin synthase|pgi2 synthase|pgis", "L31")
      ),
      S("Drugs",
        P("Aspirin irreversibly inhibits both COX by acetylation; in platelets (no nucleus) TXA₂ is blocked for their whole life → antiplatelet effect.", "aspirin; irreversib|acetyl", "L31"),
        P("Non-selective NSAIDs (ibuprofen, indomethacin) are competitive inhibitors of COX-1 and COX-2 with arachidonic acid.", "nsaid|ibuprofen|indomethacin; competit", "L31"),
        P("Selective COX-2 inhibitors (coxibs, e.g. celecoxib) reduce inflammation with fewer stomach side effects (but more cardiovascular risk).", "coxib|celecoxib|selective", "L31"),
        P("Blocking COX-1 harms the stomach (less protective PGE₂) and kidney; it is the cause of NSAID ulcers.", "ulcer|stomach|gastric", "L31"),
        P("Glucocorticoids inhibit phospholipase A₂, so arachidonic acid is not released and all eicosanoids fall.", "glucocorticoid|cortisol|steroid; phospholipase|pla2", "L34")
      ),
      S("Lipoxygenase pathway",
        P("5-lipoxygenase (ALOX5): lipoxygenase + reductase activities, arachidonic acid → 5-HPETE → LTA₄.", "5 lipoxygenase|5 lox|alox5; 5 hpete|hpete", "L31"),
        P("LTA₄ hydrolase → LTB₄; glutathione added to LTA₄ gives LTC₄ → LTD₄ → LTE₄.", "lta4 hydrolase|ltb4; ltc4|glutathione", "L31"),
        P("12-lipoxygenase → 12-HPETE; 15-lipoxygenase → 15-HPETE (lipoxins).", "12 lipoxygenase|12 lox; 15 lipoxygenase|15 lox", "L31"),
        B("5-LOX and 12-LOX are pro-carcinogenic, 15-LOX anti-carcinogenic; curcumin is a competitive inhibitor of 12/15-LOX; zileuton (5-LOX) and montelukast (receptor) are asthma drugs.", "curcumin|zileuton|montelukast", "L31")
      )
    ]
  }, CH([
    ["Cyclooxygenase", [
      "the first enzyme is cyclooxygenase, prostaglandin H synthase (PGHS)",
      "it has two activities: cyclooxygenase and peroxidase",
      "arachidonic acid becomes PGG2 and then PGH2, the common precursor",
      "two isoforms: COX-1 is constitutive, always on in platelets, stomach, endothelium and kidney",
      "COX-2 is inducible: cytokines, mitogens and tumour promoters switch it on in inflammation, in macrophages, smooth muscle, neurons and tumours",
      "then each tissue uses its own synthase: thromboxane A2 synthase in platelets, prostacyclin synthase in endothelium",
      "plus PGE synthase and PGD synthase"
    ]],
    ["Drugs", [
      "aspirin irreversibly inhibits both COX isoforms by acetylation",
      "platelets have no nucleus, can't make new COX, so TXA2 is blocked for their life: antiplatelet effect",
      "ibuprofen and indomethacin are non-selective NSAIDs, competitive inhibitors against arachidonic acid",
      "coxibs like celecoxib selectively inhibit COX-2: anti-inflammatory with fewer stomach ulcers",
      "blocking COX-1 removes the protective PGE2 in the stomach, causing ulcers",
      "glucocorticoids inhibit phospholipase A2, so no arachidonic acid is released and all eicosanoids fall"
    ]],
    ["Lipoxygenase pathway", [
      "5-lipoxygenase has lipoxygenase and reductase activity",
      "arachidonic acid becomes 5-HPETE and then LTA4",
      "LTA4 hydrolase turns LTA4 into LTB4",
      "glutathione added to LTA4 gives LTC4, then LTD4 and LTE4",
      "12-lipoxygenase makes 12-HPETE, 15-lipoxygenase makes 15-HPETE and lipoxins",
      "curcumin competitively inhibits 12/15-lipoxygenase"
    ]]
  ])));

  /* ---------------------------------------------------------------- L13 */
  essays.push(X({
    id: 213, num: 13, topic: "l", lecture: "L32", day: 7,
    q: "Degradation of triacylglycerols – enzymes and regulation.",
    draw: "Adipocyte: TAG → ATGL (+ ABHD5) → DAG → HSL → MAG → MAG lipase → glycerol + 3 FFA. Glucagon/adrenaline/ACTH → receptor → cAMP → PKA → P-HSL (active) + P-perilipin; insulin → phosphatase → HSL off. FFA → albumin → tissues (β-oxidation). Glycerol → liver (glycerol kinase) → glycerol-3-P → DHAP → gluconeogenesis. Capillaries: LPL for chylomicron/VLDL TAG (insulin, apoC-II).",
    hook: "Your fat cells are a vault of TAG. Glucagon, adrenaline and ACTH are the bank robbers: they ring the cAMP alarm, PKA phosphorylates hormone-sensitive lipase (and perilipin, the guard around the fat drop), and the vault opens. ATGL takes the first fatty acid, HSL the second, MAG lipase the last. Insulin is the cop: its phosphatase strips the phosphate and locks the vault. Fatty acids ride albumin to the muscles; glycerol goes to the liver to become glucose.",
    links: "Fatty acids then go to β-oxidation (pathway 1) and ketogenesis (L7); LPL in L3.",
    sections: [
      S("Where TAG are broken down",
        P("Dietary TAG: lingual, gastric and pancreatic lipase (bile acids needed) in the gut.", "pancreatic lipase|gastric|lingual", "L32"),
        P("TAG in chylomicrons and VLDL: lipoprotein lipase on capillary walls, activated by insulin and apoC-II.", LPL, "L32"),
        P("Stored TAG in adipose tissue: lipolysis inside the adipocyte, releasing glycerol and free fatty acids into plasma.", "adipose|adipocyte; lipolysis|glycerol", "L32")
      ),
      S("Enzymes of lipolysis",
        P("Adipose triglyceride lipase (ATGL, cofactor ABHD5): TAG → diacylglycerol.", "atgl|adipose triglyceride lipase", "L32"),
        P("Hormone-sensitive lipase (HSL): diacylglycerol → monoacylglycerol (the regulated enzyme).", HSL, "L32"),
        P("Monoacylglycerol lipase: MAG → glycerol + fatty acid; end result glycerol + 3 FFA.", "monoacylglycerol lipase|mag lipase; glycerol", "L32"),
        B("Perilipin coats the lipid droplet; when phosphorylated it lets the lipases in. FABP4 binds the released fatty acids.", "perilipin", "L32")
      ),
      S("Regulation",
        P("Lipolysis is activated by glucagon, adrenaline (noradrenaline) and ACTH (also TSH, GH, thyroid hormones, caffeine).", "glucagon; adrenaline|epinephrine|acth", "L32, L35"),
        P("They act through receptor → adenylate cyclase → cAMP → protein kinase A, which phosphorylates HSL: phosphorylated HSL is active, dephosphorylated is inactive.", "camp|pka|protein kinase a; phosphorylat", "L32"),
        P("Insulin is the main inhibitor: it activates protein phosphatase (and phosphodiesterase), keeping HSL dephosphorylated.", "insulin; phosphatase|dephosphorylat", "L32"),
        B("Also inhibited by PGE₁, β-blockers, nicotinic acid, adenosine.", "nicotinic|niacin|adenosine|pge1|blocker", "L35")
      ),
      S("Fate of the products",
        P("FFA travel in plasma bound to albumin (VHDL) to liver, heart, muscle, kidney for β-oxidation (or re-esterification).", "albumin|vhdl", "L28, L32"),
        P("Glycerol goes to the liver (glycerol kinase, ATP) → glycerol-3-phosphate → DHAP (glycerol-3-P dehydrogenase) → gluconeogenesis or glycolysis; adipose has little glycerol kinase.", "glycerol kinase; gluconeogen|dhap", "L28")
      )
    ]
  }, CH([
    ["Where TAG are broken down", [
      "TAG are hydrolysed by lipases into fatty acids and glycerol",
      "in the gut by lingual, gastric and pancreatic lipase, pancreatic lipase needs bile acids",
      "in blood the TAG of chylomicrons and VLDL by lipoprotein lipase on the capillaries, switched on by insulin and apoC-II",
      "in adipose tissue the stored TAG are broken down inside the adipocyte: lipolysis"
    ]],
    ["Enzymes of lipolysis", [
      "adipose triglyceride lipase (ATGL) with its cofactor ABHD5 takes the first fatty acid: TAG to diacylglycerol",
      "hormone-sensitive lipase takes the second: diacylglycerol to monoacylglycerol",
      "monoacylglycerol lipase takes the last: glycerol plus 3 free fatty acids",
      "perilipin coats the fat droplet and lets the lipases in when it is phosphorylated"
    ]],
    ["Regulation", [
      "glucagon, adrenaline and ACTH stimulate lipolysis in fasting and stress",
      "their receptors activate adenylate cyclase, cAMP rises, protein kinase A is activated",
      "PKA phosphorylates hormone-sensitive lipase: the phosphorylated form is active",
      "insulin inhibits lipolysis by activating protein phosphatase, which keeps HSL dephosphorylated and inactive",
      "nicotinic acid, adenosine and PGE1 also inhibit it"
    ]],
    ["Fate of the products", [
      "free fatty acids leave into plasma bound to albumin (VHDL)",
      "liver, heart, muscle and kidney take them for β-oxidation",
      "glycerol goes to the liver, where glycerol kinase makes glycerol-3-phosphate",
      "glycerol-3-P dehydrogenase makes DHAP, which goes into gluconeogenesis or glycolysis",
      "adipose tissue has almost no glycerol kinase, so it can't reuse its glycerol"
    ]]
  ])));

  /* ---------------------------------------------------------------- L14 */
  essays.push(X({
    id: 214, num: 14, topic: "l", lecture: "L33", day: 8,
    q: "Regulation of cholesterol synthesis",
    draw: "HMG-CoA → HMG-CoA reductase (2 NADPH) → mevalonate. Four brakes: 1) covalent: glucagon → cAMP → PKA → P-HMGR (inactive); insulin → phosphatase → active (also AMPK phosphorylates). 2) transcription: low sterol → SCAP–SREBP-2 to Golgi → S1P/S2P cut → SREBP to nucleus → HMGR + LDLR genes ON; high cholesterol keeps it in ER. 3) degradation: sterols → HMGR ubiquitinated → proteasome. 4) hormones: insulin, thyroid ↑; glucagon, glucocorticoids ↓. Drugs: statins.",
    hook: "HMG-CoA reductase is the boss of cholesterol making, and it has four bosses of its own. Hormones flip its switch: glucagon (via PKA) phosphorylates it off, insulin's phosphatase switches it on. Cholesterol itself controls hiring: when there's plenty, SREBP-2 is kept locked in the ER by SCAP; when cholesterol falls, SCAP escorts it to the Golgi, scissors S1P and S2P free it, and it runs to the nucleus to hire more reductase and more LDL receptors. Too much sterol and the enzyme is fired: tagged with ubiquitin and shredded in the proteasome. Statins just block it.",
    links: "Pathway 6 (cholesterol synthesis); LDL receptor in L15; lowering cholesterol in L17.",
    sections: [
      S("Key enzyme",
        P("HMG-CoA reductase (HMGR) is the key, rate-limiting enzyme: HMG-CoA + 2 NADPH → mevalonate; ER transmembrane enzyme, short half-life (30 min – 2 h).", HMGR + "; mevalonate|rate limiting|key", "L33")
      ),
      S("Covalent modification",
        P("Phosphorylated HMGR is inactive (fasting, glucagon), dephosphorylated is active (after a meal, insulin).", "phosphorylat; inactive|active", "L33"),
        P("Glucagon → adenylate cyclase → cAMP → PKA, which inactivates HMGR (by phosphorylating protein phosphatase inhibitor-1, which inhibits the phosphatase); AMPK also phosphorylates it.", "glucagon; camp|pka|protein kinase", "L33"),
        P("Insulin induces protein phosphatase, which dephosphorylates and activates HMGR.", "insulin; phosphatase", "L33")
      ),
      S("Transcription: SREBP-2",
        P("Cholesterol and bile acids suppress HMGR gene expression (feedback).", "feedback|feed back|suppress; gene|transcription|express", "L33"),
        P("Controlled by SREBP-2 (sterol regulatory element-binding protein), an ER-membrane-bound transcription factor held by SCAP.", "srebp; scap", "L33"),
        P("When cholesterol is low, SCAP/SREBP move to the Golgi, proteases S1P and S2P release the active SREBP domain, which enters the nucleus and switches on HMGR and LDL-receptor genes.", "golgi|s1p|s2p|protease; nucleus|ldl receptor|ldlr", "L33"),
        P("When cholesterol is high, it binds SCAP and keeps SREBP in the ER, so transcription stops.", "er|endoplasmic; high cholesterol|bind", "L33")
      ),
      S("Degradation and hormones",
        P("Sterols accelerate degradation of HMGR (ERAD): it is ubiquitinated, pulled from the membrane and destroyed by proteasomes.", "ubiquitin|proteasom|degradation", "L33"),
        P("Hormones: insulin and thyroid hormones increase synthesis of the enzyme; glucagon and glucocorticoids decrease it.", "thyroid; glucocorticoid|cortisol", "L33"),
        P("Statins are structural analogues of HMG-CoA, competitive inhibitors of HMGR.", "statin", "L33"),
        B("Cholesterol from LDL in the cell also lowers LDL-receptor synthesis and activates ACAT (storage as esters).", "acat", "L33")
      )
    ]
  }, CH([
    ["Key enzyme", [
      "cholesterol is made mainly in the liver from acetyl-CoA, using ATP and NADPH",
      "the key, rate-limiting enzyme is HMG-CoA reductase in the ER membrane",
      "it turns HMG-CoA into mevalonate using 2 NADPH",
      "it has a short half-life, 30 minutes to 2 hours, so it is regulated on several levels"
    ]],
    ["Covalent modification", [
      "phosphorylated HMG-CoA reductase is inactive, dephosphorylated is active",
      "glucagon in fasting activates adenylate cyclase, cAMP activates protein kinase A",
      "PKA phosphorylates protein phosphatase inhibitor-1, the phosphatase is blocked, so the reductase stays phosphorylated and off",
      "AMPK also phosphorylates and inhibits it when energy is low",
      "insulin after a meal induces protein phosphatase, which dephosphorylates and activates the reductase"
    ]],
    ["Transcription: SREBP-2", [
      "cholesterol and bile acids suppress transcription of the reductase gene, feedback",
      "the gene is controlled by SREBP-2, a transcription factor bound in the ER membrane together with SCAP",
      "when cholesterol is low, SCAP carries SREBP to the Golgi",
      "proteases S1P and S2P cut off the active SREBP domain, which goes to the nucleus",
      "it switches on the HMG-CoA reductase and LDL-receptor genes",
      "when cholesterol is high it binds SCAP and keeps SREBP stuck in the ER"
    ]],
    ["Degradation and hormones", [
      "excess sterols speed up degradation of the reductase: it is ubiquitinated and destroyed by proteasomes",
      "insulin and thyroid hormones increase synthesis of the enzyme",
      "glucagon and glucocorticoids decrease it in fasting",
      "statins are structural analogues of HMG-CoA and competitively inhibit the reductase"
    ]]
  ])));

  /* ---------------------------------------------------------------- L15 */
  essays.push(X({
    id: 215, num: 15, topic: "l", lecture: "L33", day: 8,
    q: "LDL receptors. Effects of cholesterol on receptor synthesis.",
    draw: "LDL (apoB-100) → LDL receptor in clathrin-coated pit → endocytosis → endosome (H⁺ pump, low pH) → LDL lets go, receptor recycles → lysosome → free cholesterol → ⊣ HMGR, ⊣ LDLR synthesis (SREBP-2), + ACAT (esters). Defect → familial hypercholesterolemia. Others: LRP (apoE, not regulated by cholesterol), scavenger receptor (oxLDL).",
    hook: "The LDL receptor is the cell's front door with a lock that fits apoB-100 (and apoE). LDL docks, the door folds in (endocytosis), the acid in the endosome makes LDL let go, and the door is sent back to the surface. LDL is digested in the lysosome and its cholesterol tells the cell 'we're full': stop making cholesterol (HMGR down), stop building doors (fewer LDL receptors), and store the rest (ACAT). No working doors (familial hypercholesterolemia) and LDL piles up in blood.",
    links: "Regulation via SREBP-2 in L14; atherosclerosis in L16; statins in L17.",
    sections: [
      S("The receptor",
        P("LDL receptors on the cell membrane recognise apoB-100 and apoE; they bind LDL, and also VLDL, IDL and chylomicron remnants.", LDLR + "; " + B100 + "|" + AE, "L33"),
        P("Cells have 20 000–50 000 receptors (fibroblasts); many in liver.", "liver|20 000|50 000", "L33")
      ),
      S("Endocytosis",
        P("Bound LDL is taken in by receptor-mediated endocytosis (clathrin-coated pits).", "endocyt", "L33"),
        P("In the endosome an H⁺ pump makes the pH low, which separates LDL from the receptor; receptors are recycled to the membrane.", "endosom; ph|acid|h; recycl", "L33"),
        P("Endosomes fuse with lysosomes: LDL is degraded, cholesterol esters are hydrolysed and free cholesterol is released.", "lysosom", "L33")
      ),
      S("Effects of cholesterol",
        P("Cholesterol is used to renew membranes.", "membrane", "L33"),
        P("It inhibits endogenous synthesis (HMG-CoA reductase).", HMGR + "|synthesis", "L33"),
        P("It decreases synthesis of new LDL receptors (less SREBP-2 transcription), so less LDL is taken in.", "srebp|ldl receptor|ldlr; decreas|less|fewer|inhibit", "L33"),
        P("It activates ACAT (acyl-CoA:cholesterol acyltransferase) → cholesterol esters stored.", "acat|acyltransferase", "L33"),
        P("When cell cholesterol falls (statins, bile acid sequestrants) more LDL receptors are made and blood LDL falls.", "statin|sequestrant|up regulat|more receptor", "L33")
      ),
      S("Other receptors and defects",
        P("LRP (LDL receptor-related protein): recognises apoE, clears chylomicron remnants and IDL; liver, brain, placenta; not regulated by cell cholesterol.", "lrp|related protein", "L33"),
        P("Macrophage scavenger receptor: broad specificity, takes up oxidised LDL without feedback, making foam cells.", "scavenger; oxidi|oxldl|foam", "L33, L36"),
        P("Defective LDL receptors: familial hypercholesterolemia, very high LDL, early atherosclerosis.", "familial hypercholesterol|hypercholesterol", "L33")
      )
    ]
  }, CH([
    ["The receptor", [
      "the LDL receptor sits on the cell membrane",
      "it recognises apoB-100 and apoE",
      "so it binds LDL, and also VLDL, IDL and chylomicron remnants",
      "a cell has 20 000–50 000 receptors, the liver the most"
    ]],
    ["Endocytosis", [
      "LDL bound to its receptor is taken in by receptor-mediated endocytosis in clathrin-coated pits",
      "an H+ pump makes the endosome acidic",
      "the low pH separates LDL from the receptor",
      "the receptors go back to the cell membrane",
      "the endosome fuses with a lysosome, LDL is degraded and free cholesterol is released"
    ]],
    ["Effects of cholesterol", [
      "the released cholesterol is used to renew membranes",
      "it inhibits the cell's own synthesis by HMG-CoA reductase",
      "it lowers synthesis of new LDL receptors through SREBP-2, so the cell takes in less LDL",
      "it activates ACAT, which stores the excess as cholesterol esters",
      "the opposite: when cell cholesterol falls (statins), more receptors are made and blood LDL falls"
    ]],
    ["Other receptors and defects", [
      "LRP, the LDL receptor-related protein, recognises apoE and clears chylomicron remnants and IDL",
      "LRP is in liver, brain and placenta and is not regulated by cell cholesterol",
      "the macrophage scavenger receptor takes up oxidised LDL with no feedback, making foam cells",
      "defective LDL receptors cause familial hypercholesterolemia: very high LDL and early atherosclerosis"
    ]]
  ])));

  /* ---------------------------------------------------------------- L16 */
  essays.push(X({
    id: 216, num: 16, topic: "l", lecture: "L36", day: 9,
    q: "Molecular basis of atherosclerosis.",
    draw: "Artery wall cross-section: injured endothelium → LDL into intima → oxidised (oxLDL) → endothelium expresses VCAM-1/ICAM-1 → monocytes stick and enter → macrophages → scavenger receptor eats oxLDL (no feedback) → foam cells → fatty streak → SMC migrate and proliferate, collagen → fibrous cap over necrotic lipid core → rupture → platelets + thrombus → infarction/stroke.",
    hook: "Atherosclerosis is a bad house party in your artery wall. Something scratches the door (high blood pressure, smoking, diabetes, high cholesterol), and LDL walks into the intima uninvited. It goes off (oxidised LDL), and the endothelium puts up sticky signs (VCAM-1, ICAM-1). Monocytes come in, turn into macrophages and eat oxLDL nonstop through the scavenger receptor (no 'I'm full' switch) until they are bloated foam cells: the fatty streak. Smooth muscle builds a fibrous cap over the mess; if the cap cracks, platelets pile on and the clot blocks the artery: heart attack or stroke.",
    links: "LDL and HDL in L2, LDL receptor in L15, lowering cholesterol in L17, ω-3 and eicosanoids in L11.",
    sections: [
      S("Definition and causes",
        P("Atherosclerosis: arteriosclerosis of the intima of large and medium-sized muscular arteries with fibrofatty plaques (atheromas).", "intima; plaque|atheroma", "L36"),
        P("It starts with chronic endothelial injury: high blood pressure, high (LDL) cholesterol, smoking/nicotine, diabetes.", "endothel; injur|damage|dysfunction", "L36"),
        P("High LDL (and low HDL) is the main lipid risk; HDL removes cholesterol (reverse transport) and is protective.", "ldl; hdl", "L27, L33")
      ),
      S("Lipoproteins in the wall",
        P("LDL enters and accumulates in the intima, where it is oxidised to oxLDL.", "oxidi|oxldl|ox ldl", "L36"),
        P("oxLDL is toxic to endothelial cells, attracts monocytes (chemoattractant), immobilises and activates them.", "monocyte; attract|chemota|toxic", "L36"),
        P("The endothelium expresses adhesion molecules (VCAM-1, ICAM-1, P-selectin): monocytes stick and migrate into the intima.", "vcam|icam|selectin|adhesion", "L36")
      ),
      S("Foam cells and plaque",
        P("Monocytes become macrophages, which take up oxLDL through scavenger receptors (not regulated by cholesterol) → lipid-laden foam cells.", "macrophage; scavenger; foam cell", "L36, L33"),
        P("Foam cells form the fatty streak; they release cytokines and growth factors.", "fatty streak|cytokine|growth factor", "L36"),
        P("Smooth muscle cells migrate from the media, proliferate and make extracellular matrix (collagen) → fibrous cap over a necrotic lipid core (cholesterol crystals).", "smooth muscle; fibrous cap|collagen|matrix|necrotic", "L36")
      ),
      S("Complications",
        P("Factor release and platelet adhesion; an unstable plaque with a thin cap ruptures → platelet aggregation (TXA₂) → thrombus.", "platelet; thromb|ruptur", "L36"),
        P("Result: narrowing or blocking of the artery: ischemic heart disease, myocardial infarction, stroke.", "infarct|stroke|ischem", "L36"),
        B("Lab risk markers: total cholesterol > 5.2 mmol/l, high LDL-C/HDL-C ratio, HDL < 0.9 mmol/l; LDL = TC − HDL − TAG/5.", "ratio|5 2|framingham", "L33")
      )
    ]
  }, CH([
    ["Definition and causes", [
      "atherosclerosis: thickening and hardening of the intima of large and medium muscular arteries with fibrofatty plaques (atheromas)",
      "it starts with chronic injury of the endothelium",
      "caused by high blood pressure, high cholesterol, nicotine and diabetes",
      "high LDL and low HDL are the main lipid risk, HDL is protective because it takes cholesterol back to the liver"
    ]],
    ["Lipoproteins in the wall", [
      "LDL from plasma enters the damaged intima and stays there",
      "in the intima LDL is oxidised to oxLDL",
      "oxLDL is toxic to endothelial cells",
      "it attracts monocytes, immobilises and activates them",
      "the endothelium puts out adhesion molecules: VCAM-1, ICAM-1, P-selectin",
      "monocytes stick and migrate into the intima"
    ]],
    ["Foam cells and plaque", [
      "monocytes turn into macrophages",
      "macrophages take up oxLDL through scavenger receptors, which have no feedback by cholesterol",
      "they fill with lipid and become foam cells: the fatty streak",
      "foam cells release cytokines and growth factors, T cells join in",
      "smooth muscle cells migrate from the media, proliferate and produce matrix and collagen",
      "a fibrous cap forms over a necrotic core of lipid and cholesterol crystals"
    ]],
    ["Complications", [
      "the cap thins and the plaque becomes unstable",
      "it ruptures, platelets adhere and aggregate, a thrombus forms",
      "the artery narrows or is blocked: ischemic heart disease, myocardial infarction, stroke",
      "risk is judged by total cholesterol over 5.2 mmol/l, low HDL and a high LDL/HDL ratio"
    ]]
  ])));

  /* ---------------------------------------------------------------- L17 */
  essays.push(X({
    id: 217, num: 17, topic: "l", lecture: "L34", day: 9,
    q: "Elimination of cholesterol from the body. Approaches to reducе the concentration of cholesterol in the blood.",
    draw: "Cholesterol (no ring breakdown!) → liver → 1) bile acids (7α-hydroxylase) and 2) free cholesterol into bile → gut → coprostanol (bacteria) → feces ~1 g/day; 95% of bile acids reabsorbed (enterohepatic). HDL brings peripheral cholesterol to the liver. Lowering: diet, statins (HMGR), bile acid sequestrants, niacin, fibrates, ezetimibe; all end in ↑ LDL receptors.",
    hook: "The body can't burn cholesterol's rings, so it can only throw it out through one exit: the bile. HDL collects it from the tissues and brings it to the liver, which either turns it into bile acids or dumps it straight into bile; gut bacteria turn some into coprostanol and about 1 g a day leaves in the stool. To lower blood cholesterol: statins stop the factory, sequestrants stop the bile acids coming back (so the liver burns more cholesterol), niacin and fibrates go after VLDL and TAG. Each time the liver makes more LDL receptors and pulls LDL out of the blood.",
    links: "Bile acids in L18, HDL in L2, regulation in L14, LDL receptor in L15.",
    sections: [
      S("Elimination",
        P("The steroid ring cannot be broken down in humans; cholesterol leaves the body only through the liver and bile.", "ring; bile", "L34"),
        P("About 1 g/day: ~0.5 g after conversion to bile acids, ~0.5 g as free cholesterol in bile.", "bile acid; free cholesterol|1 g", "L34"),
        P("HDL carries cholesterol from peripheral tissues to the liver (reverse cholesterol transport).", "hdl; reverse|liver", "L27, L33"),
        P("In the gut bacteria reduce cholesterol to coprostanol, the main sterol of feces.", "coprostanol|feces|faeces", "L34"),
        P("95–98% of bile acids are reabsorbed in the ileum (enterohepatic circulation); only ~400 mg/day is lost in feces.", "enterohepatic|ileum|reabsorb", "L34"),
        B("Bile acids and phospholipids keep cholesterol dissolved in bile; disturbed ratio → cholesterol gallstones.", "gallstone|cholelith", "L34")
      ),
      S("Lowering blood cholesterol",
        P("Diet: less saturated fat and cholesterol, more fibre and ω-3 PUFA; exercise, weight loss (diet alone has a small effect).", "diet; fibre|fiber|omega|pufa|saturated|exercise", "L33, L31"),
        P("Statins: inhibit HMG-CoA reductase (analogues of HMG-CoA) → less cell cholesterol → more LDL receptors → LDL-C falls 18–55%; side effects myopathy, raised liver enzymes.", "statin; " + HMGR + "|ldl receptor", "L33"),
        P("Bile acid sequestrants (cholestyramine): bind bile acids in the gut, block reabsorption → liver makes more bile acids from cholesterol and more LDL receptors; LDL −15–30%.", "sequestrant|cholestyramine|resin", "L33"),
        P("Niacin (nicotinic acid, pharmacological doses): less VLDL synthesis and lipolysis, more LPL; LDL falls, HDL rises; flushing.", "niacin|nicotinic", "L33"),
        P("Fibrates: increase LPL activity, lower TAG 20–50%, raise HDL; side effects myopathy, gallstones.", "fibrate", "L33"),
        B("Ezetimibe blocks intestinal cholesterol absorption (NPC1L1); PCSK9 inhibitors save LDL receptors from degradation.", "ezetimibe|pcsk9", "")
      )
    ]
  }, CH([
    ["Elimination", [
      "humans can't break the steroid ring, so cholesterol is removed only through the liver into bile",
      "HDL carries cholesterol from peripheral tissues to the liver: reverse cholesterol transport",
      "the liver turns part of it into bile acids with 7α-hydroxylase, the main route",
      "and secretes the rest as free cholesterol in bile",
      "about 1 g a day leaves: roughly 0.5 g as bile acids and 0.5 g as cholesterol",
      "in the large intestine bacteria reduce cholesterol to coprostanol, the main sterol of feces",
      "95–98% of bile acids are reabsorbed in the ileum and go back to the liver (enterohepatic circulation)",
      "only about 400 mg of bile acids a day escape in feces",
      "bile acids and lecithin keep cholesterol dissolved in bile, otherwise gallstones form"
    ]],
    ["Lowering blood cholesterol", [
      "diet: less saturated fat and cholesterol, more fibre and ω-3 PUFA, exercise and weight loss, but diet alone changes blood cholesterol only a little",
      "statins inhibit HMG-CoA reductase, being analogues of HMG-CoA",
      "less cholesterol in the liver cell means more LDL receptors, so LDL falls by 18–55%",
      "side effects of statins: myopathy and raised liver enzymes",
      "bile acid sequestrants bind bile acids in the gut and stop their reabsorption",
      "the liver must turn more cholesterol into bile acids and makes more LDL receptors, LDL falls 15–30%",
      "niacin lowers VLDL synthesis and lipolysis, raises LPL, LDL falls and HDL rises, side effect flushing",
      "fibrates raise LPL activity, cut TAG by 20–50% and raise HDL",
      "ezetimibe blocks cholesterol absorption in the gut"
    ]]
  ])));

  /* ---------------------------------------------------------------- L18 */
  essays.push(X({
    id: 218, num: 18, topic: "l", lecture: "L34", day: 10,
    q: "Bile acids. Types. Functions. Synthesis and regulation of synthesis.",
    draw: "Cholesterol → 7α-hydroxylase (CYP7A1; O₂, NADPH, vit C) → 7α-hydroxycholesterol → (12α-hydroxylase) → cholyl-CoA → + glycine/taurine → glycocholic / taurocholic; no 12α → chenodeoxycholyl-CoA → glyco/taurochenodeoxycholic. Gut bacteria: deconjugate + 7α-dehydroxylate → deoxycholic, lithocholic. Regulation: bile acids → FXR/RXR ⊣ 7α-hydroxylase; cholesterol induces; phosphorylated = active.",
    hook: "Bile acids are the body's dish soap, made from cholesterol in the liver. The first cut is 7α-hydroxylase (a P450 needing O₂, NADPH and vitamin C): the bottleneck. Add a 12α-OH and you get cholic acid; skip it and you get chenodeoxycholic acid. Then glycine or taurine are clipped on to make them better soap (conjugated). In the gut bacteria strip and trim them into secondary bile acids. 95% come back to the liver and tell FXR to slow the factory down.",
    links: "Glycocholic acid synthesis is pathway 7; elimination of cholesterol in L17; digestion in L1.",
    sections: [
      S("Types",
        P("Bile acids are C24 carboxylic acids made from cholesterol in the liver: the end products of cholesterol use.", "24|c24; cholesterol; liver", "L34"),
        P("Primary bile acids (liver): cholic acid and chenodeoxycholic acid.", "cholic; chenodeoxychol", "L34"),
        P("Conjugated with glycine or taurine (glyco- : tauro- = 3 : 1): glycocholic, taurocholic, glycochenodeoxycholic, taurochenodeoxycholic acids; more amphipathic, easier to secrete, less toxic; in bile as Na⁺/K⁺ salts (bile salts).", "glycine; taurine|conjugat", "L34"),
        P("Secondary bile acids (intestinal bacteria: deconjugation and 7α-dehydroxylation): deoxycholic (from cholic) and lithocholic (from chenodeoxycholic) acid.", "deoxycholic; lithocholic", "L34")
      ),
      S("Functions",
        P("Their synthesis and excretion is the only significant way to eliminate excess cholesterol.", "eliminat|excret; cholesterol", "L34"),
        P("Together with phospholipids they keep cholesterol dissolved in bile, preventing gallstones.", "gallstone|solubil|dissolv", "L34"),
        P("Emulsify dietary fat for pancreatic lipase, activate lipase, form micelles for absorption of lipids and fat-soluble vitamins.", "emulsif; micelle|absorpt|vitamin", "L34"),
        P("Enterohepatic circulation: 95–98% reabsorbed in the ileum, back to the liver bound to albumin; ~400 mg/day lost in feces.", "enterohepatic|ileum", "L34")
      ),
      S("Synthesis",
        P("Rate-limiting step: cholesterol → 7α-hydroxycholesterol by 7α-hydroxylase (CYP7A1), a microsomal monooxygenase needing O₂, NADPH, cytochrome P450 and vitamin C.", "7 alpha hydroxylase|7a hydroxylase|cyp7a1|7 hydroxylase; nadph|o2|vitamin c|p450", "L34"),
        P("12α-hydroxylase (CYP8B1) makes the cholic branch; without it → chenodeoxycholic acid.", "12 alpha hydroxylase|12a hydroxylase|cyp8b1|12 hydroxylase", "L34"),
        P("The side chain is shortened: 3 carbons removed as propionyl-CoA → cholyl-CoA / chenodeoxycholyl-CoA; 17 enzymes in cytosol, ER, mitochondria, peroxisomes.", "propionyl; cholyl coa|chenodeoxycholyl", "L34"),
        P("Conjugation with glycine or taurine in peroxisomes.", "peroxisom; glycine|taurine", "L34")
      ),
      S("Regulation",
        P("Gene induced by dietary cholesterol; suppressed by returning bile acids (feedback).", "induc|cholesterol; feedback|feed back|suppress", "L34"),
        P("Bile acids bind the farnesoid X receptor (FXR), which with RXR goes to the nucleus and represses 7α-hydroxylase; induces export pumps (BSEP, MDR3, MRP2).", "fxr|farnesoid", "L34"),
        P("Covalent: phosphorylated 7α-hydroxylase is active (opposite of HMG-CoA reductase).", "phosphorylat; active|opposite", "L34"),
        B("Bile acid sequestrants break the feedback: more bile acids made from cholesterol.", "sequestrant", "L33")
      )
    ]
  }, CH([
    ["Types", [
      "bile acids are C24 carboxylic acids made from cholesterol in the liver, the end product of cholesterol",
      "primary bile acids: cholic acid and chenodeoxycholic acid",
      "they are conjugated with glycine or taurine, about 3 to 1",
      "giving glycocholic, taurocholic, glycochenodeoxycholic and taurochenodeoxycholic acids",
      "conjugates are more amphipathic, easier to secrete and less toxic; in bile they are Na+ and K+ salts, bile salts",
      "in the gut bacteria deconjugate them and remove the 7α-OH",
      "secondary bile acids: deoxycholic from cholic and lithocholic from chenodeoxycholic"
    ]],
    ["Functions", [
      "making and excreting bile acids is the only real way to get rid of excess cholesterol",
      "with phospholipids they keep cholesterol dissolved in bile and prevent gallstones",
      "they emulsify dietary fat so pancreatic lipase can work",
      "they form micelles that carry lipids and fat-soluble vitamins into enterocytes",
      "95–98% are reabsorbed in the ileum and return to the liver on albumin: enterohepatic circulation"
    ]],
    ["Synthesis", [
      "first and rate-limiting step: 7α-hydroxylase (CYP7A1) turns cholesterol into 7α-hydroxycholesterol",
      "it is a microsomal monooxygenase that needs O2, NADPH, cytochrome P450 and vitamin C",
      "12α-hydroxylase (CYP8B1) adds the 12-OH for the cholic acid branch",
      "without the 12-OH the route makes chenodeoxycholic acid",
      "the side chain is shortened, 3 carbons leave as propionyl-CoA, giving cholyl-CoA or chenodeoxycholyl-CoA",
      "17 enzymes in cytosol, ER, mitochondria and peroxisomes",
      "in peroxisomes glycine or taurine is attached: conjugated bile acids"
    ]],
    ["Regulation", [
      "7α-hydroxylase is the regulated enzyme",
      "dietary cholesterol induces its gene",
      "returning bile acids suppress it: feedback",
      "bile acids bind the farnesoid X receptor (FXR), which pairs with RXR in the nucleus",
      "FXR/RXR represses 7α-hydroxylase and induces bile export pumps (BSEP, MDR3, MRP2)",
      "the phosphorylated 7α-hydroxylase is the active form, the opposite of HMG-CoA reductase"
    ]]
  ])));

  /* ---------------------------------------------------------------- L19 */
  essays.push(X({
    id: 219, num: 19, topic: "l", lecture: "L34", day: 10,
    q: "Steroid hormones from the adrenal gland - types, place of synthesis, regulation of synthesis and secretion, main metabolic effects.",
    draw: "Cholesterol → desmolase (P450scc, mitochondria; rate-limiting) → pregnenolone → progesterone → zona glomerulosa: aldosterone (angiotensin II, K⁺) · zona fasciculata: cortisol (CRH → ACTH → cAMP; cortisol feedback) · zona reticularis: DHEA, androstenedione (ACTH). Effects: cortisol ↑ glucose, protein breakdown, lipolysis, anti-inflammatory (⊣ PLA₂); aldosterone Na⁺ in, K⁺ and H⁺ out.",
    hook: "The adrenal cortex is a three-storey building, all working from the same cholesterol. Desmolase in the mitochondria cuts the side chain to make pregnenolone, the slow step. Top floor (glomerulosa) makes Salt: aldosterone, called by angiotensin II and high K⁺. Middle floor (fasciculata) makes Sugar: cortisol, called by ACTH from the pituitary. Bottom floor (reticularis) makes Sex: weak androgens (DHEA). Salt, sugar, sex, the deeper the sexier.",
    links: "RAAS in L21; sex hormones in L20; cholesterol in L14; glucocorticoids and eicosanoids in L12.",
    sections: [
      S("Synthesis",
        P("All steroid hormones are made from cholesterol (cholesterol from LDL, stored esters or synthesis).", "cholesterol", "L34"),
        P("Rate-limiting step in mitochondria: cholesterol side-chain cleavage by desmolase (P450scc, 20,22-desmolase) → pregnenolone (C21) + isocaproaldehyde.", "desmolase|p450scc|side chain cleavage; pregnenolone", "L34"),
        P("Pregnenolone → progesterone; then cytochrome P450 hydroxylases (17α-, 21-, 11β-hydroxylase) in ER and mitochondria.", "progesterone; hydroxylase", "L34")
      ),
      S("Types and place",
        P("Zona glomerulosa → mineralocorticoids: aldosterone.", "glomerulosa; aldosterone", "L34"),
        P("Zona fasciculata → glucocorticoids: cortisol.", "fasciculata; cortisol", "L34"),
        P("Zona reticularis → androgens: dehydroepiandrosterone (DHEA), androstenedione.", "reticularis; dhea|dehydroepiandrosterone|androstenedione", "L34")
      ),
      S("Regulation",
        P("Hypothalamic–pituitary–adrenal axis: CRH → ACTH (39 aa) → receptor → adenylate cyclase → cAMP → fasciculata and reticularis; cortisol gives negative feedback.", "acth; crh|camp|feedback", "L34"),
        P("Aldosterone is stimulated by angiotensin II and III (receptor → phospholipase C → IP₃ + DAG → Ca²⁺ and PKC) and by high K⁺.", "angiotensin; ip3|phospholipase c|potassium|k", "L34"),
        B("Transported in blood bound to plasma proteins (albumin, transcortin); act on intracellular (nuclear) receptors that change gene transcription.", "intracellular|nuclear|transcription", "L34")
      ),
      S("Main effects",
        P("Cortisol raises blood glucose: inhibits glucose uptake and use, induces gluconeogenic enzymes, gluconeogenesis.", "glucose; gluconeogen", "L34"),
        P("Cortisol breaks down muscle protein (more urea nitrogen, urea cycle enzymes induced) and adipose TAG.", "protein|muscle; lipolysis|triglycerid|tag", "L34"),
        P("Cortisol is anti-inflammatory and immunosuppressive: inhibits phospholipase A₂ → less arachidonic acid → fewer eicosanoids; also stress adaptation and blood pressure.", "anti inflammatory|immunosuppress; phospholipase|pla2|eicosanoid", "L34"),
        P("Aldosterone: Na⁺ reabsorption in the cortical collecting duct (also sweat, salivary glands, stomach), with Cl⁻ and water → ↑ extracellular volume, blood pressure; K⁺ and H⁺ excretion.", "sodium|na; reabsor; potassium|k", "L34"),
        P("Adrenal androgens: weak, converted to testosterone/DHT in tissues; secondary sex characteristics.", "androgen; testosterone|weak|sex", "L34")
      )
    ]
  }, CH([
    ["Synthesis", [
      "all adrenal steroids are made from cholesterol",
      "the first and rate-limiting step is in the mitochondria",
      "desmolase (cytochrome P450 side-chain cleavage, P450scc) cuts off a 6-carbon piece, isocaproaldehyde",
      "giving pregnenolone (C21), the precursor of every steroid hormone",
      "pregnenolone becomes progesterone",
      "cytochrome P450 hydroxylases (17α, 21, 11β) then make the specific hormones"
    ]],
    ["Types and place", [
      "the adrenal cortex has three zones, each with its own enzymes",
      "zona glomerulosa makes mineralocorticoids: aldosterone",
      "zona fasciculata makes glucocorticoids: cortisol",
      "zona reticularis makes androgens: DHEA and androstenedione"
    ]],
    ["Regulation", [
      "hypothalamus releases CRH, the anterior pituitary releases ACTH",
      "ACTH binds its receptor, adenylate cyclase makes cAMP, and fasciculata and reticularis make cortisol and androgens",
      "cortisol inhibits CRH and ACTH: negative feedback",
      "aldosterone is stimulated by angiotensin II and III",
      "their receptor activates phospholipase C, IP3 and DAG raise Ca2+ and activate PKC",
      "high blood K+ also stimulates aldosterone",
      "steroids travel bound to plasma proteins and act on intracellular receptors that change gene transcription"
    ]],
    ["Main effects", [
      "cortisol raises blood glucose: less glucose uptake and use, more gluconeogenic enzymes",
      "it breaks down muscle protein, so more nitrogen in urine and urea cycle enzymes induced",
      "it breaks down adipose TAG, giving substrates for gluconeogenesis",
      "it is anti-inflammatory and immunosuppressive: it inhibits phospholipase A2, so fewer eicosanoids",
      "aldosterone makes the cortical collecting duct reabsorb Na+, with Cl- and water",
      "extracellular volume and blood pressure rise",
      "aldosterone also makes the kidney excrete K+ and H+",
      "adrenal androgens are weak and are turned into testosterone in tissues"
    ]]
  ])));

  /* ---------------------------------------------------------------- L20 */
  essays.push(X({
    id: 220, num: 20, topic: "l", lecture: "L34", day: 11,
    q: "Sex hormones (androgens, estrogens) and progesterone - place of synthesis, regulation of synthesis and secretion.",
    draw: "Cholesterol → desmolase → pregnenolone → progesterone (corpus luteum, placenta) → androstenedione → testosterone (Leydig cells) → 5α-reductase → DHT; testosterone/androstenedione → aromatase (granulosa cells) → estradiol/estrone. Axis: GnRH → LH, FSH → gonads; negative feedback (and positive estradiol surge → LH peak).",
    hook: "All sex hormones start as cholesterol and pass through pregnenolone and progesterone. In men LH knocks on the Leydig cells: testosterone; in target tissue 5α-reductase sharpens it into DHT, ten times stronger. In women LH makes the theca cells brew androgens and FSH lets the granulosa cells' aromatase turn them into estradiol. After ovulation the corpus luteum (and later the placenta) pumps out progesterone. The hypothalamus (GnRH) and pituitary (LH, FSH) run it with feedback, and one positive loop: the estradiol surge that triggers the LH peak.",
    links: "Adrenal steroids in L19; cholesterol as precursor in L14.",
    sections: [
      S("Common pathway",
        P("Made from cholesterol: desmolase (P450scc) in mitochondria → pregnenolone → progesterone (C21) → androgens (C19) → estrogens (C18).", "pregnenolone; progesterone; androgen|androstenedione", "L34"),
        B("17α-hydroxylase (CYP17A1) leads from C21 to C19 steroids.", "17 alpha hydroxylase|cyp17|17a hydroxylase", "L34")
      ),
      S("Place of synthesis",
        P("Testosterone: Leydig cells of the testes (under LH); also small amounts in ovary and adrenal.", "leydig; testosterone", "L34"),
        P("DHT: 5α-reductase reduces testosterone in Sertoli cells and target tissues; ~10× more potent.", "dihydrotestosterone|dht; 5 alpha reductase|reductase|sertoli", "L34"),
        P("Estradiol: ovary; theca cells make androstenedione/testosterone (LH), granulosa cells convert them by aromatase (FSH); aromatase also in fat and other tissues.", "estradiol|oestradiol|estrogen; aromatase", "L34"),
        P("Progesterone: corpus luteum (luteal phase), placenta in pregnancy; also testes, adrenal cortex.", "corpus luteum; placenta", "L34")
      ),
      S("Regulation",
        P("Hypothalamus GnRH → pituitary LH and FSH → gonads.", "gnrh; lh; fsh", "L34"),
        P("LH stimulates progesterone and testosterone synthesis; LH + FSH stimulate estradiol.", "lh; testosterone|progesterone", "L34"),
        P("Negative feedback: testosterone, estradiol (and inhibin) suppress GnRH, LH, FSH (short and long loops).", "negative feedback|feedback", "L34"),
        P("Positive feedback: high estradiol in mid-cycle → LH surge → ovulation.", "positive; surge|ovulation", "L34")
      ),
      S("Roles",
        P("Androgens: male secondary sex characteristics, spermatogenesis, anabolic; act on intracellular receptors.", "male|secondary sex|spermatogen", "L34"),
        P("Estrogens: female secondary sex characteristics, menstrual cycle; progesterone: luteal phase changes, maintains pregnancy, mammary gland differentiation.", "female|menstrual|pregnancy|mammary", "L34")
      )
    ]
  }, CH([
    ["Common pathway", [
      "sex hormones are made from cholesterol",
      "desmolase in the mitochondria makes pregnenolone",
      "pregnenolone becomes progesterone (C21)",
      "17α-hydroxylase leads on to the androgens (C19): androstenedione and testosterone",
      "aromatase turns androgens into estrogens (C18)"
    ]],
    ["Place of synthesis", [
      "testosterone is made in the Leydig cells of the testes under LH",
      "in Sertoli cells and target tissues 5α-reductase reduces it to dihydrotestosterone (DHT), about 10 times stronger",
      "estradiol is made in the ovary in two cells",
      "theca cells, under LH, make androstenedione and testosterone",
      "granulosa cells, under FSH, use aromatase to turn them into estradiol",
      "aromatase is also in fat and other tissues of both sexes, peripheral aromatase",
      "progesterone comes from the corpus luteum in the luteal phase and from the placenta in pregnancy"
    ]],
    ["Regulation", [
      "the hypothalamus releases GnRH",
      "the anterior pituitary releases LH and FSH",
      "LH stimulates testosterone and progesterone, LH and FSH together stimulate estradiol",
      "testosterone and estradiol inhibit GnRH, LH and FSH: negative feedback, short and long loops",
      "mid-cycle high estradiol gives positive feedback, an LH surge and ovulation"
    ]],
    ["Roles", [
      "they act through intracellular receptors that change gene expression",
      "androgens: male secondary sex characteristics, spermatogenesis, anabolic effect",
      "estrogens: female secondary sex characteristics and the menstrual cycle",
      "progesterone: luteal phase changes, keeps pregnancy going, differentiates the mammary gland"
    ]]
  ])));

  /* ---------------------------------------------------------------- L21 */
  essays.push(X({
    id: 221, num: 21, topic: "l", lecture: "L34", day: 11,
    q: "Renin-angiotensin-aldosterone system.",
    draw: "↓ BP / ↓ Na⁺ / sympathetic → kidney juxtaglomerular cells → renin → angiotensinogen (liver) → angiotensin I (10 aa) → ACE (lungs) → angiotensin II (8 aa) → AT1 receptors: vasoconstriction, aldosterone (zona glomerulosa), ADH, thirst, SNS → Na⁺ + water retained, K⁺/H⁺ out → BP ↑ → negative feedback on renin. ACE also breaks bradykinin. Drugs: ACE inhibitors, ARBs, spironolactone, renin inhibitors.",
    hook: "When blood pressure drops, the kidney sounds the alarm with renin. Renin snips angiotensinogen from the liver into angiotensin I, and ACE in the lungs trims it into angiotensin II, the real enforcer: it squeezes the arteries, orders the adrenal to release aldosterone, makes you thirsty and calls ADH. Aldosterone makes the kidney keep Na⁺ (water follows) and throw out K⁺. Pressure back up, renin goes quiet. Block it with ACE inhibitors (-prils), ARBs (-sartans) or spironolactone.",
    links: "Aldosterone synthesis in L19.",
    sections: [
      S("Renin",
        P("Renin is a protease secreted by the juxtaglomerular cells of the kidney.", "renin; juxtaglomerular|kidney", "L34"),
        P("Stimuli: low blood pressure/renal perfusion, low Na⁺ at the macula densa, sympathetic (β₁) stimulation.", "pressure|perfusion; sodium|macula densa|sympathetic", "")
      ),
      S("Angiotensins",
        P("Renin cleaves angiotensinogen (made in the liver) to angiotensin I (decapeptide).", "angiotensinogen; angiotensin i", "L34"),
        P("Angiotensin-converting enzyme (ACE, mainly in lung endothelium) → angiotensin II (octapeptide); ACE also inactivates bradykinin.", "ace|converting enzyme; angiotensin ii", ""),
        P("Angiotensin II (and III) acts on AT1 receptors (→ phospholipase C, IP₃, DAG, Ca²⁺): strong vasoconstriction, aldosterone secretion, ADH, thirst, sympathetic activity.", "vasoconstrict; aldosterone", "L34")
      ),
      S("Aldosterone",
        P("Made in the zona glomerulosa from cholesterol (via progesterone); stimulated by angiotensin II/III and high K⁺.", "glomerulosa; potassium|k", "L34"),
        P("Acts on mineralocorticoid receptors in the cortical collecting duct: Na⁺ reabsorption with Cl⁻ and water → ↑ extracellular volume and blood pressure.", "sodium|na; reabsor; water|volume", "L34"),
        P("Increases excretion of K⁺ and H⁺.", "potassium|k; h|hydrogen|proton", "L34")
      ),
      S("Feedback and clinical",
        P("Restored pressure and volume inhibit renin release (negative feedback).", "feedback|inhibit", ""),
        P("Drugs: ACE inhibitors (-prils, e.g. enalapril), angiotensin receptor blockers (-sartans, e.g. losartan), aldosterone antagonists (spironolactone), renin inhibitor (aliskiren).", "ace inhibitor|pril|enalapril|captopril; sartan|losartan|receptor blocker|spironolactone", ""),
        B("Hyperaldosteronism (Conn's): hypertension, hypokalemia, alkalosis.", "conn|hyperaldosteron", "")
      )
    ]
  }, CH([
    ["Renin", [
      "the RAAS keeps blood pressure, volume and Na+ up",
      "low blood pressure or low renal perfusion, low Na+ at the macula densa and sympathetic stimulation",
      "make the juxtaglomerular cells of the kidney release renin, a protease"
    ]],
    ["Angiotensins", [
      "renin cuts angiotensinogen, made in the liver, into angiotensin I (10 amino acids)",
      "angiotensin-converting enzyme (ACE), mainly in the lung endothelium, makes angiotensin II (8 amino acids)",
      "ACE also inactivates bradykinin, a vasodilator",
      "angiotensin II binds AT1 receptors: phospholipase C, IP3 and DAG, Ca2+",
      "effects: strong vasoconstriction",
      "aldosterone release from the adrenal cortex",
      "ADH release and thirst, more sympathetic activity"
    ]],
    ["Aldosterone", [
      "aldosterone is made in the zona glomerulosa from cholesterol through progesterone",
      "angiotensin II and III and high K+ stimulate it",
      "it binds the mineralocorticoid receptor in the cortical collecting duct",
      "Na+ is reabsorbed with Cl- and water, extracellular volume and blood pressure rise",
      "K+ and H+ are excreted"
    ]],
    ["Feedback and clinical", [
      "when pressure and volume recover, renin release falls: negative feedback",
      "ACE inhibitors (-prils) and angiotensin receptor blockers (-sartans) treat hypertension and heart failure",
      "spironolactone blocks aldosterone, aliskiren blocks renin",
      "too much aldosterone (Conn's syndrome): hypertension and hypokalemia"
    ]]
  ])));

  /* ---------------------------------------------------------------- L22 */
  essays.push(X({
    id: 222, num: 22, topic: "l", lecture: "L35", day: 12,
    q: "Adipose tissue - types and function. Major adipokines synthesized in adipose tissue.",
    draw: "Two cells: WAT (big, one fat drop, few mitochondria; storage) vs BAT (small, many drops, many mitochondria with thermogenin UCP1, sympathetic NE; heat). Functions: TAG store (LPL in, HSL out), insulation, endocrine organ. Adipokines: leptin, adiponectin, resistin, adipsin, visfatin, TNF-α, IL-6, PAI-1, angiotensinogen, VEGF.",
    hook: "Fat isn't a storage room any more, it's an organ with an opinion. White fat is the warehouse: big cells with one giant fat drop, filling up with insulin (LPL, GLUT4) and emptying with glucagon/adrenaline (HSL). Brown fat is the heater: small cells full of mitochondria with thermogenin (UCP1), which lets the protons leak so energy becomes heat instead of ATP. And both talk: leptin says 'we're full', adiponectin says 'be insulin-sensitive', resistin says the opposite, TNF-α and IL-6 inflame.",
    links: "Leptin and adiponectin in L23; lipolysis in L13; liver in L24.",
    sections: [
      S("Types",
        P("White adipose tissue (WAT): large spherical adipocytes (up to 160 µm) with one large central lipid vacuole; energy store; subcutaneous and visceral (visceral more metabolically active).", "white|wat; single|one|large|unilocular", "L35"),
        P("Brown adipose tissue (BAT): small polygonal cells (to 50 µm), many small lipid droplets, many large mitochondria with thermogenin (UCP1); rich blood supply and sympathetic (noradrenaline) innervation.", "brown|bat; mitochondri; thermogenin|ucp1|uncoupl", "L35"),
        P("Thermogenin uncouples oxidative phosphorylation, so energy is released as heat (non-shivering thermogenesis, newborns, cold).", "heat|thermogenesis|uncoupl", "L35")
      ),
      S("Function",
        P("Main store of energy as TAG; takes up FA from chylomicrons/VLDL via LPL (insulin), glucose via GLUT4 (insulin) → glycerol-3-P → TAG.", "store|storage|tag|triacylglycerol; lpl|glut4|insulin", "L35"),
        P("Lipolysis by hormone-sensitive lipase in fasting (glucagon, adrenaline, ACTH, TSH, GH); inhibited by insulin.", HSL + "|lipolysis", "L35"),
        P("Active endocrine organ (adipose organ): regulates homeostasis, neuroendocrine and immune systems; also insulation and mechanical protection.", "endocrine|organ|hormone", "L35"),
        B("Low lipogenesis in human adipose (~2 g/day), NADPH from malic enzyme and PPP; stores much free cholesterol.", "malic|ppp|cholesterol", "L35")
      ),
      S("Adipokines",
        P("Leptin: anti-obesity hormone, decreases appetite, increases energy use.", "leptin", "L35"),
        P("Adiponectin: increases insulin sensitivity, antidiabetic, antiatherogenic; low in obesity.", "adiponectin", "L35"),
        P("Resistin: triggers insulin resistance; adipsin: activates complement; visfatin: insulin-mimetic.", "resistin; adipsin|visfatin", "L35"),
        P("Pro-inflammatory cytokines TNF-α, IL-1, IL-6 (also IL-8, IL-10); PAI-1 (clotting), angiogenesis factors (VEGF, NO); acylation stimulating protein, agouti/melanocortin system.", "tnf|il 6|il6|interleukin; pai|vegf", "L35")
      )
    ]
  }, CH([
    ["Types", [
      "white adipose tissue: large round adipocytes, up to 160 µm, with one big central fat vacuole",
      "subcutaneous and visceral, the visceral fat is more metabolically active",
      "brown adipose tissue: small polygonal cells, up to 50 µm, with many small fat drops",
      "full of large mitochondria whose inner membrane carries thermogenin (UCP1)",
      "rich blood supply and sympathetic noradrenaline nerves",
      "thermogenin uncouples oxidative phosphorylation, so energy is released as heat instead of ATP",
      "brown cells are scattered in both fats, more in newborns, cold and lean people"
    ]],
    ["Function", [
      "white fat is the main energy store as TAG",
      "after a meal insulin raises LPL, which takes fatty acids from chylomicrons and VLDL",
      "insulin also brings glucose in by GLUT4, which gives glycerol-3-phosphate for TAG synthesis",
      "in fasting glucagon, adrenaline and ACTH activate hormone-sensitive lipase and release FFA and glycerol",
      "it is now seen as an active endocrine organ, the adipose organ, controlling metabolism, neuroendocrine and immune systems",
      "also insulation and mechanical protection"
    ]],
    ["Adipokines", [
      "leptin: the anti-obesity hormone, cuts appetite and raises energy use",
      "adiponectin: raises insulin sensitivity, antidiabetic and antiatherogenic, low in obesity",
      "resistin: causes insulin resistance",
      "adipsin activates complement, visfatin mimics insulin",
      "pro-inflammatory cytokines: TNF-α, IL-1, IL-6",
      "PAI-1 for clotting, VEGF and NO for new vessels"
    ]]
  ])));

  /* ---------------------------------------------------------------- L23 */
  essays.push(X({
    id: 223, num: 23, topic: "l", lecture: "L35", day: 12,
    q: "Leptin and adiponectin - function and disorders.",
    draw: "Leptin (16 kDa, 167 aa, ∝ fat mass) → Ob-Rb in hypothalamus → JAK2–STAT3 → ⊣ NPY (hunger), ↑ α-MSH (satiety) → ↓ food intake, ↑ energy use. Disorders: deficiency → obesity (treat with leptin); obesity → high leptin + resistance (SOCS3, PTP1B). Adiponectin (244 aa, ↓ with fat) → ↑ insulin sensitivity (AMPK), anti-atherogenic, anti-inflammatory; low → T2DM, atherosclerosis, NAFLD.",
    hook: "Leptin is the fat cells' 'we're full' text to the brain. More fat, more texts: it lands on Ob-Rb in the hypothalamus, shuts up neuropeptide Y (the hunger guy) and switches on α-MSH (the satiety guy). Born without leptin? Endless hunger and obesity, fixed by leptin shots. Most obese people have tons of leptin but the brain has muted the chat (leptin resistance, SOCS3). Adiponectin is the opposite: the fatter you get, the less you make, and it's the one keeping you insulin-sensitive and your arteries clean.",
    links: "Adipose tissue in L22.",
    sections: [
      S("Leptin: function",
        P("Peptide hormone (16 kDa, 167 aa) made mainly by adipocytes (also placenta, ovary, muscle, stomach); blood level is proportional to fat mass; higher in women.", "leptin; adipocyte|adipose|fat mass", "L35"),
        P("Anti-obesity hormone: acts on the hypothalamus to decrease appetite and food intake and increase energy expenditure.", "hypothalam; appetite|food intake|satiety; energy", "L35"),
        P("Inhibits neuropeptide Y (stimulates eating) and stimulates α-MSH (suppresses appetite).", "neuropeptide y|npy; msh|melanocyte", "L35"),
        P("Receptors Ob-R: long Ob-Rb signals through JAK2 → STAT3 (also MEK/ERK, PI3K/Akt); short forms carry leptin across the blood–brain barrier.", "ob r|obrb|ob rb|receptor; jak|stat", "L35"),
        B("Also affects immunity (↑ Th1 cytokines; too much → autoimmunity), reproduction, blood pressure, bone.", "th1|immun|autoimmun", "L35")
      ),
      S("Leptin: disorders",
        P("Leptin deficiency (congenital): uncontrolled appetite, severe obesity, insulin resistance, diabetes, immune suppression; treated with leptin.", "deficien; obesity", "L35"),
        P("In common obesity leptin is high but has no effect on appetite: leptin resistance (the brain can't sense satiety).", "leptin resistance|resistance", "L35"),
        P("Mechanisms of resistance: SOCS3 (suppressor of cytokine signalling 3) and protein tyrosine phosphatase (PTP1B) block the signal; impaired BBB transport.", "socs3|socs|ptp|phosphatase", "L35")
      ),
      S("Adiponectin",
        P("Oligomeric glycoprotein (244 aa) from adipocytes; blood level falls as fat rises (opposite of leptin); higher in women.", "adiponectin; oppos|recipro|lower|falls|decreas", "L35"),
        P("Increases insulin sensitivity: powerful antidiabetic effect; also anti-atherogenic and anti-inflammatory; regulates energy homeostasis, vessels, cell proliferation, tissue remodelling.", "insulin sensitiv; antidiabet|anti diabet|antiatherogen|antisclerogen|anti inflammat", "L35"),
        P("Low adiponectin in obesity-related disease: type 2 diabetes, atherosclerosis, ischemic heart disease, fatty liver, hypertension, cancer.", "type 2|diabet; atheroscler|fatty liver|hypertension", "L35"),
        B("Acts via AMPK: more fatty acid oxidation and glucose uptake, less gluconeogenesis.", "ampk", "")
      )
    ]
  }, CH([
    ["Leptin: function", [
      "leptin is a 16 kDa peptide (167 aa) made mainly by adipocytes",
      "its blood level is proportional to the amount of fat, higher in women",
      "it is the anti-obesity hormone, acting on the hypothalamus",
      "it inhibits neuropeptide Y, the strongest stimulator of eating",
      "it stimulates α-MSH, which suppresses appetite",
      "so food intake falls and energy use rises",
      "it binds the long receptor Ob-Rb, which activates JAK2 and STAT3",
      "short receptor forms carry leptin across the blood–brain barrier",
      "it also boosts Th1 immunity, and affects reproduction, blood pressure and bone"
    ]],
    ["Leptin: disorders", [
      "congenital leptin deficiency: uncontrolled appetite, severe obesity, insulin resistance, diabetes, weak immunity",
      "it is treated with leptin injections",
      "in ordinary obesity leptin is high but appetite doesn't fall: leptin resistance",
      "the brain can't sense the satiety signal",
      "SOCS3 and protein tyrosine phosphatase (PTP1B) block the receptor signalling"
    ]],
    ["Adiponectin", [
      "adiponectin is an oligomeric glycoprotein (244 aa) from adipocytes",
      "its level is the opposite of leptin: less fat, more adiponectin, higher in women",
      "it increases insulin sensitivity, a powerful antidiabetic effect",
      "it is antiatherogenic and anti-inflammatory and regulates energy balance and vessels",
      "it works through AMPK: more fat oxidation and glucose uptake",
      "low adiponectin in obesity-linked disease: type 2 diabetes, atherosclerosis, ischemic heart disease, fatty liver, hypertension"
    ]]
  ])));

  /* ---------------------------------------------------------------- L24 */
  essays.push(X({
    id: 224, num: 24, topic: "l", lecture: "L35", day: 13,
    q: "Lipid metabolism in the liver.",
    draw: "Hepatocyte map: FFA in (30%) → acyl-CoA → (CPT I ⊣ malonyl-CoA) β-oxidation → acetyl-CoA → TCA / ketone bodies out. Glucose → acetyl-CoA → citrate shuttle → ACC → FAS → palmitate → elongate/desaturate → TAG + PL (glycerol-3-P acyltransferase) → VLDL out. Cholesterol (HMGR) → bile acids (7α-hydroxylase) → bile. Takes up remnants, IDL, LDL, HDL; makes apoproteins, HDL. Ethanol → NADH → fatty liver.",
    hook: "The liver is the lipid headquarters. Fasting: it pulls in FFA, burns them (CPT I open) and turns the surplus acetyl-CoA into ketones for everyone else, since it can't use them itself. Fed: it turns sugar into fat (ACC, FAS), packs TAG into VLDL and ships it out. It makes cholesterol (HMG-CoA reductase), turns it into bile acids (7α-hydroxylase), makes apoproteins and HDL, and takes back remnants, IDL, LDL and HDL. If VLDL can't leave (no choline/methionine, alcohol), the fat stays: fatty liver.",
    links: "Ties together L5, L7, L8–L10, L14, L18, L2. Fatty liver from lecture 36.",
    sections: [
      S("Fatty acid oxidation and ketones",
        P("The liver is the main organ of lipid metabolism and takes up ~30% of blood FFA (more when FFA are high).", "30|ffa|free fatty acid; liver", "L35"),
        P("FFA activated to acyl-CoA, enter mitochondria by the carnitine shuttle (CPT I, inhibited by malonyl-CoA) and undergo β-oxidation.", "beta oxidation|b oxidation; carnitine|" + CPT1, "L35"),
        P("Acetyl-CoA goes to the Krebs cycle or to ketogenesis: the liver is the main ketogenic organ but cannot use ketone bodies.", "keto; krebs|citric|tca", "L35")
      ),
      S("Synthesis of fatty acids, TAG and lipoproteins",
        P("De novo lipogenesis from glucose: citrate shuttle, acetyl-CoA carboxylase (regulatory), fatty acid synthase → palmitate; elongation and desaturation in the ER. Insulin and glucose stimulate, glucagon and PUFA inhibit.", "lipogenesis|fatty acid synth; " + ACC + "|synthase", "L35"),
        P("Esterification: TAG and phospholipids from acyl-CoA and glycerol-3-P (glycerol kinase or glycolysis); glycerol-3-P acyltransferase regulatory (dephosphorylated = active).", "glycerol 3 p|glycerol 3 phosphate|esterif; acyltransferase|glycerol kinase", "L35"),
        P("Makes apolipoproteins (apoB-100, apoC, apoA, apoE, apoD) and secretes VLDL and nascent HDL.", "vldl; hdl|apolipoprotein|apo", "L35"),
        P("Clears lipoproteins: chylomicron remnants, IDL, LDL, HDL₂ via LDL receptor, LRP, apoE receptors (heparan sulfate proteoglycans).", "remnant|ldl receptor|lrp|clearance", "L35")
      ),
      S("Cholesterol and bile acids",
        P("Synthesis of cholesterol: HMG-CoA reductase (dephosphorylated = active), inhibited by cholesterol and bile acids.", HMGR, "L35"),
        P("Cholesterol → bile acids: 7α-hydroxylase (phosphorylated = active); conjugation with glycine and taurine; secretion of cholesterol and bile acids into bile (the only exit for cholesterol).", "bile acid; 7 alpha hydroxylase|7a hydroxylase|cyp7a1|glycine|taurine", "L35")
      ),
      S("Ethanol and fatty liver",
        P("Ethanol → acetaldehyde → acetate (alcohol DH, aldehyde DH, MEOS/CYP2E1, catalase) makes lots of NADH → more glycerol-3-P, lipogenesis up, gluconeogenesis down → fatty liver.", "ethanol|alcohol; nadh|acetaldehyde", "L35"),
        P("Fatty liver: TAG not exported as VLDL because of too little phospholipid (deficiency of PUFA or methylating factors: choline, methionine) or damaged cytoskeleton (acetaldehyde); can progress to NASH, fibrosis, cirrhosis.", "fatty liver|steatosis; choline|methionine|phospholipid|vldl", "L36")
      )
    ]
  }, CH([
    ["Fatty acid oxidation and ketones", [
      "the liver is the main organ of lipid metabolism",
      "it takes up about 30% of blood free fatty acids, more when FFA are high",
      "FFA are activated to acyl-CoA by acyl-CoA synthetase",
      "they enter mitochondria through the carnitine shuttle, CPT I is regulatory and inhibited by malonyl-CoA",
      "β-oxidation gives acetyl-CoA",
      "acetyl-CoA goes into the Krebs cycle or, in fasting, into ketone bodies",
      "the liver is the main ketogenic organ but cannot use ketone bodies itself"
    ]],
    ["Synthesis of fatty acids, TAG and lipoproteins", [
      "after a meal it makes fatty acids from glucose: citrate shuttle, acetyl-CoA carboxylase, fatty acid synthase, palmitate",
      "insulin and glucose stimulate lipogenesis, glucagon and PUFA inhibit it",
      "palmitate is elongated and desaturated in the ER",
      "acyl-CoA is esterified with glycerol-3-P into TAG and phospholipids",
      "glycerol-3-P comes from glycerol kinase or glycolysis, glycerol-3-P acyltransferase is regulatory, active dephosphorylated",
      "the liver makes apoproteins B-100, C, A, E and D",
      "it packs TAG into VLDL and secretes nascent HDL",
      "it clears chylomicron remnants, IDL, LDL and HDL through the LDL receptor, LRP and apoE receptors"
    ]],
    ["Cholesterol and bile acids", [
      "it makes cholesterol, HMG-CoA reductase is the key enzyme, active dephosphorylated",
      "cholesterol and bile acids inhibit it",
      "it turns cholesterol into bile acids with 7α-hydroxylase, active phosphorylated",
      "it conjugates bile acids with glycine and taurine",
      "it secretes cholesterol and bile acids into bile, the only exit for cholesterol"
    ]],
    ["Ethanol and fatty liver", [
      "ethanol is oxidised to acetaldehyde and acetate by alcohol dehydrogenase, aldehyde dehydrogenase, MEOS (CYP2E1) and catalase",
      "this makes lots of NADH, which raises glycerol-3-P, boosts lipogenesis and blocks gluconeogenesis",
      "fatty liver: TAG are made but not exported as VLDL",
      "because there is too little phospholipid (no PUFA, no choline or methionine for methylation)",
      "or acetaldehyde damages the cytoskeleton so VLDL can't be secreted",
      "fatty liver can progress to steatohepatitis, fibrosis and cirrhosis"
    ]]
  ])));

  /* ================================================================ PATHWAYS */

  /* ---------------------------------------------------------------- LP1 */
  pathways.push(X({
    id: 301, day: 3, kind: "pathway", num: 1, topic: "l", lecture: "Pathways",
    q: "Beta oxidation of fatty acids with an even number of carbon atoms.",
    map: [
      L("Activation and entry", [
        F("FATTY ACID (palmitic acid, C16)", "CH₃–(CH₂)₁₄–COOH"),
        Z(1, "Acyl-CoA synthetase (thiokinase)", "ATP + CoA-SH → AMP + PPi (2 high-energy bonds) · outer mitochondrial membrane"),
        F("ACYL-CoA (palmitoyl-CoA)", "CH₃–(CH₂)₁₄–CO~SCoA"),
        Z(2, "Carnitine palmitoyltransferase I (CPT I)", "outer membrane · + carnitine, − CoA-SH · regulatory, inhibited by malonyl-CoA", "CPT I deficiency"),
        F("ACYLCARNITINE", "R–CO–O–carnitine"),
        Z(3, "Carnitine–acylcarnitine translocase", "inner membrane · acylcarnitine in, carnitine out"),
        Z(4, "Carnitine palmitoyltransferase II (CPT II)", "inner membrane · + CoA-SH, − carnitine", "CPT II deficiency"),
        F("ACYL-CoA in the matrix", "R–CH₂–CH₂–CO~SCoA")
      ]),
      L("Matrix: one turn (4 reactions)", [
        F("ACYL-CoA (Cn)", "R–CH₂(β)–CH₂(α)–CO~SCoA"),
        Z(5, "Acyl-CoA dehydrogenase (long, medium, short chain)", "FAD → FADH₂ (≈1.5 ATP) · 1st oxidation", "MCAD deficiency"),
        F("trans-Δ²-ENOYL-CoA", "R–CH=CH–CO~SCoA"),
        Z(6, "Enoyl-CoA hydratase", "+ H₂O · hydration"),
        F("L-β-HYDROXYACYL-CoA", "R–CH(OH)–CH₂–CO~SCoA"),
        Z(7, "L-β-Hydroxyacyl-CoA dehydrogenase", "NAD⁺ → NADH + H⁺ (≈2.5 ATP) · 2nd oxidation"),
        F("β-KETOACYL-CoA", "R–CO–CH₂–CO~SCoA"),
        Z(8, "β-Ketothiolase (thiolase)", "+ CoA-SH · thiolytic cleavage"),
        F("ACYL-CoA (Cn−2)  +  ACETYL-CoA", "R–CO~SCoA  +  CH₃–CO~SCoA", "the shorter acyl-CoA starts the next turn; acetyl-CoA → Krebs cycle")
      ])
    ],
    foot: [
      "A fatty acid with n C atoms: n/2 − 1 turns, n/2 acetyl-CoA. Palmitate: 7 turns → 8 acetyl-CoA + 7 FADH₂ + 7 NADH.",
      "Lecture formula: mol ATP = [5·(n/2 − 1) + 12·n/2] − 2. Stearate (C18): (40 + 108) − 2 = 146 ATP; palmitate: (35 + 96) − 2 = 129 ATP (modern values give 106).",
      "Regulation: CPT I, inhibited by malonyl-CoA (fed state); active in fasting. Very long chains (C20–22) start in peroxisomes (H₂O₂, no ATP)."
    ],
    draw: "Left column: activation (acyl-CoA synthetase, ATP → AMP + PPi) and the carnitine shuttle (CPT I, translocase, CPT II). Right column: the 4-step spiral drawn with formulas: oxidation (FAD), hydration (H₂O), oxidation (NAD⁺), thiolysis (CoA) → acetyl-CoA + acyl-CoA (n − 2).",
    hook: "Activate, shuttle, then spin. Each turn of the spiral is the same 4 moves, remember 'Oxidise, Hydrate, Oxidise, Cut': FAD takes 2 H to make a double bond, water adds across it, NAD⁺ turns the OH into a keto group, and thiolase snaps off a 2-carbon acetyl-CoA with a new CoA. Palmitate spins 7 times and leaves 8 acetyl-CoA.",
    links: "Essay L5 (activation and carnitine shuttle), L6 (diseases).",
    sections: [
      S("Activation and transport",
        P("FA + ATP + CoA-SH → acyl-CoA + AMP + PPi: acyl-CoA synthetase (thiokinase).", "acyl coa synthetase|thiokinase; amp", SRC),
        P("Acyl-CoA + carnitine → acylcarnitine: CPT I (outer membrane), inhibited by malonyl-CoA.", CPT1, SRC),
        P("Translocase carries acylcarnitine in; CPT II (inner membrane) regenerates acyl-CoA in the matrix.", "translocase; cpt ii|cpt2|cpt 2|palmitoyltransferase ii", SRC)
      ),
      S("The four reactions",
        P("Acyl-CoA → trans-Δ²-enoyl-CoA: acyl-CoA dehydrogenase, FAD → FADH₂.", "acyl coa dehydrogenase; fad; enoyl", SRC),
        P("Enoyl-CoA + H₂O → L-β-hydroxyacyl-CoA: enoyl-CoA hydratase.", "hydratase; hydroxyacyl", SRC),
        P("L-β-hydroxyacyl-CoA → β-ketoacyl-CoA: β-hydroxyacyl-CoA dehydrogenase, NAD⁺ → NADH + H⁺.", "hydroxyacyl coa dehydrogenase; nad; ketoacyl", SRC),
        P("β-Ketoacyl-CoA + CoA-SH → acyl-CoA (n − 2) + acetyl-CoA: β-ketothiolase.", "thiolase; acetyl coa", SRC),
        B("Formulas: R–CH₂–CH₂–CO~SCoA → R–CH=CH–CO~SCoA → R–CH(OH)–CH₂–CO~SCoA → R–CO–CH₂–CO~SCoA.", "ch ch|ch oh|co ch2", SRC)
      ),
      S("Balance and regulation",
        P("n C atoms: n/2 − 1 turns, n/2 acetyl-CoA; palmitate: 7 turns, 8 acetyl-CoA, 7 FADH₂, 7 NADH.", "7 turns|seven|8 acetyl|n 2", SRC),
        P("ATP = [5·(n/2 − 1) + 12·n/2] − 2 (stearate 146 ATP); 2 ATP spent on activation.", "146|129|106", SRC),
        B("Regulatory step CPT I: inhibited by malonyl-CoA after feeding, active in fasting.", MALO, SRC)
      )
    ]
  }, CH([
    ["Activation and entry", [
      "palmitic acid (C16) in the cytosol",
      "acyl-CoA synthetase (thiokinase) on the outer mitochondrial membrane uses ATP and CoA-SH, giving AMP and PPi, 2 high-energy bonds",
      "palmitoyl-CoA, the active fatty acid with a thioester bond",
      "CPT I on the outer membrane swaps CoA for carnitine, inhibited by malonyl-CoA",
      "acylcarnitine",
      "carnitine–acylcarnitine translocase carries it across the inner membrane",
      "CPT II on the inner membrane gives back acyl-CoA in the matrix"
    ]],
    ["One turn of the spiral", [
      "acyl-CoA, R–CH2–CH2–CO~SCoA",
      "acyl-CoA dehydrogenase takes 2 H with FAD, making FADH2 (1.5 ATP): first oxidation",
      "trans-Δ2-enoyl-CoA, R–CH=CH–CO~SCoA",
      "enoyl-CoA hydratase adds H2O: hydration",
      "L-β-hydroxyacyl-CoA, R–CH(OH)–CH2–CO~SCoA",
      "β-hydroxyacyl-CoA dehydrogenase takes 2 H with NAD+, making NADH (2.5 ATP): second oxidation",
      "β-ketoacyl-CoA, R–CO–CH2–CO~SCoA",
      "β-ketothiolase cuts with a new CoA-SH: thiolysis",
      "acyl-CoA shorter by 2 carbons plus acetyl-CoA, which goes to the Krebs cycle"
    ]],
    ["Balance and regulation", [
      "a fatty acid with n carbons goes through n/2 − 1 turns and gives n/2 acetyl-CoA",
      "palmitate: 7 turns, 8 acetyl-CoA, 7 FADH2 and 7 NADH",
      "lecture formula: ATP = [5·(n/2 − 1) + 12·n/2] − 2, stearate gives 146 ATP",
      "minus 2 ATP for activation",
      "regulation at CPT I: malonyl-CoA inhibits it after a meal, it is active in fasting"
    ]]
  ])));

  /* ---------------------------------------------------------------- LP2 */
  pathways.push(X({
    id: 302, day: 4, kind: "pathway", num: 2, topic: "l", lecture: "Pathways",
    q: "Beta oxidation of fatty acids with an odd number of carbon atoms (starting with propionyl-CoA reactions).",
    map: [
      L("β-oxidation as usual", [
        F("ODD-CHAIN ACYL-CoA (e.g. C17)", "CH₃–(CH₂)₁₅–CO~SCoA"),
        Z("", "Normal β-oxidation turns", "acyl-CoA DH (FAD) · hydratase (H₂O) · hydroxyacyl-CoA DH (NAD⁺) · thiolase (CoA-SH); one acetyl-CoA per turn"),
        F("C5 β-KETOACYL-CoA", "CH₃–CH₂–CO–CH₂–CO~SCoA"),
        Z("", "β-Ketothiolase (last turn)", "+ CoA-SH"),
        F("PROPIONYL-CoA (C3)  +  ACETYL-CoA", "CH₃–CH₂–CO~SCoA  +  CH₃–CO~SCoA")
      ]),
      L("Propionyl-CoA → succinyl-CoA (mitochondria)", [
        F("PROPIONYL-CoA", "CH₃–CH₂–CO~SCoA"),
        Z(1, "Propionyl-CoA carboxylase", "biotin (vit. H) · HCO₃⁻ (CO₂) · ATP", "Propionic acidemia"),
        F("D-METHYLMALONYL-CoA", "HOOC–CH(CH₃)–CO~SCoA  (D)"),
        Z(2, "Methylmalonyl-CoA epimerase (racemase)", "D → L"),
        F("L-METHYLMALONYL-CoA", "HOOC–CH(CH₃)–CO~SCoA  (L)"),
        Z(3, "Methylmalonyl-CoA mutase", "coenzyme B₁₂ (5′-deoxyadenosylcobalamin) · intramolecular rearrangement", "Methylmalonic aciduria (vit. B₁₂ deficiency, pernicious anemia)"),
        F("SUCCINYL-CoA", "HOOC–CH₂–CH₂–CO~SCoA", "→ Krebs cycle → oxaloacetate → gluconeogenesis")
      ])
    ],
    foot: [
      "Odd-chain FA are oxidised normally until the last 3 carbons: propionyl-CoA + acetyl-CoA.",
      "Propionyl-CoA is the only part of fatty acids that can make glucose (via succinyl-CoA → oxaloacetate). Propionyl-CoA also comes from Val, Ile, Met, Thr and cholesterol side chain (bile acid synthesis).",
      "Vitamins: biotin (carboxylase), B₁₂ (mutase). B₁₂ deficiency → methylmalonic aciduria together with pernicious anemia."
    ],
    draw: "Short column of normal β-oxidation ending in propionyl-CoA + acetyl-CoA, then three steps with formulas: carboxylation (biotin, CO₂, ATP) → D-methylmalonyl-CoA → epimerase → L-methylmalonyl-CoA → mutase (B₁₂) → succinyl-CoA → Krebs → glucose.",
    hook: "Odd chains leave a 3-carbon stub, propionyl-CoA. Three moves turn it into a Krebs player: biotin (B7) clips on a CO₂ (carboxylase, ATP) → D-methylmalonyl-CoA; the epimerase flips it to the L mirror image; the B₁₂ mutase rearranges the skeleton into succinyl-CoA. No B₁₂? Stuck at methylmalonyl: methylmalonic aciduria.",
    links: "Essay L6 (B₁₂ deficiency); even-chain β-oxidation is pathway 1.",
    sections: [
      S("Formation of propionyl-CoA",
        P("Odd-chain fatty acids are β-oxidised normally until the last thiolysis gives propionyl-CoA (C3) + acetyl-CoA.", "propionyl coa; acetyl coa", SRC)
      ),
      S("Propionyl-CoA to succinyl-CoA",
        P("Propionyl-CoA + HCO₃⁻ + ATP → D-methylmalonyl-CoA: propionyl-CoA carboxylase, biotin.", "propionyl coa carboxylase; biotin", SRC),
        P("D-Methylmalonyl-CoA → L-methylmalonyl-CoA: methylmalonyl-CoA epimerase (racemase).", "epimerase|racemase", SRC),
        P("L-Methylmalonyl-CoA → succinyl-CoA: methylmalonyl-CoA mutase, coenzyme B₁₂ (deoxyadenosylcobalamin).", "mutase; b12|cobalamin", SRC),
        B("Formulas: CH₃–CH₂–CO~SCoA → HOOC–CH(CH₃)–CO~SCoA → HOOC–CH₂–CH₂–CO~SCoA.", "hooc|cooh", SRC)
      ),
      S("Meaning",
        P("Succinyl-CoA enters the Krebs cycle → oxaloacetate → gluconeogenesis: the only glucogenic part of fatty acids.", "succinyl coa; gluconeogen|glucose", SRC),
        P("Vitamin B₁₂ deficiency → methylmalonic aciduria (with pernicious anemia).", "methylmalon", SRC)
      )
    ]
  }, CH([
    ["Formation of propionyl-CoA", [
      "an odd-chain acyl-CoA, for example C17, goes through normal β-oxidation turns",
      "each turn: acyl-CoA dehydrogenase with FAD, hydratase with water, hydroxyacyl-CoA dehydrogenase with NAD+, thiolase with CoA",
      "the last thiolysis of the C5 β-ketoacyl-CoA gives propionyl-CoA (3 C) plus acetyl-CoA"
    ]],
    ["Propionyl-CoA to succinyl-CoA", [
      "propionyl-CoA, CH3–CH2–CO~SCoA",
      "propionyl-CoA carboxylase with biotin adds CO2 from HCO3- using ATP",
      "D-methylmalonyl-CoA, HOOC–CH(CH3)–CO~SCoA",
      "methylmalonyl-CoA epimerase (racemase) turns the D form into the L form",
      "L-methylmalonyl-CoA",
      "methylmalonyl-CoA mutase with coenzyme B12 (deoxyadenosylcobalamin) rearranges the skeleton",
      "succinyl-CoA, HOOC–CH2–CH2–CO~SCoA"
    ]],
    ["Meaning", [
      "succinyl-CoA enters the Krebs cycle and becomes oxaloacetate",
      "so propionyl-CoA is the only part of fatty acids that can make glucose",
      "B12 deficiency blocks the mutase: methylmalonic aciduria with pernicious anemia",
      "propionyl-CoA carboxylase deficiency gives propionic acidemia"
    ]]
  ])));

  /* ---------------------------------------------------------------- LP3 */
  pathways.push(X({
    id: 303, day: 6, kind: "pathway", num: 3, topic: "l", lecture: "Pathways",
    q: "Synthesis of fatty acids.",
    map: [
      L("Acetyl-CoA to the cytosol, then malonyl-CoA", [
        F("ACETYL-CoA (mitochondria)", "CH₃–CO~SCoA"),
        Z("a", "Citrate synthase", "+ oxaloacetate · matrix"),
        F("CITRATE", "HOOC–CH₂–C(OH)(COOH)–CH₂–COOH", "leaves via the citrate transporter"),
        Z("b", "ATP-citrate lyase", "ATP + CoA-SH · cytosol · oxaloacetate → malate → pyruvate (malic enzyme gives NADPH)"),
        F("ACETYL-CoA (cytosol)", "CH₃–CO~SCoA"),
        Z("c", "Acetyl-CoA carboxylase (ACC)", "biotin · HCO₃⁻ · ATP → ADP + Pi · rate-limiting: + citrate, insulin; − palmitoyl-CoA, glucagon (PKA), AMPK"),
        F("MALONYL-CoA", "HOOC–CH₂–CO~SCoA")
      ]),
      L("Fatty acid synthase: 1st turn", [
        Z(1, "Acetyl transacylase", "acetyl-CoA → ACP-SH, then moved to Cys-SH (− CoA-SH)"),
        F("ACETYL–S–Cys (enzyme)", "CH₃–CO–S–Cys"),
        Z(2, "Malonyl transacylase", "malonyl-CoA → ACP-SH (− CoA-SH)"),
        F("MALONYL–S–ACP", "HOOC–CH₂–CO–S–ACP"),
        Z(3, "β-Ketoacyl-ACP synthase (condensing enzyme)", "acetyl + malonyl · − CO₂"),
        F("ACETOACETYL–ACP (β-ketoacyl)", "CH₃–CO–CH₂–CO–S–ACP"),
        Z(4, "β-Ketoacyl-ACP reductase", "NADPH + H⁺ → NADP⁺"),
        F("D-β-HYDROXYBUTYRYL–ACP", "CH₃–CH(OH)–CH₂–CO–S–ACP"),
        Z(5, "β-Hydroxyacyl-ACP dehydratase", "− H₂O"),
        F("CROTONYL–ACP (trans-Δ²-enoyl)", "CH₃–CH=CH–CO–S–ACP"),
        Z(6, "Enoyl-ACP reductase", "NADPH + H⁺ → NADP⁺"),
        F("BUTYRYL–ACP (C4)", "CH₃–CH₂–CH₂–CO–S–ACP", "moves to Cys-SH; a new malonyl loads on ACP; repeat steps 3–6 six more times"),
        Z(7, "Thioesterase", "after 7 cycles · + H₂O"),
        F("PALMITATE (C16)", "CH₃–(CH₂)₁₄–COOH")
      ])
    ],
    foot: [
      "Overall: 8 acetyl-CoA + 7 ATP + 14 NADPH + 14 H⁺ → palmitate + 8 CoA + 7 ADP + 7 Pi + 14 NADP⁺ + 6 H₂O. With citrate export (8 ATP): 15 ATP + 14 NADPH.",
      "Cytosol, mainly liver (also adipose, kidney, brain, lung, lactating mammary gland). NADPH from the pentose phosphate pathway, malic enzyme, cytosolic isocitrate DH.",
      "Differences from β-oxidation: cytosol, one multienzyme complex, NADPH, ACP (4′-phosphopantetheine), C2 donor is malonyl-CoA, D-hydroxy intermediate."
    ],
    draw: "Top: citrate shuttle and ACC (acetyl-CoA → malonyl-CoA). Then the FAS circle drawn as in her slide: enzyme blob with Cys-SH and ACP-SH; load acetyl, load malonyl, condense (−CO₂), reduce (NADPH), dehydrate (−H₂O), reduce (NADPH) → butyryl; arrow 'repeat 6×' → palmitate.",
    hook: "Build like β-oxidation in reverse, but in the cytosol and with NADPH. Load the acetyl on the cysteine hand, the malonyl on the ACP arm, snap them together (CO₂ pops out), then Reduce, Dehydrate, Reduce: 'Condense, Reduce, Dehydrate, Reduce'. Seven laps and thioesterase drops off palmitate.",
    links: "Essays L8 (citrate shuttle, NADPH), L9 (ACC regulation), L10 (FAS structure).",
    sections: [
      S("Before the synthase",
        P("Acetyl-CoA leaves mitochondria as citrate (citrate synthase); ATP-citrate lyase releases it in the cytosol.", "citrate; citrate lyase|atp citrate lyase", SRC),
        P("Acetyl-CoA + HCO₃⁻ + ATP → malonyl-CoA: acetyl-CoA carboxylase, biotin; rate-limiting (+ citrate, − palmitoyl-CoA).", ACC + "; biotin|malonyl", SRC)
      ),
      S("Fatty acid synthase reactions",
        P("Loading: acetyl onto ACP then Cys-SH (acetyl transacylase); malonyl onto ACP (malonyl transacylase).", "transacylase; acp", SRC),
        P("Condensation: β-ketoacyl-ACP synthase, − CO₂ → acetoacetyl-ACP.", "ketoacyl acp synthase|ketoacyl synthase|condens; acetoacetyl", SRC),
        P("Reduction: β-ketoacyl-ACP reductase, NADPH → D-β-hydroxybutyryl-ACP.", "ketoacyl acp reductase|reductase; nadph; hydroxybutyryl", SRC),
        P("Dehydration: β-hydroxyacyl-ACP dehydratase, − H₂O → crotonyl-ACP (trans-Δ²-enoyl).", "dehydratase; crotonyl|enoyl", SRC),
        P("Reduction: enoyl-ACP reductase, NADPH → butyryl-ACP (C4).", "enoyl acp reductase|enoyl reductase; butyryl", SRC),
        P("After 7 cycles thioesterase releases palmitate (C16).", "thioesterase; palmit", SRC)
      ),
      S("Balance",
        P("8 acetyl-CoA + 7 ATP + 14 NADPH → palmitate; total cost with export 15 ATP + 14 NADPH.", "14 nadph|14; 7 atp|15 atp|8 acetyl", SRC),
        B("NADPH sources: pentose phosphate pathway, malic enzyme, cytosolic isocitrate dehydrogenase.", "pentose|malic|isocitrate", SRC)
      )
    ]
  }, CH([
    ["Before the synthase", [
      "acetyl-CoA is made in the mitochondria",
      "citrate synthase joins it to oxaloacetate, citrate leaves through the citrate transporter",
      "ATP-citrate lyase in the cytosol uses ATP and CoA to release acetyl-CoA",
      "acetyl-CoA carboxylase with biotin adds HCO3- using ATP, the rate-limiting step",
      "malonyl-CoA, HOOC–CH2–CO~SCoA"
    ]],
    ["Fatty acid synthase: one turn", [
      "acetyl transacylase loads acetyl onto ACP and moves it to the cysteine –SH",
      "malonyl transacylase loads malonyl onto the ACP –SH",
      "β-ketoacyl-ACP synthase condenses them and CO2 is released",
      "acetoacetyl-ACP, CH3–CO–CH2–CO–S–ACP",
      "β-ketoacyl-ACP reductase reduces it with NADPH",
      "D-β-hydroxybutyryl-ACP, CH3–CH(OH)–CH2–CO–S–ACP",
      "β-hydroxyacyl-ACP dehydratase removes water",
      "crotonyl-ACP (trans-Δ2-enoyl), CH3–CH=CH–CO–S–ACP",
      "enoyl-ACP reductase reduces it with NADPH",
      "butyryl-ACP (4 C), moved to the cysteine so a new malonyl can load"
    ]],
    ["Finish and balance", [
      "repeat condensation, reduction, dehydration, reduction 6 more times, 7 cycles in all",
      "thioesterase releases palmitate (C16)",
      "8 acetyl-CoA plus 7 ATP plus 14 NADPH make one palmitate",
      "with 8 ATP to export acetyl-CoA the cost is 15 ATP and 14 NADPH",
      "NADPH comes from the pentose phosphate pathway, malic enzyme and cytosolic isocitrate dehydrogenase"
    ]]
  ])));

  /* ---------------------------------------------------------------- LP4 */
  pathways.push(X({
    id: 304, day: 4, kind: "pathway", num: 4, topic: "l", lecture: "Pathways",
    q: "Ketogenesis – synthesis of ketone bodies.",
    map: [
      L("Liver mitochondria", [
        F("2 ACETYL-CoA (from β-oxidation)", "2 CH₃–CO~SCoA"),
        Z(1, "Thiolase (acetyl-CoA C-acetyltransferase)", "− CoA-SH"),
        F("ACETOACETYL-CoA", "CH₃–CO–CH₂–CO~SCoA"),
        Z(2, "HMG-CoA synthase (mitochondrial)", "+ acetyl-CoA + H₂O · − CoA-SH · regulated, ↑ in fasting"),
        F("HMG-CoA (3-hydroxy-3-methylglutaryl-CoA)", "HOOC–CH₂–C(OH)(CH₃)–CH₂–CO~SCoA"),
        Z(3, "HMG-CoA lyase", "− acetyl-CoA"),
        F("ACETOACETATE", "CH₃–CO–CH₂–COOH"),
        Z(4, "β-Hydroxybutyrate dehydrogenase", "NADH + H⁺ → NAD⁺ · reversible, set by NADH/NAD⁺"),
        F("β-HYDROXYBUTYRATE (3-hydroxybutyrate)", "CH₃–CH(OH)–CH₂–COOH", "most abundant in blood (3-HB : AcAc from 1:1 to 10:1)")
      ]),
      L("Side branch", [
        F("ACETOACETATE", "CH₃–CO–CH₂–COOH"),
        Z(5, "Spontaneous (non-enzymatic) decarboxylation", "− CO₂ · rarely acetoacetate decarboxylase"),
        F("ACETONE", "CH₃–CO–CH₃", "not used, exhaled (fruity breath)")
      ])
    ],
    foot: [
      "Only in liver mitochondria; substrate acetyl-CoA (and acetoacetyl-CoA) from β-oxidation. The liver can't use ketone bodies (no succinyl-CoA:acetoacetate CoA-transferase).",
      "Regulated indirectly: lipolysis (glucagon/insulin, HSL), CPT I (malonyl-CoA), fate of acetyl-CoA (oxaloacetate used for gluconeogenesis). High in starvation and diabetes.",
      "Normal blood ketones < 2 mmol/l; excess → ketosis, ketoacidosis."
    ],
    draw: "One column in liver mitochondria with formulas: 2 acetyl-CoA → (thiolase) acetoacetyl-CoA → (HMG-CoA synthase, + acetyl-CoA) HMG-CoA → (HMG-CoA lyase, − acetyl-CoA) acetoacetate → (β-HB DH, NADH) β-hydroxybutyrate; side arrow acetoacetate → acetone + CO₂ (spontaneous).",
    hook: "Two acetyls hold hands (thiolase), a third one joins to make HMG-CoA (synthase), then one walks away again (lyase): acetoacetate. NADH turns it into β-hydroxybutyrate, the main ketone in blood, and acetoacetate that falls apart on its own leaves as acetone on your breath.",
    links: "Essay L7 (ketosis); ketolysis is pathway 5; HMG-CoA is also in cholesterol synthesis (pathway 6, in the cytosol).",
    sections: [
      S("Reactions",
        P("2 Acetyl-CoA → acetoacetyl-CoA + CoA-SH: thiolase.", "thiolase|acetyltransferase; acetoacetyl", SRC),
        P("Acetoacetyl-CoA + acetyl-CoA + H₂O → HMG-CoA + CoA-SH: HMG-CoA synthase (mitochondrial).", "hmg coa synthase", SRC),
        P("HMG-CoA → acetoacetate + acetyl-CoA: HMG-CoA lyase.", "hmg coa lyase|lyase; acetoacetate", SRC),
        P("Acetoacetate + NADH + H⁺ ⇌ β-hydroxybutyrate + NAD⁺: β-hydroxybutyrate dehydrogenase.", "hydroxybutyrate dehydrogenase; nadh", SRC),
        P("Acetoacetate → acetone + CO₂: spontaneous decarboxylation; acetone is exhaled.", "acetone; spontane|non enzymatic|nonenzymatic", SRC)
      ),
      S("Where and when",
        P("Liver mitochondria only; the liver cannot use ketone bodies.", "liver; mitochondri", SRC),
        P("Increased in fasting, starvation and diabetes (high glucagon/insulin); HMG-CoA synthase and lyase more active after fasting.", "fasting|starvation|diabetes", SRC),
        B("Formulas: HMG-CoA HOOC–CH₂–C(OH)(CH₃)–CH₂–CO~SCoA; acetoacetate CH₃–CO–CH₂–COOH; β-HB CH₃–CH(OH)–CH₂–COOH.", "ch oh|cooh", SRC)
      )
    ]
  }, CH([
    ["To HMG-CoA", [
      "in liver mitochondria, acetyl-CoA from β-oxidation",
      "thiolase joins 2 acetyl-CoA, releasing CoA-SH",
      "acetoacetyl-CoA, CH3–CO–CH2–CO~SCoA",
      "mitochondrial HMG-CoA synthase adds a third acetyl-CoA and water, releasing CoA-SH",
      "HMG-CoA, HOOC–CH2–C(OH)(CH3)–CH2–CO~SCoA"
    ]],
    ["To the ketone bodies", [
      "HMG-CoA lyase splits off acetyl-CoA",
      "acetoacetate, CH3–CO–CH2–COOH",
      "β-hydroxybutyrate dehydrogenase reduces it with NADH, reversibly",
      "β-hydroxybutyrate, CH3–CH(OH)–CH2–COOH, the main ketone body in blood",
      "acetoacetate also decarboxylates spontaneously, without an enzyme",
      "acetone plus CO2, acetone is exhaled"
    ]],
    ["Where and when", [
      "only in liver mitochondria, and the liver can't use ketone bodies",
      "they go to the blood as fuel for heart, muscle, kidney and the brain in starvation",
      "high in fasting, starvation and diabetes when glucagon/insulin is high"
    ]]
  ])));

  /* ---------------------------------------------------------------- LP5 */
  pathways.push(X({
    id: 305, day: 5, kind: "pathway", num: 5, topic: "l", lecture: "Pathways",
    q: "Ketolysis – breakdown of ketone bodies.",
    map: [
      L("Mitochondria of extrahepatic tissues", [
        F("β-HYDROXYBUTYRATE", "CH₃–CH(OH)–CH₂–COOH"),
        Z(1, "β-Hydroxybutyrate dehydrogenase", "NAD⁺ → NADH + H⁺ (→ ETC, ATP) · high NAD⁺/NADH in these cells"),
        F("ACETOACETATE", "CH₃–CO–CH₂–COOH"),
        Z(2, "Succinyl-CoA:acetoacetate CoA-transferase (thiophorase)", "succinyl-CoA → succinate · absent in liver"),
        F("ACETOACETYL-CoA", "CH₃–CO–CH₂–CO~SCoA"),
        Z(3, "Thiolase", "+ CoA-SH"),
        F("2 ACETYL-CoA", "2 CH₃–CO~SCoA", "→ Krebs cycle → ATP")
      ])
    ],
    foot: [
      "Tissues: heart, skeletal muscle, kidney cortex, intestinal mucosa, brain (in starvation, when ketones are high). Not liver, not red cells (no mitochondria).",
      "Energy: 26 ATP per mol β-hydroxybutyrate, 23 ATP per mol acetoacetate (lecture). Use is proportional to blood level; above ~12 mmol/l the tissues are saturated.",
      "Advantage: water-soluble lipid fuel, spares glucose; the brain adapts in starvation, so less gluconeogenesis and body protein is spared."
    ],
    draw: "One column in a muscle/brain mitochondrion: β-hydroxybutyrate → (β-HB DH, NAD⁺) acetoacetate → (succinyl-CoA → succinate, CoA-transferase) acetoacetyl-CoA → (thiolase, CoA) 2 acetyl-CoA → Krebs. Note: liver lacks the transferase.",
    hook: "Ketolysis is ketogenesis' road back, but in the muscle and brain, never the liver. Oxidise β-HB back to acetoacetate (NAD⁺), steal a CoA from succinyl-CoA (thiophorase, the enzyme the liver doesn't have, so it can't eat its own cooking), then thiolase cuts it into two acetyl-CoA for the Krebs fire.",
    links: "Ketogenesis is pathway 4; essay L7.",
    sections: [
      S("Reactions",
        P("β-Hydroxybutyrate + NAD⁺ → acetoacetate + NADH + H⁺: β-hydroxybutyrate dehydrogenase.", "hydroxybutyrate dehydrogenase; nad", SRC),
        P("Acetoacetate + succinyl-CoA → acetoacetyl-CoA + succinate: succinyl-CoA:acetoacetate CoA-transferase (thiophorase).", "transferase|thiophorase; succinyl coa", SRC),
        P("Acetoacetyl-CoA + CoA-SH → 2 acetyl-CoA: thiolase; acetyl-CoA enters the Krebs cycle.", "thiolase; 2 acetyl|two acetyl|acetyl coa", SRC)
      ),
      S("Where and why",
        P("In mitochondria of extrahepatic tissues: heart, skeletal muscle, kidney cortex, gut mucosa, brain in starvation.", "heart|muscle|brain|extrahepatic", SRC),
        P("The liver lacks the CoA-transferase, so it cannot use ketone bodies.", "liver; lack|no|absent", SRC),
        B("Energy: 26 ATP per β-hydroxybutyrate, 23 per acetoacetate.", "26|23", SRC)
      )
    ]
  }, CH([
    ["Reactions", [
      "in mitochondria of heart, muscle, kidney cortex, gut mucosa and the brain in starvation",
      "β-hydroxybutyrate dehydrogenase oxidises β-hydroxybutyrate with NAD+, making NADH for the ETC",
      "acetoacetate, CH3–CO–CH2–COOH",
      "succinyl-CoA:acetoacetate CoA-transferase (thiophorase) takes CoA from succinyl-CoA, leaving succinate",
      "acetoacetyl-CoA, CH3–CO–CH2–CO~SCoA",
      "thiolase cuts it with CoA-SH",
      "2 acetyl-CoA go into the Krebs cycle for ATP"
    ]],
    ["Where and why", [
      "the liver lacks the CoA-transferase, so it can't use its own ketone bodies",
      "energy: 26 ATP per β-hydroxybutyrate, 23 ATP per acetoacetate",
      "ketone bodies are a water-soluble lipid fuel that spares glucose and body protein in starvation"
    ]]
  ])));

  /* ---------------------------------------------------------------- LP6 */
  pathways.push(X({
    id: 306, day: 8, kind: "pathway", num: 6, topic: "l", lecture: "Pathways",
    q: "Synthesis of cholesterol (with formulas from Acetyl-CoA up to active isoprene derivatives: isopentenyl pyrophosphate and dimethylallyl pyrophosphate; with names to cholesterol).",
    map: [
      L("1. Acetyl-CoA → mevalonate (formulas)", [
        F("2 ACETYL-CoA", "2 CH₃–CO~SCoA"),
        Z(1, "β-Ketothiolase", "− CoA-SH"),
        F("ACETOACETYL-CoA", "CH₃–CO–CH₂–CO~SCoA"),
        Z(2, "HMG-CoA synthase (cytosolic)", "+ acetyl-CoA (+ H₂O) · − CoA-SH"),
        F("HMG-CoA (3-hydroxy-3-methylglutaryl-CoA)", "⁻OOC–CH₂–C(OH)(CH₃)–CH₂–CO~SCoA"),
        Z(3, "HMG-CoA reductase", "2 NADPH + 2 H⁺ → 2 NADP⁺ · − CoA-SH · ER · KEY, rate-limiting · statins"),
        F("MEVALONATE (C6)", "⁻OOC–CH₂–C(OH)(CH₃)–CH₂–CH₂–OH")
      ]),
      L("2. Mevalonate → active isoprenes (formulas)", [
        Z(4, "Mevalonate kinase", "ATP → ADP"),
        F("5-PHOSPHOMEVALONATE", "⁻OOC–CH₂–C(OH)(CH₃)–CH₂–CH₂–O–PO₃²⁻"),
        Z(5, "Phosphomevalonate kinase", "ATP → ADP"),
        F("5-PYROPHOSPHOMEVALONATE", "⁻OOC–CH₂–C(OH)(CH₃)–CH₂–CH₂–O–P₂O₆³⁻"),
        Z(6, "Pyrophosphomevalonate kinase", "ATP → ADP"),
        F("3-PHOSPHO-5-PYROPHOSPHOMEVALONATE", "⁻OOC–CH₂–C(O–PO₃²⁻)(CH₃)–CH₂–CH₂–O–P₂O₆³⁻"),
        Z(7, "Pyrophosphomevalonate decarboxylase", "− Pi − CO₂"),
        F("ISOPENTENYL PYROPHOSPHATE (IPP, C5)", "CH₂=C(CH₃)–CH₂–CH₂–O–P₂O₆³⁻"),
        Z(8, "Isopentenyl pyrophosphate isomerase", "⇌"),
        F("DIMETHYLALLYL PYROPHOSPHATE (DMAPP, C5)", "(CH₃)₂C=CH–CH₂–O–P₂O₆³⁻")
      ]),
      L("3. Isoprenes → cholesterol (names)", [
        F("IPP + DMAPP"),
        Z(9, "Prenyl transferase (head-to-tail)", "− PPi"),
        F("GERANYL PYROPHOSPHATE (C10)"),
        Z(10, "Prenyl transferase (head-to-tail)", "+ IPP · − PPi"),
        F("FARNESYL PYROPHOSPHATE (C15)"),
        Z(11, "Squalene synthase (head-to-head)", "+ farnesyl PP · NADPH + H⁺ · − 2 PPi"),
        F("SQUALENE (C30)"),
        Z(12, "Squalene monooxygenase (epoxidase) + oxidosqualene cyclase", "O₂ · NADPH · cyclisation"),
        F("LANOSTEROL (C30)"),
        Z(13, "Multiple steps (≈19) in ER", "NADPH · O₂ · − 3 CH₃ (as CO₂ / HCOOH)"),
        F("CHOLESTEROL (C27)", "", "27 C, 4 rings, 3β-OH, Δ5 double bond, 8-C side chain")
      ])
    ],
    foot: [
      "Mainly liver (also adrenal, gonads, placenta, intestine, skin); cytosol + ER. Needs a lot of ATP and NADPH. 18 acetyl-CoA → 1 cholesterol.",
      "Stages: 1) HMG-CoA → mevalonate (C6) 2) active isoprenes (C5) 3) squalene (C30) 4) lanosterol (C30) 5) cholesterol (C27).",
      "Regulation at HMG-CoA reductase: phosphorylated = inactive (glucagon, AMPK), dephosphorylated = active (insulin); SREBP-2 transcription; sterol-driven degradation; statins."
    ],
    draw: "Three columns as on her slides: (1) formulas acetyl-CoA → acetoacetyl-CoA → HMG-CoA → mevalonate, (2) formulas of the 3 kinase steps, the decarboxylase and the isomerase to IPP and DMAPP, (3) names only: geranyl-PP → farnesyl-PP → squalene → lanosterol → cholesterol.",
    hook: "Acetyl-CoA × 2 → acetoacetyl, + 1 → HMG-CoA, reductase (the boss, statins block it) → mevalonate. Then 'kinase, kinase, kinase, decarboxylase': three ATP-stamps and a CO₂ kick-out give IPP, flipped to DMAPP. Then just count up: 5 + 5 = 10 (geranyl), + 5 = 15 (farnesyl), 15 + 15 = 30 (squalene), fold into rings (lanosterol), shave 3 C → 27 (cholesterol).",
    links: "Essay L14 (regulation), L17 (lowering cholesterol). HMG-CoA also in ketogenesis (pathway 4, mitochondria).",
    sections: [
      S("To mevalonate",
        P("2 Acetyl-CoA → acetoacetyl-CoA: thiolase; + acetyl-CoA → HMG-CoA: HMG-CoA synthase (cytosolic).", "thiolase; hmg coa synthase", SRC),
        P("HMG-CoA + 2 NADPH → mevalonate + CoA-SH: HMG-CoA reductase, the key regulated enzyme (statins).", HMGR + "; mevalonate", SRC),
        B("HMG-CoA ⁻OOC–CH₂–C(OH)(CH₃)–CH₂–CO~SCoA; mevalonate ⁻OOC–CH₂–C(OH)(CH₃)–CH₂–CH₂OH.", "ch2oh|ch2 oh|c oh", SRC)
      ),
      S("To active isoprenes",
        P("Three kinases (mevalonate kinase, phosphomevalonate kinase, pyrophosphomevalonate kinase), each ATP → 5-phospho-, 5-pyrophospho-, 3-phospho-5-pyrophosphomevalonate.", "mevalonate kinase; phosphomevalonate kinase|pyrophosphomevalonate", SRC),
        P("Pyrophosphomevalonate decarboxylase (− Pi, − CO₂) → isopentenyl pyrophosphate (IPP).", "decarboxylase; isopentenyl", SRC),
        P("IPP isomerase → dimethylallyl pyrophosphate (DMAPP); both are C5 active isoprenes.", "isomerase; dimethylallyl", SRC)
      ),
      S("To cholesterol",
        P("IPP + DMAPP → geranyl-PP (C10) → + IPP → farnesyl-PP (C15): prenyl transferase, head-to-tail, − PPi.", "geranyl; farnesyl; prenyl transferase|prenyltransferase", SRC),
        P("2 Farnesyl-PP → squalene (C30): squalene synthase, NADPH, head-to-head.", "squalene", SRC),
        P("Squalene → lanosterol (C30) (monooxygenase, cyclase, O₂, NADPH) → many steps → cholesterol (C27).", "lanosterol", SRC)
      )
    ]
  }, CH([
    ["Acetyl-CoA to mevalonate", [
      "cholesterol is made mainly in the liver, in the cytosol and ER, using ATP and NADPH",
      "β-ketothiolase joins 2 acetyl-CoA into acetoacetyl-CoA, CH3–CO–CH2–CO~SCoA",
      "cytosolic HMG-CoA synthase adds a third acetyl-CoA",
      "HMG-CoA, –OOC–CH2–C(OH)(CH3)–CH2–CO~SCoA",
      "HMG-CoA reductase in the ER reduces it with 2 NADPH and releases CoA-SH: the key, rate-limiting step, blocked by statins",
      "mevalonate (C6), –OOC–CH2–C(OH)(CH3)–CH2–CH2–OH"
    ]],
    ["Mevalonate to active isoprenes", [
      "mevalonate kinase uses ATP: 5-phosphomevalonate",
      "phosphomevalonate kinase uses ATP: 5-pyrophosphomevalonate",
      "pyrophosphomevalonate kinase uses ATP: 3-phospho-5-pyrophosphomevalonate",
      "pyrophosphomevalonate decarboxylase removes Pi and CO2",
      "isopentenyl pyrophosphate (IPP), CH2=C(CH3)–CH2–CH2–O–PP",
      "isopentenyl pyrophosphate isomerase gives dimethylallyl pyrophosphate (DMAPP), (CH3)2C=CH–CH2–O–PP"
    ]],
    ["Isoprenes to cholesterol", [
      "prenyl transferase joins IPP and DMAPP head-to-tail, releasing PPi: geranyl pyrophosphate (C10)",
      "prenyl transferase adds another IPP: farnesyl pyrophosphate (C15)",
      "squalene synthase joins 2 farnesyl-PP head-to-head with NADPH: squalene (C30)",
      "squalene monooxygenase and cyclase with O2 and NADPH close the rings: lanosterol (C30)",
      "many more steps with NADPH and O2 remove 3 methyl groups",
      "cholesterol (C27)"
    ]]
  ])));

  /* ---------------------------------------------------------------- LP7 */
  pathways.push(X({
    id: 307, day: 10, kind: "pathway", num: 7, topic: "l", lecture: "Pathways",
    q: "Synthesis of bile acids (glycocholic acid).",
    map: [
      L("Liver (ER, mitochondria, peroxisomes)", [
        F("CHOLESTEROL (C27)", "3β-OH, Δ5, 8-C side chain"),
        Z(1, "7α-Hydroxylase (CYP7A1)", "O₂ · NADPH + H⁺ → NADP⁺ · cytochrome P450 · vitamin C · microsomal monooxygenase · RATE-LIMITING", "↓ by bile acids (FXR)"),
        F("7α-HYDROXYCHOLESTEROL", "OH at C3 and C7α"),
        Z(2, "12α-Hydroxylase (CYP8B1)", "O₂ · NADPH + H⁺ → NADP⁺ · decides the cholic branch"),
        F("7α,12α-DIHYDROXY intermediate", "OH at C3, C7α, C12α"),
        Z(3, "Several steps: ring changes + side-chain oxidation", "3β-OH → 3α-OH, Δ5 reduced (5β) · 2 CoA-SH · − propionyl-CoA (3 C)"),
        F("CHOLYL-CoA (C24)", "3α,7α,12α-trihydroxy-5β-cholanoyl–S-CoA"),
        Z(4, "Bile acid-CoA:amino acid N-acyltransferase", "+ glycine (H₂N–CH₂–COOH) · − CoA-SH · peroxisomes"),
        F("GLYCOCHOLIC ACID", "cholyl–CO–NH–CH₂–COOH", "secreted into bile as Na⁺ glycocholate (a bile salt)")
      ]),
      L("Other branches", [
        F("7α-HYDROXYCHOLESTEROL", "no 12α-hydroxylation"),
        Z("", "Several steps", "2 CoA-SH · − propionyl-CoA"),
        F("CHENODEOXYCHOLYL-CoA", "3α,7α-dihydroxy"),
        Z("", "N-Acyltransferase", "+ glycine or taurine"),
        F("GLYCO- / TAUROCHENODEOXYCHOLIC ACID"),
        Z("", "Cholyl-CoA + taurine", "− CoA-SH"),
        F("TAUROCHOLIC ACID", "", "glyco : tauro ≈ 3 : 1"),
        Z("", "Gut bacteria", "deconjugation + 7α-dehydroxylation"),
        F("DEOXYCHOLIC / LITHOCHOLIC ACID", "", "secondary bile acids")
      ])
    ],
    foot: [
      "Key enzyme 7α-hydroxylase: induced by dietary cholesterol, repressed by bile acids through FXR/RXR; active when phosphorylated (opposite of HMG-CoA reductase).",
      "Primary bile acids: cholic and chenodeoxycholic (liver). Conjugated with glycine or taurine: more amphipathic, better detergents, less toxic. 17 enzymes, 4 compartments.",
      "95–98% reabsorbed in the ileum (enterohepatic circulation); ~0.5 g/day lost, the main way to eliminate cholesterol."
    ],
    draw: "As on her slide: cholesterol ring (A, B, C, D, HO at C3) → 7α-hydroxylase (NADPH, O₂, vit C) → 7α-hydroxycholesterol → 12α-hydroxylase → several steps (2 CoA-SH, − propionyl-CoA) → cholyl-CoA → + glycine → glycocholic acid. Side branch without 12α → chenodeoxycholyl-CoA.",
    hook: "Cholesterol goes to the soap factory: 7α-hydroxylase stamps an OH at C7 (O₂, NADPH, vitamin C, the slow step), 12α-hydroxylase stamps one at C12, the side chain is trimmed (3 carbons leave as propionyl-CoA) to cholyl-CoA, and glycine is clipped on: glycocholic acid. Three OHs on one face, a charged tail: the perfect detergent.",
    links: "Essay L18 (bile acids), L17 (elimination of cholesterol).",
    sections: [
      S("Reactions",
        P("Cholesterol → 7α-hydroxycholesterol: 7α-hydroxylase (CYP7A1), O₂, NADPH, cytochrome P450, vitamin C; rate-limiting.", "7 alpha hydroxylase|7a hydroxylase|cyp7a1|7 hydroxylase; nadph|o2|vitamin c", SRC),
        P("12α-Hydroxylase (CYP8B1), O₂, NADPH → 7α,12α-dihydroxy intermediate (cholic branch).", "12 alpha hydroxylase|12a hydroxylase|cyp8b1|12 hydroxylase", SRC),
        P("Several steps with 2 CoA-SH; side chain shortened, propionyl-CoA released → cholyl-CoA (C24).", "cholyl coa; propionyl", SRC),
        P("Cholyl-CoA + glycine → glycocholic acid + CoA-SH: bile acid-CoA:amino acid N-acyltransferase (peroxisomes).", "glycine; glycocholic", SRC)
      ),
      S("Branches and regulation",
        P("Without 12α-hydroxylation → chenodeoxycholyl-CoA → glyco-/taurochenodeoxycholic acid; with taurine → taurocholic acid.", "chenodeoxychol; taur", SRC),
        P("7α-Hydroxylase is repressed by bile acids (FXR), induced by cholesterol; phosphorylated form active.", "fxr|feedback|feed back|bile acids", SRC),
        B("Gut bacteria: deconjugation and 7α-dehydroxylation → secondary deoxycholic and lithocholic acids.", "deoxycholic|lithocholic", SRC)
      )
    ]
  }, CH([
    ["To 7α-hydroxycholesterol", [
      "cholesterol (C27) in the liver",
      "7α-hydroxylase (CYP7A1), a microsomal monooxygenase with cytochrome P450, uses O2, NADPH and vitamin C",
      "this is the rate-limiting step, repressed by bile acids through FXR",
      "7α-hydroxycholesterol"
    ]],
    ["To cholyl-CoA", [
      "12α-hydroxylase (CYP8B1) adds an OH at C12 with O2 and NADPH",
      "the 3β-OH becomes 3α, the double bond is reduced",
      "the side chain is oxidised and shortened with 2 CoA-SH, 3 carbons leave as propionyl-CoA",
      "cholyl-CoA (C24), OH groups at 3α, 7α and 12α",
      "without the 12-OH the same route gives chenodeoxycholyl-CoA"
    ]],
    ["Conjugation", [
      "in peroxisomes bile acid-CoA:amino acid N-acyltransferase attaches glycine and releases CoA-SH",
      "glycocholic acid, cholyl–CO–NH–CH2–COOH",
      "with taurine instead it gives taurocholic acid, glyco to tauro about 3 to 1",
      "secreted into bile as sodium salts, bile salts",
      "in the gut bacteria make secondary bile acids: deoxycholic and lithocholic"
    ]]
  ])));

  /* ---------------------------------------------------------------- LP8 */
  pathways.push(X({
    id: 308, day: 7, kind: "pathway", num: 8, topic: "l", lecture: "Pathways",
    q: "Triglyceride synthesis - metabolic pathway and regulation.",
    map: [
      L("Substrates", [
        F("GLYCEROL (liver)", "CH₂OH–CHOH–CH₂OH"),
        Z("a", "Glycerol kinase", "ATP → ADP · liver, kidney (not adipose)"),
        F("GLYCEROL-3-PHOSPHATE", "CH₂OH–CHOH–CH₂–O–PO₃H₂"),
        F("DIHYDROXYACETONE PHOSPHATE (DHAP, from glycolysis)", "CH₂OH–CO–CH₂–O–PO₃H₂"),
        Z("b", "Glycerol-3-phosphate dehydrogenase", "NADH + H⁺ → NAD⁺ · adipose tissue and liver"),
        F("GLYCEROL-3-PHOSPHATE", "CH₂OH–CHOH–CH₂–O–PO₃H₂"),
        F("FATTY ACID", "R–COOH"),
        Z("c", "Acyl-CoA synthetase", "ATP + CoA-SH → AMP + PPi"),
        F("ACYL-CoA", "R–CO~SCoA")
      ]),
      L("Synthesis of TAG (ER)", [
        F("GLYCEROL-3-PHOSPHATE", "CH₂OH–CHOH–CH₂–O–PO₃H₂"),
        Z(1, "Glycerol-3-phosphate acyltransferase (GPAT)", "+ R₁–CO~SCoA · − CoA-SH · REGULATORY: dephosphorylated = active (insulin), phosphorylated = inactive (glucagon)"),
        F("LYSOPHOSPHATIDATE (1-acylglycerol-3-phosphate, monoacylglycerol-3-P)", "CH₂–O–CO–R₁ · CHOH · CH₂–O–PO₃H₂"),
        Z(2, "Acylglycerol-3-phosphate acyltransferase", "+ R₂–CO~SCoA · − CoA-SH"),
        F("PHOSPHATIDATE (phosphatidic acid)", "CH₂–O–CO–R₁ · CH–O–CO–R₂ · CH₂–O–PO₃H₂", "branch point: → glycerophospholipids (via CDP-DAG)"),
        Z(3, "Phosphatidate phosphatase", "+ H₂O · − Pi"),
        F("1,2-DIACYLGLYCEROL", "CH₂–O–CO–R₁ · CH–O–CO–R₂ · CH₂OH", "→ phosphatidylcholine, phosphatidylethanolamine"),
        Z(4, "Diacylglycerol acyltransferase (DGAT)", "+ R₃–CO~SCoA · − CoA-SH · expression ↑ by insulin and glucose"),
        F("TRIACYLGLYCEROL", "CH₂–O–CO–R₁ · CH–O–CO–R₂ · CH₂–O–CO–R₃")
      ])
    ],
    foot: [
      "Liver → TAG packed into VLDL; adipose → stored; enterocytes use the 2-monoacylglycerol pathway (2-MAG + acyl-CoA → DAG → TAG, monoacylglycerol acyltransferase) → chylomicrons.",
      "Regulation: insulin ↑ (glucose uptake via GLUT4 → DHAP → glycerol-3-P; GPAT dephosphorylated; LPL ↑; DGAT ↑); glucagon/adrenaline ↓ (GPAT phosphorylated). Fructose in the liver feeds glycerol-3-P and boosts TAG synthesis.",
      "Adipose tissue has almost no glycerol kinase, so it needs glucose (glycolysis → DHAP) to store fat."
    ],
    draw: "Left: two sources of glycerol-3-P (glycerol kinase in liver; DHAP + NADH by glycerol-3-P DH in adipose and liver) and acyl-CoA (acyl-CoA synthetase). Right: glycerol-3-P → + acyl-CoA → lysophosphatidate → + acyl-CoA → phosphatidate → − Pi → DAG → + acyl-CoA → TAG, with the regulation note on GPAT.",
    hook: "Build TAG on a 3-carbon coat hanger: glycerol-3-P. Hang one fatty acid (GPAT, the step insulin controls), a second (now it's phosphatidate, the crossroads to phospholipids), take the phosphate off (phosphatase) and hang the third (DGAT). Liver gets its hanger from glycerol kinase; fat cells must make it from glucose (DHAP), which is why fat storage needs insulin and sugar.",
    links: "Essay L13 (TAG breakdown), L24 (liver), L1 (enterocyte re-esterification).",
    sections: [
      S("Substrates",
        P("Glycerol-3-phosphate: from glycerol by glycerol kinase (liver, ATP) or from DHAP by glycerol-3-phosphate dehydrogenase (NADH; adipose and liver).", "glycerol kinase; glycerol 3 phosphate dehydrogenase|dhap", SRC),
        P("Fatty acids activated to acyl-CoA by acyl-CoA synthetase (ATP → AMP + PPi).", "acyl coa synthetase|acyl coa", SRC)
      ),
      S("Reactions",
        P("Glycerol-3-P + acyl-CoA → lysophosphatidate (1-acylglycerol-3-P): glycerol-3-phosphate acyltransferase.", "acyltransferase; lysophosphatid|monoacylglycerol 3", SRC),
        P("Lysophosphatidate + acyl-CoA → phosphatidate: acylglycerol-3-phosphate acyltransferase.", "phosphatid", SRC),
        P("Phosphatidate → 1,2-diacylglycerol + Pi: phosphatidate phosphatase.", "phosphatase; diacylglycerol", SRC),
        P("DAG + acyl-CoA → TAG: diacylglycerol acyltransferase.", "diacylglycerol acyltransferase|dgat|acyltransferase; triacylglycerol|tag|triglycerid", SRC),
        B("Phosphatidate is the branch point to glycerophospholipids.", "branch|phospholipid", SRC)
      ),
      S("Regulation",
        P("Insulin stimulates: glucose uptake (GLUT4) → glycerol-3-P; GPAT dephosphorylated (active); DGAT expression ↑.", "insulin; dephosphorylat|glut4|active", SRC),
        P("Glucagon (and adrenaline) inhibit: GPAT phosphorylated (inactive).", "glucagon; phosphorylat|inactive", SRC),
        B("Enterocytes: 2-monoacylglycerol pathway; liver: fructose boosts glycerol-3-P and TAG.", "monoacylglycerol|fructose", SRC)
      )
    ]
  }, CH([
    ["Substrates", [
      "TAG are made from glycerol-3-phosphate and acyl-CoA, in the ER of liver and adipose tissue",
      "in the liver glycerol kinase phosphorylates glycerol with ATP",
      "in adipose tissue and liver glycerol-3-phosphate dehydrogenase reduces DHAP from glycolysis with NADH",
      "glycerol-3-phosphate, CH2OH–CHOH–CH2–O–PO3H2",
      "acyl-CoA synthetase activates fatty acids with ATP and CoA, giving AMP and PPi"
    ]],
    ["Synthesis of TAG", [
      "glycerol-3-phosphate acyltransferase adds the first acyl-CoA, releasing CoA-SH",
      "lysophosphatidate (1-acylglycerol-3-phosphate)",
      "acylglycerol-3-phosphate acyltransferase adds the second acyl-CoA",
      "phosphatidate (phosphatidic acid), the branch point to glycerophospholipids",
      "phosphatidate phosphatase removes the phosphate",
      "1,2-diacylglycerol",
      "diacylglycerol acyltransferase adds the third acyl-CoA",
      "triacylglycerol"
    ]],
    ["Regulation", [
      "insulin stimulates TAG synthesis",
      "insulin brings glucose in through GLUT4, giving DHAP and glycerol-3-P",
      "insulin keeps glycerol-3-P acyltransferase dephosphorylated and active, and raises DGAT and LPL",
      "glucagon and adrenaline phosphorylate and inactivate glycerol-3-P acyltransferase",
      "in enterocytes TAG are rebuilt from 2-monoacylglycerol by monoacylglycerol acyltransferase",
      "in the liver fructose feeds glycerol-3-P and boosts TAG synthesis"
    ]]
  ])));

  window.LIPIDS = {
    topic: "l",
    title: "Lipids",
    lectures: {
      L26: "Lecture 26: Lipids, digestion and absorption",
      L27: "Lecture 27: Lipid transport, lipoproteins",
      L28: "Lecture 28: β-oxidation of fatty acids",
      L29: "Lecture 29: Ketone bodies, ketosis",
      L30: "Lecture 30: Biosynthesis of fatty acids",
      L31: "Lecture 31: Unsaturated fatty acids, eicosanoids",
      L32: "Lecture 32: TAG, phospho- and sphingolipids",
      L33: "Lecture 33: Cholesterol synthesis and regulation",
      L34: "Lecture 34: Bile acids, steroid hormones, vitamin D",
      L35: "Lecture 35: Tissues and hormones in lipid metabolism",
      L36: "Lecture 36: Diseases of lipid metabolism"
    },
    essays: essays,
    pathways: pathways
  };

  // One boss per lipid essay and pathway (same look as bosses.js).
  if (window.BOSSES) {
    var NB = {
      201: { arch: "blob", c1: "#ffe9a8", c2: "#c99a1e", glow: "#ff5c8a", label: "CM", name: "Chylo the Barge", title: "Fattest Ship in the Lymph", taunts: ["I sail past your liver!", "apoB-48 or B-100? Choose!"] },
      202: { arch: "golem", c1: "#ffc6a8", c2: "#b5532a", glow: "#5cf2ff", label: "LDL", name: "Lord LDL", title: "the Plaque Builder", taunts: ["Bad cholesterol, coming through!", "Which apo opens the receptor?"] },
      203: { arch: "serpent", c1: "#b9f2c0", c2: "#2f8a43", glow: "#ffb02e", label: "LPL", name: "The Lipase Hydra", title: "Four Heads, One Port", taunts: ["LPL, hepatic lipase, LCAT... which head bit you?", "Who switches me on?"] },
      204: { arch: "ghost", c1: "#d7c9ff", c2: "#5a3fc0", glow: "#fff176", label: "Apo", name: "Apo Phantom", title: "Thief of Badges", taunts: ["C-II or C-III? Activate or inhibit?", "E4 says you'll forget!"] },
      205: { arch: "demon", c1: "#ffb3c7", c2: "#a3164a", glow: "#7cf2c4", label: "CPT", name: "Carnitine Bouncer", title: "Keeper of the Inner Door", taunts: ["No wristband, no entry!", "Malonyl-CoA told me to stop you."] },
      206: { arch: "ghost", c1: "#ffd8a8", c2: "#c2560c", glow: "#57e3ff", label: "MCAD", name: "The Hypoketotic Haunt", title: "Starver of Infants", taunts: ["Low sugar and no ketones. Why?", "CPT I or CPT II? Liver or muscle?"] },
      207: { arch: "crystal", c1: "#ff9e9e", c2: "#8f1d2c", glow: "#fff1a8", label: "KB", name: "Ketoacid Kraken", title: "Drinker of Buffers", taunts: ["Your pH is sinking!", "Blood or urine, which counts?"] },
      208: { arch: "serpent", c1: "#ffe08a", c2: "#b5651d", glow: "#6bf0ff", label: "Cit", name: "Citrate Smuggler", title: "Runner of the Shuttle", taunts: ["Acetyl-CoA can't cross. I can.", "Where does your NADPH come from?"] },
      209: { arch: "golem", c1: "#c8f7ff", c2: "#1f7a99", glow: "#ff4d6d", label: "ACC", name: "The Carboxylase Colossus", title: "Gatekeeper of Fat", taunts: ["Citrate makes me stronger!", "Phosphorylated means... what?"] },
      210: { arch: "golem", c1: "#e0e0e0", c2: "#4a4f59", glow: "#ffcf3f", label: "FAS", name: "The Synthase Twins", title: "Head-to-Tail Factory", taunts: ["Seven domains, one arm. Name them!", "What's on my ACP arm?"] },
      211: { arch: "ghost", c1: "#ffd1f0", c2: "#b0247a", glow: "#b6ff5c", label: "PG", name: "The Eicosa-Siren", title: "Voice of Local Hormones", taunts: ["TXA₂ or PGI₂? Clot or flow?", "Twenty carbons of pain!"] },
      212: { arch: "demon", c1: "#ffb08a", c2: "#c2410c", glow: "#9ab0ff", label: "COX", name: "Cox the Twin-Faced", title: "Lord of Inflammation", taunts: ["Aspirin? I'll make more... unless I'm a platelet.", "COX-1 or COX-2?"] },
      213: { arch: "blob", c1: "#fff3c4", c2: "#c9a10a", glow: "#ff3d71", label: "HSL", name: "The Vault of Lard", title: "Hoarder of TAG", taunts: ["Insulin locks my vault!", "Who phosphorylates my lipase?"] },
      214: { arch: "crystal", c1: "#a8e0ff", c2: "#155e8f", glow: "#ffb02e", label: "HMGR", crown: true, name: "Reductase Rex", title: "King of Mevalonate", taunts: ["SREBP obeys only me!", "Statins can't stop all of me!"] },
      215: { arch: "golem", c1: "#c9e8b0", c2: "#4f7a2a", glow: "#ff5c8a", label: "LDLR", name: "The Doorkeeper", title: "Warden of Endocytosis", taunts: ["Full of cholesterol? No more doors!", "apoB-100 is the key. Got it?"] },
      216: { arch: "blob", c1: "#ffdfb0", c2: "#a15c1a", glow: "#ff2e63", label: "oxLDL", name: "Foam Cell Fiend", title: "Clogger of Arteries", taunts: ["I eat oxLDL and never stop!", "Fatty streak, fibrous cap, rupture!"] },
      217: { arch: "ghost", c1: "#d9d2c4", c2: "#6b5b45", glow: "#57e3ff", label: "Chol", name: "The Unburnable", title: "Ring That Never Breaks", taunts: ["You can't break my rings!", "Statin, sequestrant, fibrate... which does what?"] },
      218: { arch: "serpent", c1: "#d8ff9e", c2: "#5c8a12", glow: "#ff6b6b", label: "BA", name: "Bile Basilisk", title: "the Emulsifier", taunts: ["7α or 12α? Which comes first?", "FXR silences your factory!"] },
      219: { arch: "demon", c1: "#ffcf8a", c2: "#9c5a0c", glow: "#7cf2c4", label: "Cort", crown: true, name: "Cortisol Tyrant", title: "Three-Storey Lord", taunts: ["Salt, sugar, sex! Which zone?", "Desmolase cuts first!"] },
      220: { arch: "ghost", c1: "#ffc4dd", c2: "#a3245e", glow: "#fff176", label: "E2", name: "Aromatase Enchantress", title: "Shaper of Hormones", taunts: ["Theca or granulosa?", "LH or FSH? Feedback or surge?"] },
      221: { arch: "serpent", c1: "#a8c8ff", c2: "#2b4a9e", glow: "#ffd23f", label: "Ang II", name: "Angiotensin Wyrm", title: "Squeezer of Vessels", taunts: ["Renin, ACE, aldosterone... in order!", "Your pressure is mine!"] },
      222: { arch: "blob", c1: "#fff7e0", c2: "#b8860b", glow: "#ff4d6d", label: "WAT", name: "Adipos the Organ", title: "Not Just a Storage Room", taunts: ["Brown or white? Heat or store?", "Name my adipokines!"] },
      223: { arch: "crystal", c1: "#ffe1a8", c2: "#c47f0f", glow: "#4dd2ff", label: "Lep", name: "Leptin Lich", title: "Lord of Satiety", taunts: ["Your brain ignores me (resistance)!", "Adiponectin falls when you grow."] },
      224: { arch: "golem", c1: "#c9a6a6", c2: "#5b2c2c", glow: "#ffcf3f", label: "Liver", crown: true, name: "The Hepatic Overlord", title: "Headquarters of Lipids", taunts: ["I make ketones but never eat them!", "VLDL can't leave? Fatty liver!"] },
      301: { arch: "serpent", c1: "#9ff0e0", c2: "#127a6a", glow: "#ff8a3d", label: "β-ox", name: "The Spiral Serpent", title: "Four Moves Per Turn", taunts: ["Oxidise, hydrate, oxidise... then?", "How many turns for palmitate?"] },
      302: { arch: "crystal", c1: "#e2c8ff", c2: "#6b2fa8", glow: "#9cff57", label: "B₁₂", name: "Methylmalonyl Mirage", title: "the Odd One", taunts: ["Biotin, epimerase, mutase. Order!", "No B₁₂, no succinyl-CoA!"] },
      303: { arch: "golem", c1: "#b0e0c8", c2: "#2a6b4f", glow: "#ff4757", label: "FA", name: "Palmitate Golem", title: "Built in Seven Laps", taunts: ["Condense, reduce, dehydrate, reduce!", "How many NADPH?"] },
      304: { arch: "ghost", c1: "#ffd0b0", c2: "#b4471a", glow: "#5cf2ff", label: "HMG", name: "Keto Wraith", title: "Born in the Liver", taunts: ["Synthase, then lyase!", "Where does acetone go?"] },
      305: { arch: "blob", c1: "#ffe6b0", c2: "#b07a10", glow: "#ff5ca8", label: "AcAc", name: "Thiophore", title: "the Liver's Missing Enzyme", taunts: ["The liver can't eat its own cooking!", "Who gives me CoA?"] },
      306: { arch: "crystal", c1: "#ffeaa8", c2: "#a86b00", glow: "#ff2e63", label: "IPP", crown: true, name: "Isoprene Emperor", title: "Counter of Carbons", taunts: ["5, 10, 15, 30, 27!", "Three kinases and then?"] },
      307: { arch: "serpent", c1: "#e8ff9e", c2: "#6b8a12", glow: "#a86bff", label: "GCA", name: "Glycocholic Gorgon", title: "Clipped with Glycine", taunts: ["7α first! Then 12α!", "Which carbons leave as propionyl-CoA?"] },
      308: { arch: "golem", c1: "#fff0c4", c2: "#a8780c", glow: "#57e3ff", label: "TAG", name: "The Coat-Hanger Golem", title: "Three Fats on Glycerol", taunts: ["Phosphatidate is the crossroads!", "Insulin or glucagon on GPAT?"] }
    };
    NB.final = { arch: "crystal", c1: "#ffe08a", c2: "#b5651d", glow: "#ff2e63", label: "C4+5", crown: true, name: "The Colloquium", title: "Final boss", taunts: ["One pathway, one question, 90 minutes. Ready?", "Formulas, cofactors, enzymes. All of them."] };
    for (var k in NB) window.BOSSES[k] = NB[k];
  }
})();
