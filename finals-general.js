/*
  Finals pack, Section I: General biochemistry, proteins, enzymes, vitamins and bioenergetics.
  Source: Trakia University lectures 1–3, 5–17 (2025), checked against BRS Biochemistry for clinical correlates.
  Each chapter is an essay (Learn, games, recall, On call) plus a story chapter (setting, cast, plot, regulation,
  disease, connections, exam angle) and a rapid-fire table for quizzing each other.
  Made by Ibad Siddiqui.
*/
(function () {
  "use strict";
  var P = function (s, k, src, note) { return { tier: "pass", s: s, k: k, src: src, note: note }; };
  var B = function (s, k, src, note) { return { tier: "boost", s: s, k: k, src: src, note: note }; };
  var S = function (h) { return { h: h, atoms: Array.prototype.slice.call(arguments, 1) }; };
  var CH = function (parts) {
    var links = [], starts = [];
    parts.forEach(function (p) { starts.push([links.length, p[0]]); links.push.apply(links, p[1]); });
    return { chain: links.join(" → "), parts: starts };
  };
  var X = function (o, ch) { for (var k in ch) o[k] = ch[k]; return o; };
  var essays = [];
  window.TOPIC_PACKS = window.TOPIC_PACKS || [];
  window.TOPIC_PACKS.push({ key: "pe", name: "Proteins, enzymes & vitamins", short: "Proteins", pre: "PE", word: "Topic", order: 10 });
  window.TOPIC_PACKS.push({ key: "be", name: "Bioenergetics", short: "Energy", pre: "BE", word: "Topic", order: 11 });

  /* ---------------------------------------------------------------- PE1 */
  essays.push(X({
    id: 401, num: "1", topic: "pe", lecture: "F1", day: 1,
    q: "Chemical composition of living organisms. Basic and derived organic structures - chemical structure and biological role of carbohydrates, lipids, nucleic acids.",
    draw: "Three columns: Carbohydrates (mono → di → poly; aldose/ketose; pyranose/furanose; α/β anomers) · Lipids (saponifiable: TAG, glycerophospholipids, sphingolipids, cholesterol esters / non-saponifiable: steroids, isoprenoids, eicosanoids) · Proteins (functions, iso-/allo-/heteroproteins). Under them a row of bonds: ester, ether, O-glycosidic, N-glycosidic, peptide, anhydride.",
    hook: "Every living thing is built from the same LEGO box: water, sugars, fatty acids, amino acids and nucleotides. The LEGO studs are the bonds: ester, ether, glycosidic, peptide and anhydride. Sugars are sweet keys that turn into rings and flip between α and β. Lipids are the oily crowd that hates water. Proteins are the workers that do almost every job in the cell.",
    links: "Amino acids and protein structure in PE2a–PE2b, plasma proteins in PE3, enzymes from PE5.",
    setting: "Everywhere: cells and extracellular fluid. Adults are about 60% water, newborns about 80%. Macroelements (K, Na, Ca, Mg, P, Cl, S) and microelements (Fe, Cu, Co, Zn, I, F, Mn) are present as ions.",
    cast: [["Glucose, galactose, ribose", "Aldoses: carbonyl is an aldehyde (–CHO)"], ["Fructose", "A ketose (C=O), forms a furanose ring"], ["Glycogen", "Animal store: α1→4 chains, α1→6 branches every 8–10 residues"], ["Cellulose", "β1→4 glucose, dietary fibre we can't digest"], ["GAG (hyaluronic acid, heparan sulfate, heparin)", "Unbranched heteropolysaccharides of the extracellular matrix; heparin is an anticoagulant"], ["TAG", "Neutral fat: glycerol + 3 fatty acids, ester bonds"], ["Glycerophospholipids", "Lecithins (PC), cephalins (PE, PS), PI, cardiolipin, plasmalogens"], ["Sphingolipids", "Sphingosine → ceramide → sphingomyelin, cerebrosides, globosides, gangliosides"], ["Essential fatty acids", "Linoleic 18:2 Δ9,12 and α-linolenic 18:3 Δ9,12,15"], ["Proteins", "Final product of DNA → mRNA → protein; most abundant macromolecules"]],
    twists: ["Only D-sugars and L-amino acids are used physiologically: shape decides function.", "Sugars spontaneously switch between α and β anomers in solution (**mutarotation**).", "One gene can give isoproteins in different tissues of the same person; different alleles give alloproteins (polymorphisms, SNPs)."],
    disease: ["**Pathobiochemistry** is the study of molecular causes of disease: disordered biomolecules, reactions or their regulation.", "Missing essential fatty acids → you can't make arachidonic acid → fewer eicosanoids.", "Alloproteins from SNPs explain why people differ in disease risk and drug response (e.g. α1-antitrypsin variants, PE3)."],
    connect: ["Glycogen is the store used in glycogenolysis and blood glucose control (carbohydrate section).", "TAG, phospholipids and cholesterol are the subjects of the lipid section; eicosanoids come from arachidonic acid.", "Nucleotides are linked by ester and N-glycosidic bonds; the anhydride bond of ATP is the macroergic bond of bioenergetics (BE12)."],
    angle: ["Know the bond for each polymer: glycogen = O-glycosidic, proteins = peptide, nucleic acids = ester + N-glycosidic, ATP = anhydride.", "Be able to draw glucose in Fischer and Haworth form and mark the anomeric carbon."],
    rapid: [["**Sucrose**", "α-Glc(1→2)β-Fru", "Non-reducing (both anomeric C used)", "Sucrase deficiency → diarrhoea", "Table sugar holds hands head to head"], ["**Lactose**", "β-Gal(1→4)Glc", "Milk sugar", "Lactase deficiency → lactose intolerance", "Milk = galactose + glucose"], ["**Maltose**", "α-Glc(1→4)Glc", "From starch digestion", "–", "Malt = two glucoses"], ["**Glycogen**", "α1→4 + α1→6 branches (8–10 residues)", "Branched = many ends to cut fast", "Glycogen storage diseases", "A Christmas tree of glucose"], ["**Cellulose**", "β1→4 glucose", "We have no β-glucosidase for it", "Fibre: helps gut motility", "Paper we can't digest"], ["**Heparin**", "Sulfated GAG", "Anticoagulant", "Used to prevent clots", "The GAG that thins blood"], ["**Linoleic acid**", "18:2 Δ9,12 (ω6)", "Essential: we lack Δ12 desaturase", "Deficiency: dermatitis", "The essential two-bond 18"], ["**Sphingomyelin**", "Sphingosine + FA + phosphocholine", "Myelin sheath lipid", "Niemann–Pick (sphingomyelinase deficiency)", "Sphingo = the myelin wrapper"]],
    sections: [
      S("Composition and bonds",
        P("All organisms are made of the same compounds: water, carbohydrates, carboxylic acids, amino acids and proteins, lipids, nucleotides and nucleic acids.", "water; carbohydrate; lipid; protein|amino acid; nucleotide|nucleic", "L1"),
        P("Building blocks are joined by ester (TAG, phospholipids, Glc-6-P, nucleic acids), ether, O-glycosidic (polysaccharides), N-glycosidic (nucleosides), peptide (proteins) and anhydride (pyrophosphate in ATP, NAD⁺) bonds.", "ester; glycosidic; peptide; anhydride|pyrophosphate", "L1"),
        P("Biopolymers: homopolymers (glycogen, starch, cellulose) and heteropolymers (proteins, nucleic acids, GAG).", "homo|homopolymer|homobiopolymer; hetero", "L1"),
        B("Water is about 60% of adults and 80% of newborns; macroelements K, Na, Ca, Mg, P, Cl, S; microelements Fe, Cu, Co, Zn, I, F, Mn.", "60; macroelement|microelement", "L1")
      ),
      S("Carbohydrates",
        P("Carbohydrates are polyhydroxy aldehydes (aldoses: glucose, galactose, ribose) or polyhydroxy ketones (ketoses: fructose); mono-, oligo- (2–10) and polysaccharides.", "aldose|aldehyde; ketose|ketone; monosaccharide|oligosaccharide|polysaccharide", "L1"),
        P("They have chiral carbons: D/L form is set by the chiral C farthest from the carbonyl; physiological sugars are D; epimers differ at one C*, enantiomers are mirror images.", "chiral|asymmetric; epimer|enantiomer|d form|d and l", "L1"),
        P("Hexoses and pentoses form rings: pyranose (glucose, galactose) and furanose (fructose, ribose); the anomeric carbon gives α and β anomers, which interconvert by mutarotation.", "pyranose|furanose; anomer; mutarotation", "L1"),
        P("Disaccharides: sucrose α-Glc(1→2)β-Fru, lactose β-Gal(1→4)Glc, maltose α-Glc(1→4)Glc.", "sucrose; lactose; maltose", "L1"),
        P("Glycogen: α1→4 with α1→6 branches every 8–10 residues (glucose store); starch = amylose + amylopectin; cellulose β1→4 (fibre); GAG are unbranched heteropolysaccharides of the matrix, heparin is an anticoagulant.", "glycogen; cellulose|starch; gag|glycosaminoglycan|hyaluronic|heparin", "L1")
      ),
      S("Lipids",
        P("Lipids: hydrophobic compounds soluble in organic solvents; some are amphiphilic; many are esters or amides of fatty acids.", "hydrophobic|organic solvent|insoluble; amphiphilic|amphipathic|fatty acid", "L1"),
        P("Natural fatty acids have an even number of C (16–22), are unbranched, and unsaturated ones are cis; essential: linoleic (18:2) and α-linolenic (18:3).", "essential; linoleic|linolenic", "L1"),
        P("Saponifiable lipids: TAG, glycerophospholipids (lecithins, cephalins, PI, cardiolipin, plasmalogens), sphingolipids (sphingomyelin, cerebrosides, gangliosides), cholesterol esters.", "saponifiable; glycerophospholipid|phospholipid|lecithin; sphingo", "L1"),
        P("Non-saponifiable lipids: steroids (cholesterol, bile acids), isoprenoids, eicosanoids (prostaglandins, thromboxanes, leukotrienes).", "non saponifiable|nonsaponifiable|unsaponifiable; steroid|cholesterol; eicosanoid|prostaglandin", "L1")
      ),
      S("Proteins and their variants",
        P("Proteins are the most abundant macromolecules and the final products of the flow DNA → mRNA → protein.", "abundant|macromolecule; dna|mrna", "L1"),
        P("Functions: structural, catalytic (enzymes), transport (Hb, transferrin, ceruloplasmin, albumin, RBP, transcortin), regulatory (hormones, growth factors, cytokines), defence, contractile, energy (ETC).", "structural; catalytic|enzyme; transport; regulatory|hormone; defen|antibod; contract", "L1"),
        P("Isoproteins: same individual, different tissues; alloproteins: different individuals (polymorphisms, SNPs); heteroproteins: different species.", "isoprotein|isoenzyme; alloprotein|alloenzyme|polymorph; heteroprotein|heteroenzyme|species", "L1")
      )
    ]
  }, CH([
    ["Composition and bonds", [
      "biochemistry studies the molecules of life, their reactions and how they are regulated; pathobiochemistry studies what goes wrong in disease",
      "all organisms are built from the same compounds: water, carbohydrates, carboxylic acids, amino acids and proteins, lipids, nucleotides and nucleic acids",
      "water is about 60% of an adult and 80% of a newborn",
      "macroelements K, Na, Ca, Mg, P, Cl, S and microelements Fe, Cu, Co, Zn, I, F, Mn are present as ions",
      "small building blocks are joined into bigger molecules by a few bond types",
      "ester bonds (TAG, phospholipids, glucose-6-phosphate, nucleic acids) and the rarer ether bonds",
      "O-glycosidic bonds join sugars, N-glycosidic bonds join base and sugar in nucleosides",
      "peptide bonds join amino acids, anhydride bonds are the pyrophosphate bonds of ATP and NAD+",
      "biopolymers are homopolymers (glycogen, starch, cellulose) or heteropolymers (proteins, nucleic acids, GAG)"
    ]],
    ["Carbohydrates", [
      "carbohydrates are polyhydroxy aldehydes or ketones",
      "aldoses (glucose, galactose, ribose) and ketoses (fructose); trioses, tetroses, pentoses, hexoses, heptoses",
      "monosaccharides, oligosaccharides (2–10 units) and polysaccharides",
      "every monosaccharide has a chiral carbon, the farthest one from the carbonyl decides D or L, our sugars are D",
      "epimers differ at one chiral carbon, enantiomers are mirror images",
      "hexoses and pentoses close into rings: pyranose (glucose, galactose) and furanose (fructose, ribose)",
      "ring closure makes the anomeric carbon with a reactive glycosidic OH, giving α and β anomers that interconvert by mutarotation",
      "sucrose is α-glucose(1-2)β-fructose, lactose is β-galactose(1-4)glucose, maltose is α-glucose(1-4)glucose",
      "glycogen: α1-4 chains with α1-6 branches every 8–10 residues, the animal store of glucose",
      "starch (amylose + amylopectin) is the main dietary carbohydrate, cellulose (β1-4 bonds) is fibre for gut motility",
      "GAG (hyaluronic acid, heparan sulfate, dermatan sulfate, heparin) build the extracellular matrix, heparin is an anticoagulant",
      "derivatives: oxidised (glucuronic acid), reduced (deoxyribose), amino sugars, phosphorylated sugars, glycoproteins and glycolipids"
    ]],
    ["Lipids", [
      "lipids are hydrophobic, soluble in organic solvents, some are amphiphilic",
      "many are esters or amides of fatty acids, saturated, monounsaturated or polyunsaturated",
      "natural fatty acids have an even number of carbons (16, 18, 20, 22), are unbranched, unsaturated ones are cis",
      "essential fatty acids: linoleic (18:2 Δ9,12) and α-linolenic (18:3 Δ9,12,15), also arachidonic, EPA and DHA",
      "saponifiable lipids: TAG, glycerophospholipids (lecithins, cephalins, PI, cardiolipin, plasmalogens), sphingolipids and cholesterol esters",
      "sphingosine plus a fatty acid gives ceramide, which becomes sphingomyelin or the glycosphingolipids (cerebrosides, globosides, gangliosides)",
      "non-saponifiable lipids: steroids (cholesterol, bile acids), isoprenoids and eicosanoids (prostaglandins, prostacyclins, thromboxanes, leukotrienes)"
    ]],
    ["Proteins and their variants", [
      "proteins are the most abundant biological macromolecules, the final products of DNA to mRNA to protein",
      "structural (membranes, matrix), catalytic (all enzymes), transport (haemoglobin, transferrin, ceruloplasmin, albumin, retinol-binding protein, transcortin)",
      "regulatory (pituitary hormones, growth factors, cytokines), defence (antibodies, complement, clotting factors)",
      "contractile (actin, myosin, troponin, tropomyosin) and energy production (proteins of the electron transport chain)",
      "isoproteins: variants in one individual, in different tissues",
      "alloproteins: variants in different individuals of one species, from polymorphisms and SNPs",
      "heteroproteins: the same protein in different species"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE2a */
  essays.push(X({
    id: 402, num: "2a", topic: "pe", lecture: "F2", day: 1,
    q: "Structure and properties of amino acids. Biologically important peptides. (Syllabus topic 2, part a)",
    draw: "Zwitterion H₃N⁺–CH(R)–COO⁻ in the middle. Around it four boxes: non-polar aliphatic (Gly, Ala, Val, Leu, Ile, Met, Pro) · aromatic (Phe, Trp; Tyr polar) · polar uncharged (Ser, Thr, Cys, Asn, Gln) · charged (− Asp, Glu; + Lys, Arg, His). Titration curve with pK₁, pK₂ and pI = (pK₁+pK₂)/2. Peptide list: glutathione (3), enkephalin (5), oxytocin/ADH (9), glucagon (29), insulin (51).",
    hook: "Every amino acid is the same person with a different hat. The body is the same: an α-carbon holding an amino group, a carboxyl group, a hydrogen and the R-group hat. In water it wears both charges at once, a zwitterion, so it can act as an acid or a base. The hat decides the personality: oily (non-polar), shy-but-friendly (polar), negative or positive. At the pI the charges cancel, so it stands still in an electric field. String them together with peptide bonds and you get messengers like insulin, oxytocin and glutathione.",
    links: "Peptide bond and protein structure in PE2b, plasma proteins in PE3, glutathione as antioxidant in BE16.",
    setting: "Free amino acids in cells and plasma; 20 L-α-amino acids are proteogenic (used by ribosomes). Some (ornithine, citrulline, homocysteine) are never built into proteins.",
    cast: [["Glycine", "Smallest, R = H, not chiral"], ["Proline", "Imino acid, breaks α-helices"], ["Cysteine", "–SH group, makes disulfide bridges"], ["Tyrosine", "Polar aromatic; precursor of thyroid hormones and catecholamines"], ["Histidine", "Positive R group (imidazole), buffers near pH 7"], ["Glutamate", "Negative R group; also a neurotransmitter"], ["Glutathione (γ-Glu-Cys-Gly)", "Tripeptide antioxidant, gives 2 H for reductions, detoxifies xenobiotics"], ["Insulin", "51 aa: A chain 21 + B chain 30"]],
    twists: ["pH controls charge: below the pI an amino acid is positive, above it negative, at the pI neutral.", "Essential amino acids must come from food: Val, Leu, Ile, Lys, Met, Phe, Thr, Trp; Arg and His are conditionally essential."],
    disease: ["Missing an essential amino acid in the diet stops protein synthesis → negative nitrogen balance.", "Homocysteine (non-protein amino acid) is a cardiovascular risk factor (oxidises DDAH, BE16).", "Phalloidin and amanitin (8 aa) from death cap mushrooms are toxic peptides."],
    connect: ["Tyrosine → thyroid hormones and catecholamines; glutamate → GABA (N-compounds section).", "Electrophoresis of proteins depends on the pI of their amino acid residues (PE2b, PE3).", "Glutathione is the cofactor of glutathione peroxidase in antioxidant defence (BE16)."],
    angle: ["Be able to classify all 20 amino acids by their R group and name the essential ones.", "Calculate pI for a simple amino acid: (pK₁ + pK₂)/2, e.g. alanine."],
    rapid: [["**Glycine**", "R = H", "Only non-chiral amino acid", "–", "Gly the ghost: no side chain"], ["**Proline**", "Imino acid (ring)", "Breaks α-helix; hydroxylated in collagen (vit C)", "Scurvy when hydroxylation fails", "Pro the kink"], ["**Cysteine**", "–SH", "Forms disulfide bridges", "Cystinuria (transport)", "Cys = cross-linker"], ["**Tyrosine**", "Phenol ring", "From Phe (phenylalanine hydroxylase, BH4)", "PKU makes Tyr essential", "Tyr = thyroid + catecholamines"], ["**Histidine**", "Imidazole", "Buffers near pH 7; conditionally essential", "–", "His the buffer"], ["**Glutathione**", "γ-Glu-Cys-Gly, –SH", "Kept reduced by glutathione reductase + NADPH", "G6PD deficiency → low GSH → haemolysis", "The cell's bodyguard tripeptide"], ["**Oxytocin / ADH**", "9 aa", "Posterior pituitary", "Diabetes insipidus (no ADH)", "Nine-letter love and water"], ["**Insulin**", "51 aa, 2 chains, S–S bonds", "Secreted on high glucose", "Diabetes", "21 + 30 held by disulfides"]],
    sections: [
      S("Structure",
        P("α-Amino acids: an α-carbon bound to –NH₂, –COOH, H and a side chain R; 20 L-α-amino acids are proteogenic.", "alpha carbon|α carbon|amino group; carboxyl; r group|side chain; 20|proteogenic", "L2"),
        P("In water they exist as dipolar ions (zwitterions) and can act as acids (proton donors) or bases (proton acceptors).", "zwitterion|dipolar", "L2")
      ),
      S("Classification",
        P("Non-polar aliphatic: Gly, Ala, Val, Leu, Ile, Met, Pro; non-polar aromatic: Phe, Trp.", "non polar|nonpolar; aliphatic|aromatic", "L2"),
        P("Polar uncharged: Ser, Thr, Cys, Asn, Gln, Tyr.", "polar; uncharged|serine|threonine|cysteine", "L2"),
        P("Charged: negative Asp and Glu; positive Lys, Arg, His.", "negative|aspartate|glutamate; positive|lysine|arginine|histidine", "L2"),
        P("Essential: Val, Leu, Ile, Lys, Met, Phe, Thr, Trp; Arg and His conditionally essential.", "essential; valine|leucine|lysine|methionine|tryptophan", "L2"),
        B("Non-protein amino acids: ornithine, citrulline, homocysteine; some proteogenic AAs make other products (Tyr → thyroid hormones, catecholamines; Glu as neurotransmitter).", "ornithine|citrulline|homocysteine", "L2")
      ),
      S("Isoelectric point",
        P("Isoelectric point (pI): the pH at which the molecule has equal + and − charges, net charge 0; it does not move in an electric field.", "isoelectric|pi; neutral|net charge|equal", "L2"),
        P("For an amino acid with two dissociating groups (alanine) pI = mean of the two pKa values: (pK₁ + pK₂)/2; titration curves predict charge at each pH.", "pka|pk; titration|mean|average", "L2")
      ),
      S("Peptides",
        P("Oligopeptides 2–20 aa, polypeptides 20–100 aa, proteins over 100 aa, joined by peptide bonds.", "oligopeptide; polypeptide; peptide bond", "L2"),
        P("Hormone peptides: insulin (51), glucagon (29), vasopressin and oxytocin (9), somatostatin (14), ACTH (39), releasing factors; enkephalins and endorphins; gastrin, CCK, VIP, substance P.", "insulin; glucagon|oxytocin|vasopressin|adh|acth", "L2"),
        P("Glutathione (γ-Glu-Cys-Gly): natural cellular antioxidant, gives 2 H in reductions, detoxifies xenobiotics; exists reduced (GSH) and oxidised (GSSG).", "glutathione; antioxidant|xenobiotic|gsh", "L2"),
        B("Toxic peptides: phalloidin, amanitin (8 aa).", "amanitin|phalloidin", "L2")
      )
    ]
  }, CH([
    ["Structure", [
      "an α-amino acid has a central α-carbon with an amino group, a carboxyl group, a hydrogen and a side chain R",
      "20 L-α-amino acids are proteogenic, used to build proteins",
      "in water they are dipolar ions (zwitterions), acting as acids or bases"
    ]],
    ["Classification", [
      "they are classified by the polarity and charge of R",
      "non-polar aliphatic: glycine, alanine, valine, leucine, isoleucine, methionine, proline",
      "non-polar aromatic: phenylalanine and tryptophan",
      "polar uncharged: serine, threonine, cysteine, asparagine, glutamine and the aromatic tyrosine",
      "negatively charged: aspartate and glutamate",
      "positively charged: lysine, arginine and histidine",
      "essential (from diet): valine, leucine, isoleucine, lysine, methionine, phenylalanine, threonine, tryptophan; arginine and histidine conditionally",
      "non-protein amino acids such as ornithine, citrulline and homocysteine have special roles"
    ]],
    ["Isoelectric point", [
      "the isoelectric point (pI) is the pH where positive and negative charges are equal, net charge 0",
      "at the pI the molecule does not move in an electric field",
      "for alanine, with two dissociating groups, pI is the mean of the two pKa values",
      "titration curves show the charge at each pH: below pI positive, above pI negative"
    ]],
    ["Peptides", [
      "amino acids are joined by peptide bonds into oligopeptides (2–20), polypeptides (20–100) and proteins (over 100)",
      "hormone peptides: insulin (51 aa, A chain 21 + B chain 30), glucagon (29), vasopressin and oxytocin (9), somatostatin (14), ACTH (39)",
      "hypothalamic releasing factors, natural opiates (enkephalins, endorphins) and gut hormones (gastrin, CCK, VIP, substance P)",
      "glutathione (γ-Glu-Cys-Gly) is the cell's antioxidant, gives 2 H in reductions and detoxifies xenobiotics",
      "toxic peptides: phalloidin and amanitin from mushrooms"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE2b */
  essays.push(X({
    id: 403, num: "2b", topic: "pe", lecture: "F2", day: 2,
    q: "Types of connections in the protein molecule and levels of organization. Physico-chemical properties of proteins. The protein molecule as an amphoteric polyelectrolyte. Denaturation of proteins. (Syllabus topic 2, part b)",
    draw: "Four stacked pictures: 1° beads on a string (peptide bonds, planar, trans) · 2° α-helix (3.6 aa/turn, 5.4 Å) and β-sheet (parallel/antiparallel) held by backbone H-bonds · 3° folded blob with H-bonds, ionic, hydrophobic core, van der Waals, S–S bridges · 4° haemoglobin α₂β₂. Side panel: collagen hierarchy, chaperones, SDS-PAGE.",
    hook: "A protein is a necklace that folds itself into a sculpture. The beads are held by unbreakable peptide bonds (primary structure). The necklace twists into springs (α-helix) and zigzag pleats (β-sheet) using H-bonds between backbone atoms (secondary). The whole thing crumples into its working shape, oily beads hidden inside, held by weak forces and a few S–S staples (tertiary). Some sculptures team up into a band, like haemoglobin's four subunits (quaternary). Heat, acid, urea or alcohol melt the sculpture (denaturation), but the beads stay in order.",
    links: "Amino acids in PE2a; plasma protein electrophoresis in PE3; enzyme active sites in PE5.",
    setting: "Folding happens during and after synthesis on ribosomes, in the cytosol and ER, helped by chaperones (Hsp70, chaperonins).",
    cast: [["Peptide bond", "Covalent, planar, partial double bond, trans, no rotation"], ["Hydrogen bonds", "Hold 2° structure (backbone) and help 3°"], ["Hydrophobic interactions", "Push non-polar R groups into the core"], ["Disulfide bridge", "Covalent S–S between two Cys; stabilises tertiary structure"], ["α-Helix", "Right-handed, 3.6 aa per turn, 5.4 Å pitch; α-keratin"], ["β-Sheet", "Zigzag strands side by side, parallel or antiparallel"], ["Collagen", "Fibrous: triple helix (tropocollagen) → protofibril → microfibril"], ["Haemoglobin", "Quaternary: HbA α₂β₂, HbF α₂γ₂, HbA₂ α₂δ₂"], ["Chaperones", "Hsp70 and chaperonins help proteins fold correctly"], ["SDS", "Detergent that coats proteins with − charge so SDS-PAGE separates by mass"]],
    twists: ["The primary sequence alone decides the final shape: proven by renaturation after reversible denaturation.", "Folding is stepwise: local secondary structures → supersecondary motifs → domains → whole protein.", "At the pI a protein does not migrate; at pH 7.4 most plasma proteins are negative."],
    disease: ["One amino acid change can ruin folding: sickle cell anaemia (Glu → Val at position 6 of the β chain).", "Misfolding and aggregation underlie prion and neurodegenerative diseases.", "Defective collagen hydroxylation (vitamin C) → scurvy (PE10)."],
    connect: ["Enzyme active sites form only in the folded tertiary/quaternary structure (PE5).", "LDH and CK isoenzymes are quaternary combinations of subunits used in diagnosis (PE9a).", "Plasma proteins are separated by cellulose acetate electrophoresis into 5 bands (PE3)."],
    angle: ["Explain why the peptide bond is planar (resonance, partial double bond) and why it is trans.", "Compare fibrous and globular proteins with examples; draw the collagen hierarchy."],
    rapid: [["**Peptide bond**", "C–N, partial double bond", "Planar, trans, no rotation", "–", "Stiff plank between beads"], ["**α-Helix**", "H-bond C=O(n) to N–H(n+4)", "3.6 aa/turn, 5.4 Å, right-handed", "Proline breaks it", "Spring of the keratin"], ["**β-Sheet**", "H-bonds between strands", "Parallel or antiparallel", "Amyloid aggregates", "Folded accordion"], ["**Disulfide bridge**", "Cys–S–S–Cys", "Covalent, stabilises 3°", "–", "The staple"], ["**Collagen**", "Gly-X-Y, Pro/Lys hydroxylation (vit C)", "Triple helix → fibrils", "Scurvy, osteogenesis imperfecta", "Three-strand rope"], ["**Laminin**", "Heterotrimer α, β, γ (cross shape)", "Binds type IV collagen in basal lamina", "–", "The cross in the basement"], ["**Haemoglobin**", "Heme, 4 subunits", "HbA α₂β₂, HbF α₂γ₂", "Sickle cell (β6 Glu→Val)", "Four-seat taxi for O₂"], ["**Chaperones (Hsp70, chaperonins)**", "ATP", "Assist folding", "Misfolding diseases", "Folding coaches"], ["**SDS-PAGE**", "SDS gives uniform − charge", "Separates by molecular mass", "Purity and size check", "Small runs fastest"]],
    sections: [
      S("Bonds",
        P("Primary structure is held by covalent peptide bonds: strong, planar (6 coplanar atoms), partial double-bond character from resonance, restricted rotation, trans configuration.", "peptide bond; planar|partial double|resonance; trans", "L2"),
        P("Conformation is stabilised mostly by weak interactions: hydrogen bonds, electrostatic (ionic) forces, hydrophobic interactions, van der Waals forces.", "hydrogen bond; electrostatic|ionic; hydrophobic; van der waals", "L2"),
        P("Strong covalent disulfide bridges between two Cys –SH groups stabilise tertiary structure.", "disulfide|s s|disulphide", "L2")
      ),
      S("Levels of structure",
        P("Primary: number, type and sequence of amino acids, joined by peptide bonds.", "primary; sequence", "L2"),
        P("Secondary: regular local folding of the backbone held by H-bonds between C=O and N–H: α-helix (right-handed, 3.6 aa per turn, 5.4 Å; α-keratin) and β-sheet (zigzag strands, parallel or antiparallel).", "secondary; alpha helix|α helix|helix; beta sheet|β sheet|pleated", "L2"),
        P("Tertiary: 3D folding of the whole chain, bringing distant residues together.", "tertiary; three dimensional|3d|fold", "L2"),
        P("Quaternary: arrangement of two or more subunits held by non-covalent bonds, e.g. haemoglobin (HbA α₂β₂, HbF α₂γ₂, HbA₂ α₂δ₂), LDH.", "quaternary; subunit; haemoglobin|hemoglobin", "L2")
      ),
      S("Fibrous and globular proteins",
        P("Fibrous proteins: long strands or sheets, one type of secondary structure, insoluble, give strength (α-keratin, collagen, elastin, silk fibroin).", "fibrous; keratin|collagen|elastin", "L2"),
        P("Collagen: pro-collagen chains → triple helix tropocollagen → protofibrils → microfibrils.", "tropocollagen|triple helix", "L2"),
        P("Globular proteins: spherical, several types of secondary structure, most enzymes and regulatory proteins (myoglobin).", "globular; enzyme|myoglobin", "L2"),
        B("Laminin: cross-shaped heterotrimer (α, β, γ) in basal laminae, binds type IV collagen.", "laminin", "L2")
      ),
      S("Folding, denaturation, electrophoresis",
        P("Primary sequence determines the native fold (proved by renaturation); folding is stepwise, helped by molecular chaperones (Hsp70, chaperonins).", "chaperone|hsp70|chaperonin; renaturation|primary", "L2"),
        P("Denaturation: loss of 3D structure and function (not of the peptide bonds) by heat, extreme pH, organic solvents, urea, guanidine, detergents.", "denaturation; heat|ph|urea|detergent", "L2"),
        P("Electrophoresis separates proteins by charge, size and shape; in SDS-PAGE, SDS gives uniform negative charge so proteins separate by mass (small ones run faster).", "electrophoresis; sds|polyacrylamide|page", "L2")
      )
    ]
  }, CH([
    ["Bonds", [
      "the peptide bond joins amino acids: strong and covalent",
      "it has partial double-bond character from resonance, so it is short, planar (6 atoms in a plane) and cannot rotate",
      "the carbonyl O and amide H are trans",
      "the 3D shape is held mostly by weak interactions: hydrogen bonds, electrostatic forces, hydrophobic interactions and van der Waals forces",
      "the one strong extra bond is the disulfide bridge between two cysteines"
    ]],
    ["Levels of structure", [
      "primary structure: the number, type and order of amino acids, held by peptide bonds",
      "secondary structure: regular local folding held by H-bonds between backbone C=O and N–H",
      "the α-helix is right-handed with 3.6 residues per turn (5.4 Å), R groups pointing out, as in α-keratin",
      "the β-sheet is a zigzag of strands side by side, parallel or antiparallel, like pleats",
      "tertiary structure: the full 3D fold, bringing far-apart residues together",
      "quaternary structure: two or more subunits joined non-covalently, such as haemoglobin α2β2 (HbF α2γ2, HbA2 α2δ2) and LDH"
    ]],
    ["Fibrous and globular proteins", [
      "fibrous proteins form long strands or sheets with one type of secondary structure, are insoluble and give strength",
      "examples: α-keratin, collagen, elastin, silk fibroin",
      "collagen: three pro-collagen chains form the tropocollagen triple helix, then protofibrils, then microfibrils",
      "laminin is a cross-shaped α, β, γ heterotrimer of the basal lamina that binds type IV collagen",
      "globular proteins fold into a ball with several secondary structures: most enzymes, regulatory proteins, myoglobin"
    ]],
    ["Folding, denaturation, electrophoresis", [
      "the amino acid sequence decides the final fold, as renaturation proves",
      "folding goes step by step: secondary structures, supersecondary motifs, domains, whole protein",
      "molecular chaperones (Hsp70 and chaperonins) help proteins that can't fold alone",
      "denaturation is loss of 3D structure and function by heat, extreme pH, organic solvents, urea or detergents, with peptide bonds intact",
      "at the pI a protein has no net charge and does not migrate",
      "electrophoresis separates proteins by charge, size and shape on cellulose acetate, agarose or polyacrylamide",
      "in SDS-PAGE the detergent SDS gives every protein the same charge per mass, so they separate by molecular mass"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE3 */
  essays.push(X({
    id: 404, num: "3", topic: "pe", lecture: "F3", day: 2,
    q: "Types of proteins - classification. Conjugate compounds of proteins - biological role of specific representatives.",
    draw: "Electrophoresis strip from + to −: albumin (tall) · α₁ (α₁-antitrypsin, TBG, RBP, transcortin, AFP, HDL) · α₂ (ceruloplasmin, haptoglobin, α₂-macroglobulin, prothrombin, VLDL) · β (transferrin, hemopexin, CRP, LDL, fibrinogen) · γ (antibodies). Under it four patterns: acute inflammation, cirrhosis, myeloma, nephrotic syndrome.",
    hook: "Plasma is a parade with five floats. Albumin leads, the biggest float: it holds water in the vessels and carries fatty acids, bilirubin and drugs. The α₁ float carries bodyguards (α₁-antitrypsin) and hormone taxis. The α₂ float has the copper truck (ceruloplasmin) and the haemoglobin cleaner (haptoglobin). β carries the iron truck (transferrin), and γ is the army of antibodies. When disease hits, the floats change size, and you can read the diagnosis from the strip.",
    links: "Protein structure and electrophoresis in PE2b; acute-phase proteins and oxidative stress in BE16; iron and haem in the N-compounds section.",
    setting: "Most plasma proteins are made in the liver (albumin, transferrin, ceruloplasmin, haptoglobin, fibrinogen); γ-globulins come from plasma cells.",
    cast: [["Albumin", "60% of plasma protein; oncotic pressure; carries FFA, bilirubin, aldosterone, drugs"], ["Prealbumin (transthyretin)", "Carries thyroxine and RBP; half-life 8 h, nutrition marker"], ["α₁-Antitrypsin", "Serine protease inhibitor (blocks elastase)"], ["Ceruloplasmin", "Carries Cu²⁺, ferroxidase, antioxidant, acute-phase"], ["Haptoglobin", "Binds free haemoglobin"], ["Transferrin", "Carries Fe³⁺"], ["CRP", "Acute-phase protein, rises in inflammation"], ["α₁-Fetoprotein", "Fetal protein; rises in liver cancer and fetal defects"], ["Fibrinogen", "Turned into fibrin by thrombin"], ["γ-Globulins", "Antibodies"]],
    twists: ["Positive acute-phase proteins rise in inflammation (CRP, haptoglobin, ceruloplasmin, α₁-antitrypsin, fibrinogen); albumin and transferrin fall (negative).", "In iron deficiency the liver makes MORE transferrin; in chronic inflammation LESS transferrin and more ferritin, to hide iron from microbes."],
    disease: ["**α₁-Antitrypsin deficiency** (PiZZ): neutrophil elastase digests lung → emphysema, worse in smokers and linked to **COPD**; also liver cirrhosis.", "**Wilson disease**: low ceruloplasmin, copper accumulates in liver and brain.", "Low haptoglobin in haemolytic anaemia; low albumin in liver disease, nephrotic syndrome, malnutrition, burns.", "Myeloma (plasmacytoma): tall narrow γ (M) band; cirrhosis: low albumin + broad high γ; nephrotic: low albumin, high α₂."],
    connect: ["Albumin carries bilirubin from haem breakdown and free fatty acids from lipolysis.", "Ceruloplasmin and transferrin are metal-binding antioxidants that prevent Fenton reactions (BE16).", "HDL, VLDL, LDL run in the α₁, pre-β and β fractions (lipid section)."],
    angle: ["The department researches α1-antitrypsin and proteases/antiproteases in COPD and asthma: be ready to explain α1-antitrypsin deficiency → unopposed neutrophil elastase → emphysema, and ceruloplasmin as an acute-phase protein.", "Be able to read the four classic electrophoresis patterns.", "α₁-antitrypsin, protease–antiprotease balance and smoking are a classic COPD link from this lecture."],
    rapid: [["**Albumin**", "Liver; 40–58 g/l", "Negative acute-phase", "↓ cirrhosis, nephrotic syndrome, starvation, burns", "The water-holding bus"], ["**Prealbumin**", "Half-life 8 h", "Falls fast in poor nutrition", "Malnutrition, Zn deficiency", "Quick nutrition gauge"], ["**α₁-Antitrypsin**", "Serpin, ~75 alleles (PiM normal, PiZ)", "Inhibits elastase", "Emphysema/COPD, cirrhosis", "Lung's bodyguard"], ["**Ceruloplasmin**", "Cu²⁺", "Positive acute-phase, ferroxidase", "↓ Wilson disease", "The copper truck"], ["**Haptoglobin**", "Binds free Hb", "Positive acute-phase", "↓ haemolytic anaemia", "Hb cleaner"], ["**Transferrin**", "Fe³⁺", "↑ iron deficiency, ↓ chronic inflammation", "TIBC", "The iron taxi"], ["**CRP**", "β fraction", "Positive acute-phase", "Inflammation marker", "Fire alarm"], ["**α₁-Fetoprotein**", "α₁ fraction", "Fetal protein", "↑ hepatocellular carcinoma, neural tube defects", "Baby protein in an adult = tumour"], ["**α₂-Macroglobulin**", "Carries ~10% of plasma Zn", "Protease inhibitor", "↑ nephrotic syndrome (up to 10×)", "Big net for proteases"]],
    sections: [
      S("Classification",
        P("Simple proteins contain only amino acids (albumin, histones, collagen, actin, myosin).", "simple; amino acid", "L3"),
        P("Complex (conjugated) proteins: metalloproteins (transferrin, ceruloplasmin, ferritin, SODs, Se-GPx), hemoproteins (Hb, Mb, cytochromes), glycoproteins and proteoglycans, lipoproteins, nucleoproteins (chromatin, ribosomes), phosphoproteins (casein).", "complex|conjugated; metalloprotein|hemoprotein|glycoprotein|lipoprotein|nucleoprotein", "L3")
      ),
      S("Electrophoretic fractions",
        P("Cellulose acetate electrophoresis separates plasma proteins into 5 bands: albumin, α₁, α₂, β, γ.", "electrophoresis|cellulose acetate; albumin; gamma|γ", "L3"),
        P("α₁: thyroxine-binding protein, retinol-binding protein, α₁-antitrypsin, transcortin, HDL, α₁-fetoprotein.", "alpha 1|α1; antitrypsin|antiproteinase|transcortin|fetoprotein", "L3"),
        P("α₂: ceruloplasmin, haptoglobin, α₂-macroglobulin, prothrombin, VLDL; β: hemopexin, CRP, transferrin, LDL, fibrinogen; γ: antibodies.", "ceruloplasmin; haptoglobin; transferrin; crp|c reactive|fibrinogen", "L3")
      ),
      S("Functions",
        P("Albumin (≈60%) keeps oncotic pressure and carries hydrophobic anions: FFA, bilirubin, aldosterone, drugs.", "albumin; oncotic|osmotic; bilirubin|fatty acid|drug", "L3"),
        P("Transport: transferrin (Fe³⁺), ceruloplasmin (Cu²⁺), RBP (retinol), TBG/prealbumin (thyroxine), transcortin (cortisol), hemopexin (heme), haptoglobin (free Hb).", "transferrin; iron|fe; copper|cu", "L3"),
        P("Protease inhibitors: α₁-antitrypsin (serine proteases), α₂-macroglobulin; acute-phase proteins rise in inflammation (CRP, haptoglobin, ceruloplasmin).", "inhibitor; acute phase", "L3")
      ),
      S("Clinical significance",
        P("Acute inflammation: normal total protein, ↓ albumin, ↑ α₂ and β (± γ); advanced cirrhosis: ↓ albumin, ↑ γ; myeloma: ↑ γ (M band); nephrotic syndrome: ↓ total and albumin, ↑ α₂.", "inflammation; cirrhosis; myeloma|plasmacytoma; nephro", "L3"),
        P("α₁-Antitrypsin deficiency (PiZ, ZZ genotype): elastase damages the lung → emphysema, especially in smokers and COPD; also cirrhosis.", "emphysema|copd; antitrypsin", "L3"),
        P("Low ceruloplasmin in Wilson disease; low haptoglobin in haemolytic anaemia; high transferrin in iron deficiency, low in chronic inflammation; AFP high in hepatocellular carcinoma.", "wilson; haemolytic|hemolytic; iron deficiency|hepatocellular", "L3"),
        B("Low albumin in liver disease, nephrotic syndrome, malabsorption, starvation, burns, hyperthyroidism; prealbumin (half-life 8 h) is a sensitive marker of malnutrition.", "prealbumin|malnutrition|burn", "L3")
      )
    ]
  }, CH([
    ["Classification", [
      "simple proteins contain only amino acids: albumin, histones, collagen, actin, myosin",
      "complex (conjugated) proteins contain something else as well",
      "metalloproteins (transferrin, ceruloplasmin, ferritin, Mn-SOD, Cu/Zn-SOD, Se-glutathione peroxidase)",
      "hemoproteins with heme (haemoglobin, myoglobin, cytochromes)",
      "glycoproteins and proteoglycans, lipoproteins, nucleoproteins (chromatin, ribosomes) and phosphoproteins (casein)"
    ]],
    ["Electrophoretic fractions", [
      "cellulose acetate electrophoresis separates plasma proteins into 5 bands",
      "albumin, the biggest band",
      "α1: thyroxine-binding protein, retinol-binding protein, α1-antitrypsin, transcortin, HDL, α1-fetoprotein",
      "α2: ceruloplasmin, haptoglobin, α2-macroglobulin, prothrombin, VLDL",
      "β: hemopexin, CRP, transferrin, LDL, fibrinogen",
      "γ: antibodies"
    ]],
    ["Functions", [
      "albumin is about 60% of plasma protein, keeps the oncotic pressure and carries free fatty acids, bilirubin, aldosterone and drugs",
      "transport proteins: transferrin for Fe3+, ceruloplasmin for Cu2+, retinol-binding protein, prealbumin and TBG for thyroxine, transcortin for cortisol, hemopexin for heme, haptoglobin for free haemoglobin",
      "α1-antitrypsin inhibits serine proteases, α2-macroglobulin traps endopeptidases",
      "CRP, haptoglobin and ceruloplasmin are positive acute-phase proteins"
    ]],
    ["Clinical significance", [
      "acute inflammation: total protein normal, albumin down, α2 and β up",
      "advanced cirrhosis: albumin down, γ up; myeloma: tall γ band; nephrotic syndrome: total protein and albumin down, α2 up",
      "albumin falls in liver disease, kidney disease, malabsorption, starvation and burns",
      "α1-antitrypsin deficiency (PiZ, ZZ genotype): elastase from neutrophils digests the lung, emphysema, worse in smokers and in COPD, also cirrhosis",
      "ceruloplasmin is low in Wilson disease, haptoglobin is low in haemolytic anaemia",
      "transferrin rises in iron deficiency and falls in chronic inflammation",
      "α1-fetoprotein rises in hepatocellular carcinoma and fetal defects"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE4 (syllabus 4: cell) */
  essays.push(X({
    id: 418, num: "4", topic: "pe", lecture: "F4", day: 2,
    q: "Overview on the structure of the cell in living organisms - cell membrane compartmentalization, transport of substances through the membranes, organelles and biochemical processes in them.",
    draw: "A big cell. Plasma membrane as a phospholipid bilayer with cholesterol, integral and peripheral proteins, glycocalyx outside. Inside, label each organelle with its processes: nucleus (replication, transcription), rough ER (protein synthesis), smooth ER (lipids, steroids, P450, Ca²⁺ store), Golgi (glycosylation, sorting), lysosome (acid hydrolases, pH ~5), peroxisome (β-oxidation of VLCFA, catalase), mitochondrion (TCA, β-oxidation, OxPhos, urea and heme first steps), cytosol (glycolysis, PPP, FA synthesis, gluconeogenesis part). Side panel: transport types — simple diffusion, channel, carrier (uniport / symport / antiport), primary active (Na⁺/K⁺-ATPase), secondary active (SGLT1), endo-/exocytosis.",
    hook: "A cell is a city with walls. The membrane is the wall with guarded gates; each organelle is a district that does one job behind its own wall, so incompatible reactions (making fat and burning fat) never meet. Compartments are how the cell keeps order, and transport is the traffic between them.",
    links: "Lipids of the membrane in PE1; proteins and glycoproteins in PE2b and PE3; ATP and ATPases in BE12; OxPhos in BE14; P450 in BE15; peroxisome catalase in BE16; Na⁺/K⁺-ATPase failure in anoxia (BE14).",
    setting: "Every eukaryotic cell. Prokaryotes have no membrane-bound organelles; eukaryotes divide work into compartments separated by membranes.",
    cast: [["Phospholipid bilayer", "Amphipathic glycerophospholipids and sphingolipids, tails inside; fluid mosaic (Singer–Nicolson)"], ["Cholesterol", "Sits between phospholipids; regulates fluidity"], ["Integral proteins", "Span the bilayer: channels, carriers, receptors, pumps"], ["Peripheral proteins", "Bound to the surface or to integral proteins"], ["Glycocalyx", "Glycoproteins and glycolipids outside: recognition, blood groups"], ["Na⁺/K⁺-ATPase", "Primary active transport: 3 Na⁺ out, 2 K⁺ in per ATP; inhibited by ouabain/digoxin"], ["SGLT1", "Secondary active Na⁺–glucose symport in gut and kidney"], ["GLUT transporters", "Facilitated diffusion of glucose; GLUT4 insulin-dependent (muscle, fat)"], ["Lysosome", "Acid hydrolases, pH ~5, mannose-6-phosphate tag"], ["Peroxisome", "Oxidases making H₂O₂, catalase, VLCFA β-oxidation"]],
    twists: ["Membrane fluidity rises with unsaturated fatty acids and temperature; cholesterol buffers it both ways.", "Lipids and proteins move laterally freely, but flip-flop across the bilayer is rare (needs flippases), so the two leaflets differ (asymmetry: phosphatidylserine inside).", "Transport rate in simple diffusion rises linearly with the gradient; carrier transport saturates (Vmax, Km) like an enzyme and can be specifically inhibited."],
    disease: ["**Cystic fibrosis**: mutant CFTR Cl⁻ channel → thick secretions.", "**I-cell disease**: no mannose-6-phosphate tag → lysosomal enzymes secreted instead of delivered.", "**Zellweger syndrome**: no functional peroxisomes → VLCFA accumulate.", "**Lysosomal storage diseases**: Tay–Sachs, Gaucher, Niemann–Pick, Pompe.", "**Mitochondrial diseases**: maternal inheritance (mtDNA), e.g. MELAS, LHON.", "**Digoxin** blocks Na⁺/K⁺-ATPase → more intracellular Ca²⁺ in heart (therapeutic inotropy)."],
    connect: ["Compartmentation is a mechanism of metabolic regulation (PE8, metabolism overview).", "Mitochondrial shuttles carry NADH equivalents across the inner membrane (BE14).", "Sphingolipidoses are lysosomal (lipid section).", "Peroxisomal H₂O₂ and catalase link to ROS defence (BE16)."],
    angle: ["Lecture 4 wasn't in your files, so this chapter is from standard textbook content (BRS, Lippincott level). Check it against the department workbook.", "The examiner will want: membrane structure model, the transport types with one example each, and a table of organelle → processes."],
    rapid: [["**Fluid mosaic model**", "Phospholipid bilayer + proteins", "Lateral movement free, flip-flop rare", "–", "Icebergs in a lipid sea"], ["**Cholesterol**", "Between phospholipids", "Fluidity buffer", "–", "The thermostat"], ["**Simple diffusion**", "No protein", "O₂, CO₂, steroids; linear, no saturation", "–", "Walk through the wall"], ["**Facilitated diffusion**", "Channel or carrier (GLUT)", "Down gradient, saturable", "GLUT4 needs insulin (diabetes)", "Revolving door"], ["**Na⁺/K⁺-ATPase**", "P-type ATPase", "3 Na⁺ out, 2 K⁺ in, 1 ATP", "Digoxin/ouabain inhibit", "3 out, 2 in, pay 1"], ["**SGLT1**", "Na⁺–glucose symport", "Secondary active", "Oral rehydration solution uses it", "Glucose hitches a ride with Na⁺"], ["**CFTR**", "ABC protein, Cl⁻ channel", "ATP-gated", "Cystic fibrosis", "Salty sweat"], ["**Lysosome**", "Acid hydrolases, pH 5", "M6P targeting", "Storage diseases, I-cell", "The stomach of the cell"], ["**Peroxisome**", "Oxidases + catalase", "VLCFA β-oxidation, plasmalogens", "Zellweger", "Bleach factory"], ["**Mitochondrion**", "Double membrane, own DNA", "TCA, β-ox, OxPhos, urea/heme start", "Maternal mtDNA diseases", "Power plant"], ["**Smooth ER**", "No ribosomes", "Lipids, steroids, P450, Ca²⁺", "Drug induction", "Detox and fat lab"], ["**Rough ER + Golgi**", "Ribosomes / cisternae", "Secretory proteins, glycosylation, sorting", "–", "Factory and post office"]],
    sections: [
      S("Cell organisation and compartments",
        P("Prokaryotes lack membrane-bound organelles; eukaryotic cells divide metabolism into compartments bounded by membranes.", "prokaryot|eukaryot; compartment|organelle", "TB"),
        P("Compartmentalisation separates opposing pathways (FA synthesis in cytosol vs β-oxidation in mitochondria), concentrates enzymes and substrates, and allows regulation by transport between compartments.", "compartment; separat|opposing|regulat", "TB"),
        B("Some pathways use two compartments: urea cycle, heme synthesis and gluconeogenesis run partly in mitochondria and partly in cytosol.", "urea|heme|gluconeogenesis; mitochondri; cytosol", "TB")
      ),
      S("Membrane structure",
        P("Membranes follow the fluid mosaic model (Singer–Nicolson): a phospholipid bilayer with amphipathic lipids, hydrophobic tails inside, and proteins embedded in it.", "fluid mosaic|singer; bilayer|phospholipid; amphipath|hydrophob", "TB"),
        P("Lipids: glycerophospholipids, sphingolipids (sphingomyelin, glycolipids) and cholesterol, which regulates fluidity; unsaturated fatty acids increase fluidity.", "cholesterol; fluidity; sphingo|glycerophospholipid", "TB"),
        P("Proteins are integral (span the bilayer: channels, carriers, pumps, receptors) or peripheral (on the surface); the outer surface carries the glycocalyx of glycoproteins and glycolipids.", "integral|transmembrane; peripheral; glycocalyx|glycoprotein", "TB"),
        P("Membranes are asymmetric (phosphatidylserine faces inside) because flip-flop is rare; lateral diffusion is fast.", "asymmetr; flip flop|flippase|lateral", "TB")
      ),
      S("Transport across membranes",
        P("Passive transport goes down the gradient without energy: simple diffusion (O₂, CO₂, steroids, urea) and facilitated diffusion via channels or carriers (GLUT), which is saturable and specific.", "passive; simple diffusion; facilitated|glut; saturab|specific", "TB"),
        P("Carriers are uniport, symport or antiport.", "uniport; symport; antiport", "TB"),
        P("Primary active transport uses ATP directly against a gradient: Na⁺/K⁺-ATPase pumps 3 Na⁺ out and 2 K⁺ in per ATP (inhibited by ouabain, digoxin); Ca²⁺-ATPase, H⁺/K⁺-ATPase; ABC transporters.", "primary active; na k atpase|sodium pump; 3; 2|atp", "TB"),
        P("Secondary active transport uses the Na⁺ gradient made by the pump: SGLT1 (Na⁺–glucose symport in intestine and kidney), Na⁺/Ca²⁺ exchanger (antiport).", "secondary active; sglt|na glucose|symport", "TB"),
        P("Large molecules cross by vesicles: endocytosis (pinocytosis, phagocytosis, receptor-mediated, e.g. LDL) and exocytosis.", "endocytosis|phagocytosis|pinocytosis; exocytosis; receptor mediated|ldl", "TB")
      ),
      S("Organelles and their processes",
        P("Nucleus: DNA replication, transcription, RNA processing; nucleolus makes rRNA.", "nucleus; replication|transcription", "TB"),
        P("Cytosol: glycolysis, pentose phosphate pathway, fatty acid synthesis, parts of gluconeogenesis, urea cycle and heme synthesis, protein synthesis on free ribosomes.", "cytosol; glycolysis; pentose|ppp; fatty acid synthesis", "TB"),
        P("Mitochondria: TCA cycle, β-oxidation, oxidative phosphorylation, ketogenesis, first steps of urea cycle and heme synthesis; own DNA (maternal).", "mitochondri; tca|citric; beta oxidation|β oxidation; oxidative phosphorylation", "TB"),
        P("Rough ER makes secretory and membrane proteins; smooth ER makes lipids and steroids, holds cytochrome P450 detoxification and stores Ca²⁺; Golgi glycosylates, sorts and packages proteins (mannose-6-phosphate tag for lysosomes).", "rough er|ribosome; smooth er; p450|detox; golgi; glycosylat|mannose 6", "TB"),
        P("Lysosomes contain acid hydrolases (pH ~5) and digest macromolecules; defects cause storage diseases. Peroxisomes have oxidases making H₂O₂ and catalase, oxidise very-long-chain fatty acids.", "lysosom; acid hydrolase|ph 5; storage; peroxisom; catalase|h2o2|very long", "TB"),
        B("I-cell disease (no M6P tag), Zellweger syndrome (no peroxisomes), cystic fibrosis (CFTR Cl⁻ channel).", "i cell|zellweger|cystic fibrosis|cftr", "TB")
      )
    ]
  }, CH([
    ["Cell organisation and compartments", [
      "prokaryotes have no membrane-bound organelles; eukaryotes split metabolism into compartments",
      "compartments keep opposing pathways apart, like fatty acid synthesis in cytosol and β-oxidation in mitochondria",
      "they concentrate enzymes and substrates and let transport between compartments regulate metabolism",
      "some pathways use two compartments: urea cycle, heme synthesis, gluconeogenesis"
    ]],
    ["Membrane structure", [
      "fluid mosaic model: a phospholipid bilayer, tails inside, proteins embedded",
      "lipids are glycerophospholipids, sphingolipids and cholesterol, which controls fluidity",
      "integral proteins span the bilayer (channels, carriers, pumps, receptors), peripheral ones sit on the surface",
      "the glycocalyx of glycoproteins and glycolipids faces outside",
      "membranes are asymmetric because flip-flop is rare, while lateral movement is fast"
    ]],
    ["Transport across membranes", [
      "passive transport goes down the gradient: simple diffusion for O2, CO2 and steroids",
      "facilitated diffusion uses channels or carriers like GLUT and saturates like an enzyme",
      "carriers are uniport, symport or antiport",
      "primary active transport uses ATP: the Na+/K+-ATPase moves 3 Na+ out and 2 K+ in, blocked by digoxin",
      "secondary active transport uses the Na+ gradient: SGLT1 carries glucose with Na+",
      "big molecules use vesicles: endocytosis, including receptor-mediated uptake of LDL, and exocytosis"
    ]],
    ["Organelles and their processes", [
      "nucleus: replication and transcription",
      "cytosol: glycolysis, pentose phosphate pathway, fatty acid synthesis",
      "mitochondria: TCA cycle, β-oxidation, oxidative phosphorylation, ketogenesis, own maternal DNA",
      "rough ER makes secretory proteins, smooth ER makes lipids and steroids and holds P450",
      "Golgi glycosylates and sorts, tagging lysosomal enzymes with mannose-6-phosphate",
      "lysosomes digest with acid hydrolases; their defects are storage diseases",
      "peroxisomes make and destroy H2O2 with catalase and oxidise very-long-chain fatty acids"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE5 */
  essays.push(X({
    id: 405, num: "5", topic: "pe", lecture: "F5", day: 3,
    q: "Enzymes. Molecular forms of enzymes – isozymes, aloenzymes. Classification of enzymes. Specificity of enzymatic catalysis. Mechanism of enzyme action - enzyme-substrate complex.",
    draw: "Energy diagram: S → transition state (ΔG‡) → P, with a lower hump for E + S → ES → EP → E + P. Next to it: holoenzyme = apoenzyme + cofactor (coenzyme non-covalent / prosthetic group covalent / metal ion). Box with the 6 classes. Lock-and-key vs induced fit. LDH isoenzymes H₄…M₄.",
    hook: "Enzymes are matchmakers that lower the wall between two molecules (activation energy) without changing who ends up together (equilibrium). Each has a pocket, the active site, shaped for its partner: either a perfect key in a lock (Fischer) or a hug that adjusts as they touch (Koshland). Many need a sidekick: a vitamin-made coenzyme or a metal ion. And the same job can be done by slightly different twins in different tissues, the isoenzymes, which is why a heart attack and a liver attack leave different enzyme fingerprints in blood.",
    links: "Kinetics in PE6, inhibitors in PE7, regulation in PE8, diagnostics in PE9a, vitamins as coenzymes in PE10.",
    setting: "Intracellular (metabolism), plasma membrane (signal and transport), and in body fluids (clotting, fibrinolysis, angiotensin conversion, LPL/LCAT). They let reactions run at body temperature, pH ≈ 7, 1 atm.",
    cast: [["Apoenzyme", "The protein part"], ["Coenzyme", "Small organic cofactor bound non-covalently (NAD⁺)"], ["Prosthetic group", "Cofactor bound covalently or tightly (FAD in SDH, heme, biotin)"], ["Metal ions", "Zn²⁺ carbonic anhydrase; Mg²⁺ kinases; Mo xanthine oxidase; Se GPx; Mn SOD2, arginase; Cu SOD1, cytochrome oxidase; Fe MAO; Ni urease"], ["Vitamin coenzymes", "TPP (B1), FAD/FMN (B2), NAD⁺/NADP⁺ (B3), CoA (B5), PLP (B6), biotin, THF (folate), cobalamin (B12)"], ["Ribozymes", "The rare RNA enzymes"], ["LDH", "Tetramer of H and M subunits: LDH1 (H₄) … LDH5 (M₄)"], ["CK", "CK-BB brain, CK-MB heart, CK-MM muscle"]],
    twists: ["Catalysts change the rate of both directions but never the equilibrium constant or the amount of product.", "The slowest step (rate-limiting step) sets the speed of the whole reaction or pathway.", "Reaction rate rises with temperature only up to the point where the enzyme denatures."],
    disease: ["Isoenzymes in blood reveal which organ is damaged: CK-MB and LDH1 in myocardial infarction, LDH5 in hepatitis (PE9a).", "Vitamin deficiency = coenzyme deficiency = enzyme failure (B1 → PDH and α-KGDH fail in beriberi, PE10).", "Alloenzymes (polymorphisms) change drug metabolism and disease risk."],
    connect: ["Vitamins become coenzymes (PE10, PE11).", "Redox enzymes (oxidoreductases) carry electrons in the respiratory chain (BE13, BE14).", "Diagnostic enzymology uses isoenzymes and tissue location (PE9a)."],
    angle: ["Classify an enzyme from its name: 'kinase' = transferase, 'dehydrogenase' = oxidoreductase, 'synthetase' = ligase.", "Distinguish coenzyme vs prosthetic group, and iso- vs allo- vs heteroenzymes."],
    rapid: [["**Carbonic anhydrase**", "Zn²⁺", "–", "Acetazolamide inhibits it", "Zinc fizz"], ["**Hexokinase / PFK-1**", "Mg²⁺ (Mg-ATP)", "Kinases = transferases", "–", "Every kinase needs magnesium"], ["**Xanthine oxidase**", "Mo, FAD, Fe-S", "Inhibited by allopurinol", "Gout", "Molybdenum makes uric acid"], ["**Glutathione peroxidase**", "Se, GSH", "Needs GSH from glutathione reductase", "Se deficiency → oxidative damage", "Selenium shield"], ["**Cytochrome oxidase**", "Cu, heme Fe", "Blocked by CN⁻, CO", "Cyanide poisoning", "Copper at the O₂ end"], ["**Pyruvate DH**", "TPP, lipoate, FAD, NAD⁺, CoA", "Multienzyme complex", "Beriberi, Wernicke", "Tender Loving Care For Nancy"], ["**ALT / AST**", "PLP (B6)", "Transaminases", "Liver/heart damage", "B6 swaps amino groups"], ["**LDH**", "NAD⁺, H/M tetramer", "5 isoenzymes", "LDH1 heart, LDH5 liver", "Heart flips 1 over 2"], ["**Arginase**", "Mn²⁺", "Absolute specificity", "Argininaemia", "Manganese cuts arginine"]],
    sections: [
      S("Enzymes as catalysts",
        P("Enzymes are biological catalysts that let reactions run at body conditions (below 40 °C, pH ≈ 7, 1 atm); they are efficient, unchanged by the reaction and needed in tiny amounts.", "catalyst; temperature|ph|physiological|unchanged", "L5"),
        P("They speed up forward and reverse reactions equally and do not change the equilibrium constant (K) or the amount of product.", "equilibrium; not change|unchanged|both", "L5"),
        P("They lower the activation energy (ΔG‡) by going through intermediates E + S → ES → EP → E + P; the slowest step is rate-limiting.", "activation energy; es|intermediate|complex", "L5")
      ),
      S("Chemical nature",
        P("Most enzymes are proteins (a few are RNA ribozymes); simple enzymes are only protein.", "protein; ribozyme|simple", "L5"),
        P("Complex enzymes (holoenzymes) = apoenzyme (protein) + cofactor; coenzyme = small organic molecule bound non-covalently, prosthetic group = bound covalently.", "holoenzyme; apoenzyme; coenzyme; prosthetic", "L5"),
        P("Cofactors: metal ions (Zn²⁺ carbonic anhydrase, Mg²⁺ kinases, Mo xanthine oxidase, Se glutathione peroxidase, Mn SOD2/arginase, Cu SOD1/cytochrome oxidase, Fe MAO) and vitamin derivatives (TPP, FAD/FMN, NAD⁺, THF, biotin, PLP).", "metal|zn|mg|cu; tpp|fad|nad|plp|biotin", "L5"),
        B("Other cofactors: ATP/UDP/CDP (nucleotides), GSH, lipoic acid, thioredoxin, heme, ubiquinone.", "lipoic|ubiquinone|thioredoxin", "L5")
      ),
      S("Classification and specificity",
        P("Six classes: 1 oxidoreductases, 2 transferases (kinases), 3 hydrolases, 4 lyases, 5 isomerases, 6 ligases (use ATP).", "oxidoreductase; transferase; hydrolase; lyase; isomerase; ligase", "L5"),
        P("Systematic names: substrate(s) + product + class + -ase (NADH-ubiquinone oxidoreductase); many keep common names (trypsin, pepsin).", "nomenclature|name|ase", "L5"),
        P("Specificity: absolute (arginase, glucokinase), group (pepsin, trypsin), bond (lipase, amylase), stereo (L- and D-amino acid oxidase), geometric (fumarase).", "specificity; absolute|group|bond|stereo|geometric", "L5")
      ),
      S("Active site and isoenzymes",
        P("The active site is a 3D cleft formed during folding, with catalytic, contact (binding), auxiliary and conformational residues; cofactors sit in it.", "active site|active center|active centre; cleft|pocket|catalytic|contact", "L5"),
        P("ES complex models: lock-and-key (Fischer, 1890) and induced fit (Koshland).", "lock; induced fit|koshland|fischer", "L5"),
        P("Isoenzymes: forms of one enzyme in different tissues or organelles of one individual (LDH, CK, AST); alloenzymes: in different individuals (polymorphisms); heteroenzymes: in different species.", "isoenzyme; alloenzyme|heteroenzyme", "L5"),
        P("LDH: tetramer of H and M subunits, 5 isoenzymes; CK: BB (brain), MB (heart, up to 6%), MM (muscle); AST: cytoplasmic (35%) and mitochondrial (65%).", "ldh|lactate dehydrogenase; ck|creatine kinase; mb|mm|bb", "L5")
      )
    ]
  }, CH([
    ["Enzymes as catalysts", [
      "enzymes are biological catalysts for almost all reactions in the body",
      "they work inside cells, on membranes and in body fluids (clotting, fibrinolysis, angiotensin II, LPL)",
      "they let reactions run at body temperature, pH about 7 and 1 atm",
      "like all catalysts they speed up both directions and do not change the equilibrium constant or the amount of product",
      "they are efficient and come out of the reaction unchanged",
      "they lower the activation energy, the barrier between ground and transition state",
      "the reaction goes through intermediates, E + S to ES to EP to E + P, each with a lower barrier",
      "the slowest step is rate-limiting and sets the speed"
    ]],
    ["Chemical nature", [
      "most enzymes are proteins, a few are RNA (ribozymes)",
      "simple enzymes are only protein",
      "complex enzymes (holoenzymes) are apoenzyme (protein) plus cofactor",
      "a coenzyme binds non-covalently, a prosthetic group binds covalently",
      "metal cofactors: Zn2+ carbonic anhydrase, Mg2+ all kinases, Mo xanthine oxidase, Se glutathione peroxidase, Mn SOD2 and arginase, Cu SOD1 and cytochrome oxidase, Fe MAO",
      "vitamin cofactors: TPP (B1), FMN and FAD (B2), NAD+ and NADP+ (niacin), THF (folate), biotin, PLP (B6)",
      "other cofactors: ATP, UDP, CDP, glutathione, lipoic acid, thioredoxin, heme, ubiquinone"
    ]],
    ["Classification and specificity", [
      "six classes: oxidoreductases add or remove H or electrons",
      "transferases move groups, kinases move phosphate from ATP",
      "hydrolases add water across a bond",
      "lyases add or remove water, NH3 or CO2 at double bonds",
      "isomerases rearrange (L to D, mutases)",
      "ligases join two groups using ATP",
      "the systematic name is substrate + product + class + -ase, many keep common names (trypsin, amylase)",
      "specificity: absolute (arginase, glucokinase), group (pepsin, trypsin), bond (lipase, amylase), stereo (L- and D-amino acid oxidase), geometric (fumarase)"
    ]],
    ["Active site and isoenzymes", [
      "the active site is a 3D cleft formed by folding, with residues from different parts of the chain",
      "catalytic, contact (binding), auxiliary and conformational residues; cofactors sit there too",
      "lock-and-key model (Fischer) and induced fit model (Koshland)",
      "isoenzymes: forms of one enzyme in different tissues or organelles of one person",
      "alloenzymes: in different individuals from polymorphisms; heteroenzymes: in different species",
      "LDH is a tetramer of H and M subunits with 5 isoenzymes",
      "CK has BB (brain), MB (heart) and MM (skeletal muscle)",
      "AST is cytoplasmic (35%) and mitochondrial (65%), healthy blood has only the cytoplasmic one"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE6 */
  essays.push(X({
    id: 406, num: "6", topic: "pe", lecture: "F6", day: 3,
    q: "Kinetics of the enzymatic reactions. Effect of enzyme and substrate concentration on the speed of the enzymatic reaction. Michaelis constant.",
    draw: "Hyperbola v vs [S]: plateau at Vmax, dashed line at Vmax/2 meeting [S] = Km. Next to it the Lineweaver–Burk straight line: 1/v vs 1/[S], y-intercept 1/Vmax, x-intercept −1/Km, slope Km/Vmax. Equation v = Vmax[S]/(Km + [S]).",
    hook: "Think of an enzyme as a till at a shop. With few customers (low [S]) the speed rises with every new customer: first order. When the queue never ends, every till is busy and speed hits a ceiling, Vmax: zero order. Km is how many customers it takes to keep the till half busy: a low Km means the cashier grabs customers eagerly (high affinity). Hexokinase in the brain grabs glucose at 0.05 mmol/l; glucokinase in the liver only gets busy at 5 mmol/l, after a meal.",
    links: "Inhibitors change Km and Vmax in PE7; allosteric enzymes give sigmoid curves in PE8; units used in diagnostics in PE9a.",
    setting: "Measured in vitro as the initial velocity v₀, when [S] ≫ [E] and product has not yet built up.",
    cast: [["v₀ (initial velocity)", "Rate at the start, when [S] is in large excess"], ["Vmax", "Velocity when all active sites are saturated"], ["Km (Michaelis constant)", "[S] at which v = Vmax/2; inverse of affinity; 10⁻²–10⁻⁵ mol/l"], ["International unit (U)", "Enzyme that converts 1 µmol substrate per minute at 25 °C under optimal conditions"], ["Katal", "1 mol per second; 1 U = 16.67 nkat"], ["Specific activity", "Units per mg protein; measures purity"]],
    twists: ["v₀ is directly proportional to [E] (linear), which is why we can measure enzyme amount by activity.", "Low [S]: first order (v ∝ [S]); high [S]: zero order (v = Vmax).", "Allosteric enzymes do not follow Michaelis–Menten: they give an S-shaped curve with K₀.₅ instead of Km (PE8)."],
    disease: ["Glucokinase (high Km) only works after meals, so the liver doesn't steal glucose in fasting; its mutations cause MODY.", "Hexokinase (low Km) keeps the brain supplied even at low blood glucose.", "Serum enzyme activity in U/l is how ALT, AST, CK and LDH are reported (PE9a)."],
    connect: ["Competitive inhibitors raise Km, non-competitive lower Vmax (PE7).", "Hexokinase vs glucokinase return in glycolysis and blood glucose control (carbohydrate section)."],
    angle: ["Derive Km = [S] when v = Vmax/2 from the equation.", "Read Km and Vmax off a Lineweaver–Burk plot."],
    rapid: [["**Hexokinase (brain)**", "Mg-ATP", "Km glucose 0.05 mmol/l; product-inhibited by G6P", "–", "Brain grabs glucose even when it's scarce"], ["**Glucokinase (liver)**", "Mg-ATP", "Km glucose 5 mmol/l; induced by insulin", "MODY2 (mutations)", "Liver eats only after dinner"], ["**Glutamate DH**", "NAD⁺", "Km NH₄⁺ 57 mmol/l", "–", "Hates ammonia unless it's flooding"], ["**Vmax**", "–", "Reached when all sites saturated", "–", "Every till busy"], ["**Km**", "–", "[S] at ½Vmax; ↓Km = ↑affinity", "–", "Half-busy queue"], ["**Lineweaver–Burk**", "1/v vs 1/[S]", "y = 1/Vmax, x = −1/Km", "–", "Straightened hyperbola"]],
    sections: [
      S("Velocity and units",
        P("Rate is measured as the decrease of substrate or increase of product per time; we use the initial velocity v₀, when [S] ≫ [E].", "initial velocity|v0|initial rate", "L6"),
        P("v₀ is directly (linearly) proportional to the enzyme concentration.", "enzyme concentration; proportional|linear", "L6"),
        P("1 international unit (U) converts 1 µmol of substrate per minute at 25 °C under optimal conditions; katal = 1 mol/s (1 U = 16.67 nkat); specific activity = U/mg protein (purity); serum activity in U/l.", "unit|u; katal|kat; specific activity", "L6")
      ),
      S("Michaelis–Menten",
        P("v₀ increases with [S] as a rectangular hyperbola up to Vmax, when all active sites are saturated.", "hyperbola|hyperbolic; vmax|saturat", "L6"),
        P("Michaelis–Menten equation: v₀ = Vmax[S] / (Km + [S]).", "michaelis menten|equation", "L6"),
        P("At low [S] the reaction is first order (v ∝ [S]); at very high [S] it is zero order (v = Vmax).", "first order; zero order", "L6")
      ),
      S("Km and Vmax",
        P("Km is the [S] at which v₀ = Vmax/2; it has the units of concentration.", "km; half|vmax 2|½", "L6"),
        P("Km reflects affinity of the enzyme for the substrate inversely: high Km = low affinity; usually 10⁻²–10⁻⁵ mol/l.", "affinity; inverse|high km|low affinity", "L6"),
        P("Vmax reflects catalytic efficiency and the stability of the ES complex (inversely).", "vmax; efficien|stability", "L6"),
        P("Example: brain hexokinase Km for glucose 0.05 mmol/l vs liver glucokinase 5 mmol/l.", "hexokinase; glucokinase", "L6")
      ),
      S("Lineweaver–Burk",
        P("Double-reciprocal plot 1/v₀ vs 1/[S] gives a straight line: y-intercept 1/Vmax, x-intercept −1/Km, slope Km/Vmax.", "lineweaver burk|double reciprocal; 1 vmax|intercept", "L6")
      )
    ]
  }, CH([
    ["Velocity and units", [
      "reaction rate is the fall of substrate or rise of product over time",
      "we measure the initial velocity v0, when substrate is in large excess over enzyme and little product exists",
      "v0 is linearly proportional to the enzyme concentration",
      "1 international unit (U) converts 1 µmol of substrate per minute at 25 °C under optimal conditions",
      "the katal converts 1 mol per second, 1 U = 16.67 nkat",
      "specific activity is units per mg of protein and measures purity; serum enzymes are reported in U/l"
    ]],
    ["Michaelis–Menten", [
      "as substrate concentration rises, v0 rises along a rectangular hyperbola",
      "at high substrate every active site is busy and v0 reaches Vmax",
      "the Michaelis–Menten equation: v0 = Vmax[S] / (Km + [S])",
      "at low [S] the rate is first order, proportional to [S]",
      "at very high [S] the rate is zero order, equal to Vmax"
    ]],
    ["Km and Vmax", [
      "Km is the substrate concentration that gives half of Vmax, so it has concentration units",
      "putting v = Vmax/2 into the equation gives Km = [S]",
      "Km is like the dissociation constant of ES, an inverse measure of affinity: high Km, low affinity",
      "Km usually lies between 10^-2 and 10^-5 mol/l",
      "Vmax shows catalytic efficiency and is inversely related to ES stability",
      "brain hexokinase has Km 0.05 mmol/l for glucose, liver glucokinase 5 mmol/l"
    ]],
    ["Lineweaver–Burk", [
      "Lineweaver and Burk took reciprocals of both sides to get a straight line",
      "1/v0 against 1/[S]: y-intercept 1/Vmax, x-intercept −1/Km, slope Km/Vmax",
      "it makes Km and Vmax and inhibitor types easy to read"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE7 */
  essays.push(X({
    id: 407, num: "7", topic: "pe", lecture: "F7", day: 4,
    q: "Effects of various factors on the enzymatic reactions - temperature, pH, activators and inhibitors.",
    draw: "Bell curves for temperature (optimum 35–45 °C) and pH. Three Lineweaver–Burk plots: competitive (lines cross on the y-axis: Vmax same, Km ↑), non-competitive (cross on the x-axis: Km same, Vmax ↓), uncompetitive (parallel lines: both ↓). List of irreversible poisons.",
    hook: "Three kinds of saboteur. The competitive one is a look-alike who sits in the customer's chair (active site); flood the shop with real customers and he gets pushed out: Km up, Vmax the same. The non-competitive one jams the machine from the side: no matter how many customers come, the shop runs slower (Vmax down, Km the same). The uncompetitive one only grabs a customer already sitting down (ES), locking them in: both drop. The irreversible ones are arsonists: nerve gas, cyanide, aspirin glue themselves on for good.",
    links: "Kinetics in PE6; regulation in PE8; respiratory chain poisons in BE14.",
    setting: "Any enzyme reaction; drugs work here: many are antimetabolites (competitive inhibitors).",
    cast: [["Competitive inhibitor", "Substrate analogue, binds active site of free E; Km ↑, Vmax unchanged; overcome by more S"], ["Non-competitive inhibitor", "Binds E or ES away from the active site; Vmax ↓, Km unchanged"], ["Uncompetitive inhibitor", "Binds only ES; Vmax ↓ and Km ↓"], ["Irreversible inhibitor", "Covalent, destroys active enzyme (poisons)"], ["Activators", "Metal ions, thiols (GSH, Cys), coenzymes, allosteric activators, Cl⁻ for salivary amylase"]],
    twists: ["Temperature: rate rises until the enzyme denatures; optimum mostly 35–45 °C; S–S bonds and simple enzymes resist heat (myokinase survives 100 °C).", "pH optimum depends on ionisable groups in the active site and substrate (pepsin acidic, trypsin alkaline).", "Competitive inhibition depends on the inhibitor/substrate ratio; non-competitive only on [I]."],
    disease: ["**Statins** (HMG-CoA analogues) competitively inhibit HMG-CoA reductase → lower cholesterol.", "**Methotrexate/aminopterin** competitively inhibit dihydrofolate reductase (cancer); **5-FU** blocks thymidylate synthase; **allopurinol** blocks xanthine oxidase (gout).", "**Organophosphates** and nerve gases (sarin, soman, tabun, DIFP) irreversibly block serine enzymes (acetylcholinesterase).", "**Cyanide** irreversibly blocks cytochrome oxidase; heavy metals (Hg, Pb), arsenic (lewisite) block –SH enzymes; **aspirin** acetylates COX."],
    connect: ["Respiratory chain inhibitors (rotenone, antimycin, CN⁻, CO) in BE14.", "Malonate blocking succinate DH is used to map the TCA cycle and respiratory chain.", "Avidin in raw egg white binds biotin (PE10)."],
    angle: ["Draw all three Lineweaver–Burk patterns and say what happens to Km and Vmax.", "Have one drug example for each type: statin/methotrexate (competitive), aspirin (irreversible)."],
    rapid: [["**Succinate DH**", "FAD", "Competitively inhibited by malonate", "–", "Malonate the copycat"], ["**Xanthine oxidase**", "Mo, FAD", "Competitively inhibited by allopurinol", "Gout treatment", "Allopurinol jams the uric acid maker"], ["**Dihydrofolate reductase**", "NADPH", "Inhibited by methotrexate, aminopterin", "Cancer chemotherapy", "Starve DNA of folate"], ["**Thymidylate synthase**", "N⁵,N¹⁰-methylene-THF", "Inhibited by 5-FU", "Chemotherapy", "No T for DNA"], ["**HMG-CoA reductase**", "NADPH", "Competitively inhibited by statins", "Hypercholesterolaemia", "Statin look-alike"], ["**Acetylcholinesterase**", "Serine enzyme", "Irreversibly blocked by organophosphates, sarin", "Nerve gas poisoning", "Serine glued shut"], ["**Cytochrome oxidase**", "Cu, heme", "Irreversibly blocked by cyanide; uncompetitive by azide", "Cyanide poisoning", "Fastest poison"], ["**Alcohol DH**", "Zn, NAD⁺", "Non-competitive: tetramethylene sulfoxide", "–", "Jammed from the side"], ["**COX**", "Heme", "Irreversibly acetylated by aspirin", "Antiplatelet effect", "Aspirin glue"]],
    sections: [
      S("Temperature and pH",
        P("Rate rises with temperature (more molecules over the energy barrier) up to the optimum (mostly 35–45 °C), then falls as the enzyme denatures.", "temperature; optimum|denatur", "L7"),
        P("Enzymes differ in heat sensitivity: simple and S–S-rich enzymes are more stable (myokinase resists 100 °C).", "stable|myokinase|disulfide", "L7"),
        P("Each enzyme has an optimum pH, set by the ionisable groups (pKa) of the active site and substrate.", "ph; optimum|ionisable|ionizable|pka", "L7")
      ),
      S("Reversible inhibition",
        P("Competitive inhibitors are substrate analogues (antimetabolites) that bind the active site of free enzyme; Km ↑, Vmax unchanged; overcome by excess substrate; depend on [I]/[S].", "competitive; analogue|analog|antimetabolite; km", "L7"),
        P("Examples: malonate → succinate dehydrogenase; allopurinol → xanthine oxidase; methotrexate/aminopterin → dihydrofolate reductase; 5-FU → thymidylate synthase; statins → HMG-CoA reductase.", "malonate|allopurinol|methotrexate|statin|5 fu", "L7"),
        P("Non-competitive inhibitors bind E or ES outside the active site; Vmax ↓, Km unchanged; not reversed by substrate (tetramethylene sulfoxide → alcohol DH).", "non competitive|noncompetitive; vmax", "L7"),
        P("Uncompetitive inhibitors bind only ES; both Vmax and Km decrease (azide NaN₃ → oxidised cytochrome oxidase).", "uncompetitive; azide|es", "L7")
      ),
      S("Irreversible inhibition",
        P("Irreversible inhibitors modify the enzyme covalently and lower the amount of active enzyme; usually poisons.", "irreversible; covalent|poison", "L7"),
        P("Serine-enzyme poisons: organophosphates, DIFP, nerve gases (sarin, soman, tabun); –SH-enzyme poisons: organomercurials, iodoacetamide, arsenic (lewisite), Hg, Pb.", "organophosph|sarin|nerve gas|difp; iodoacetamide|arsenic|lewisite|mercur|lead", "L7"),
        P("Cyanide binds cytochrome oxidase; aspirin acetylates COX; cofactor inhibitors: hydrazine/cyanide block PLP, avidin binds biotin.", "cyanide; aspirin; avidin|hydrazine", "L7")
      ),
      S("Activators",
        P("Activators: metal ions (Mg²⁺ all kinases, Zn²⁺ LDH/ALP/alcohol DH/carbonic anhydrase, Mn²⁺, Cu²⁺, Mo, Fe), thiol compounds (GSH, Cys), coenzymes, allosteric activators, anions (Cl⁻ for salivary amylase).", "activator; metal|mg|thiol|chloride|cl", "L7")
      )
    ]
  }, CH([
    ["Temperature and pH", [
      "higher temperature gives more molecules enough energy, so the rate rises",
      "above the optimum (mostly 35–45 °C) the enzyme denatures and the rate falls",
      "simple enzymes and those with disulfide bonds resist heat, myokinase even at 100 °C",
      "each enzyme has an optimum pH set by the ionisable groups of its active site and substrate"
    ]],
    ["Reversible inhibition", [
      "competitive inhibitors are substrate look-alikes (antimetabolites) that bind the active site of free enzyme",
      "Vmax stays the same, Km rises, more substrate overcomes them, the effect depends on the inhibitor/substrate ratio",
      "malonate blocks succinate dehydrogenase, allopurinol blocks xanthine oxidase",
      "methotrexate and aminopterin block dihydrofolate reductase, 5-FU blocks thymidylate synthase, statins block HMG-CoA reductase",
      "non-competitive inhibitors bind E or ES away from the active site",
      "Km stays the same, Vmax falls in proportion to the inhibitor, substrate can't reverse it (tetramethylene sulfoxide on alcohol dehydrogenase)",
      "uncompetitive inhibitors bind only the ES complex, both Vmax and Km fall (azide on cytochrome oxidase)"
    ]],
    ["Irreversible inhibition", [
      "irreversible inhibitors modify the enzyme covalently and remove active enzyme, they are poisons",
      "serine-enzyme poisons: organophosphates, DIFP and nerve gases (sarin, soman, tabun)",
      "thiol-enzyme poisons: organomercury compounds, iodoacetamide, arsenic (lewisite), mercury and lead",
      "cyanide binds cytochrome oxidase, aspirin acetylates COX",
      "cofactor blockers: cyanide and hydrazine bind PLP, avidin from raw egg binds biotin"
    ]],
    ["Activators", [
      "metal ions activate most enzymes: Mg2+ every kinase, Zn2+ LDH, alkaline phosphatase, alcohol DH, carbonic anhydrase",
      "Mn2+ (Mn-SOD, arginase), Cu2+ (SOD1, tyrosinase, cytochrome oxidase), Mo (xanthine oxidase), Fe (MAO)",
      "thiol compounds (glutathione, cysteine) keep –SH groups reduced",
      "coenzymes and allosteric activators, and anions such as Cl- for salivary amylase"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE8 */
  essays.push(X({
    id: 408, num: "8", topic: "pe", lecture: "F8", day: 4,
    q: "Control of enzyme activity. Multienzyme systems. Regulatory enzymes. Mechanisms of regulation of enzyme quantity and enzyme activity.",
    draw: "Pathway A → B → C → D → P with the first enzyme marked 'rate-limiting' and P looping back (feedback inhibition). Then two columns: AMOUNT (synthesis: induction/repression; degradation: ubiquitin–proteasome) vs ACTIVITY (allosteric: sigmoid curve; covalent: kinase + ATP / phosphatase; zymogen cleavage; protein–protein binding).",
    hook: "A metabolic pathway is an assembly line, and the slowest worker sets the pace, so that's the one management controls. Management has two kinds of tools. Slow but lasting: hire or fire workers (induce or repress the gene, change how fast the enzyme is destroyed). Fast: tap the worker on the shoulder (allosteric modulator), give him a phosphate badge (covalent modification by a kinase), cut off his handcuffs (zymogen activation) or pair him with a minder protein (protein–protein binding).",
    links: "Kinetics in PE6–PE7; examples everywhere in carbohydrate, lipid and N-compound metabolism.",
    setting: "Multienzyme systems: free enzymes in cytosol/matrix (glycolysis, PPP, β-oxidation), stable complexes (PDH, α-KGDH, fatty acid synthase), membrane-bound chains (respiratory chain, microsomal hydroxylases).",
    cast: [["Rate-limiting (regulatory) enzyme", "Slowest step, usually first or at a branch point"], ["Allosteric enzyme", "Oligomer with catalytic and regulatory subunits; sigmoid curve, K₀.₅"], ["Protein kinases", "Phosphorylate Ser/Thr or Tyr with ATP"], ["Protein phosphatases", "Remove the phosphate"], ["Zymogens", "Inactive precursors cut into active enzymes (pepsinogen, trypsinogen, clotting factors)"], ["Ubiquitin–proteasome", "Tags and destroys enzymes (HMG-CoA reductase, ERAD)"], ["PKA / PP1 / inhibitor-1", "Classic protein–protein switch in glycogen metabolism"]],
    twists: ["**Feedback (retro-)inhibition**: the end product inhibits the first enzyme; **feed-forward activation**: a substrate activates a later enzyme.", "Homotropic allostery: the substrate itself is the modulator (cooperativity); heterotropic: another molecule is.", "Some enzymes have many phosphorylation sites (glycogen synthase); phosphorylation can activate (glycogen phosphorylase) or inhibit (glycogen synthase)."],
    disease: ["Barbiturates and other xenobiotics **induce cytochrome P450** → heme is used up → ALA synthase is de-repressed → can trigger acute porphyria attacks.", "Loss of feedback control causes overproduction diseases (gout from PRPP synthetase resistant to feedback, PE9b).", "Premature zymogen activation in the pancreas → acute pancreatitis."],
    connect: ["Glycolysis is controlled at hexokinase, PFK-1 and pyruvate kinase (carbohydrate section).", "HMG-CoA reductase is regulated by phosphorylation, SREBP transcription and sterol-driven degradation (lipid section).", "Enzyme half-life depends on the oxidant/antioxidant balance (BE16)."],
    angle: ["Zymogen activation and inhibitors are examined with clinical examples: matrix metalloproteinases (MMPs) are secreted as pro-enzymes and held in check by TIMPs; imbalance drives COPD, asthma and tumour invasion (a research theme of the department).", "Explain why regulatory enzymes are usually at the start or at a branch point.", "Contrast the speed and duration of genetic regulation vs allosteric vs covalent regulation."],
    rapid: [["**Acetyl-CoA carboxylase**", "Biotin", "Allosteric: citrate +, palmitoyl-CoA −; covalent: PKA/AMPK −", "–", "Citrate builds the chain"], ["**Aspartate transcarbamoylase**", "–", "Allosteric: CTP inhibits (feedback)", "–", "Classic allosteric textbook enzyme"], ["**Glycogen phosphorylase**", "PLP", "Phosphorylation activates", "McArdle (muscle form missing)", "Phosphate = go"], ["**Glycogen synthase**", "UDP-glucose", "Phosphorylation (many sites) inhibits", "GSD 0", "Phosphate = stop"], ["**HMG-CoA reductase**", "NADPH", "Sterols → ubiquitination → proteasome (ERAD)", "Statins target it", "Fired by the sterol boss"], ["**ALA synthase**", "PLP", "Repressed by heme; induced when P450 is induced", "Acute porphyria attacks", "Heme keeps it quiet"], ["**Trypsinogen**", "–", "Zymogen cut by enteropeptidase", "Pancreatitis", "Handcuffs cut in the gut"], ["**Glutamine synthetase**", "ATP", "Adenylylation (AMP) controls it", "–", "AMP-tagged"]],
    sections: [
      S("Multienzyme systems",
        P("Free individual enzymes linked by intermediates (product of one = substrate of next): glycolysis, gluconeogenesis, PPP, β-oxidation, cholesterol and porphyrin synthesis.", "free|individual; glycolysis|intermediate", "L8"),
        P("Multienzyme complexes work only as a complex: pyruvate DH, α-ketoglutarate DH, fatty acid synthase.", "complex; pyruvate dehydrogenase|fatty acid synthase", "L8"),
        P("Membrane-bound systems: respiratory chain, microsomal hydroxylase chains.", "membrane; respiratory chain|microsom", "L8")
      ),
      S("Regulatory enzymes",
        P("The whole pathway runs at the speed of the slowest (rate-limiting) reaction; its enzyme is usually the regulatory one, at the start or at a branch point.", "rate limiting|slowest; regulatory; first|branch", "L8"),
        P("Feedback (retro-) inhibition by the end product; feed-forward activation by a substrate.", "feedback|feed back|retro; feed forward|feedforward", "L8"),
        P("Enzymes are constitutive (housekeeping, constant) or inducible.", "constitutive|housekeeping; inducible", "L8")
      ),
      S("Amount of enzyme",
        P("Amount depends on turnover: rate of synthesis (induction/repression of the gene: slow, long-lasting, mostly hormones, growth factors, hypoxia) and rate of degradation.", "synthesis; induction|repression|suppression; degradation|turnover", "L8"),
        P("Example: barbiturates and steroids induce cytochrome P450; heme is used up, leaves the repressor, and ALA synthase is induced.", "p450|cyp; barbiturate|heme|ala synthase", "L8"),
        P("Half-life depends on the protease/antiprotease and oxidant/antioxidant balance; e.g. sterols trigger ubiquitination and proteasomal degradation of HMG-CoA reductase (ERAD).", "half life; ubiquitin|proteasom", "L8")
      ),
      S("Activity of enzyme",
        P("Allosteric regulation (fast, short): oligomeric enzymes with an allosteric site that binds modulators unlike the substrate; sigmoid v–[S] curve (cooperativity), K₀.₅; homotropic (substrate) or heterotropic (other molecule); e.g. acetyl-CoA carboxylase, aspartate transcarbamoylase.", "allosteric; sigmoid|cooperativ; homotropic|heterotropic", "L8"),
        P("Covalent modification (fast, hormone-driven): phosphorylation of Ser/Thr/Tyr by protein kinases with ATP, reversed by protein phosphatases; also adenylation, uridylation, ADP-ribosylation (PARP), acetylation, methylation.", "covalent; phosphorylation; kinase; phosphatase", "L8"),
        P("Glycogen phosphorylase is activated and glycogen synthase (several sites) is inhibited by phosphorylation.", "glycogen phosphorylase|glycogen synthase", "L8"),
        P("Proteolytic activation of zymogens: digestive enzymes, clotting and fibrinolysis, matrix-degrading enzymes.", "zymogen|proteolytic|proenzyme", "L8"),
        P("Protein–protein binding: PKA regulatory/catalytic subunits, PP1 with inhibitor-1, NF-κB/IκB, p53/MDM2.", "protein protein|inhibitor 1|ikb|mdm2", "L8")
      )
    ]
  }, CH([
    ["Multienzyme systems", [
      "enzymes of a pathway work together as multienzyme systems",
      "free enzymes in cytosol, matrix or nucleus linked by intermediates: glycolysis, gluconeogenesis, PPP, β-oxidation, cholesterol and porphyrin synthesis",
      "stable multienzyme complexes that work only together: pyruvate DH, α-ketoglutarate DH, fatty acid synthase",
      "systems bound to membranes: the respiratory chain and microsomal hydroxylase chains"
    ]],
    ["Regulatory enzymes", [
      "steps of a pathway run at different speeds, the slowest step sets the speed of the whole pathway",
      "the enzyme of that rate-limiting step is usually the regulatory one",
      "it sits at the start of the pathway or at a branch point",
      "the end product inhibits it: feedback (retro-) inhibition",
      "a substrate can activate a later step: feed-forward activation",
      "constitutive (housekeeping) enzymes are always made, inducible ones change with inducers or repressors"
    ]],
    ["Amount of enzyme", [
      "the amount of enzyme depends on its rate of synthesis and degradation",
      "induction and repression of the gene is slow but long-lasting, driven by hormones, growth factors, hypoxia",
      "barbiturates and steroids induce cytochrome P450, heme is used up, leaves the repressor, and ALA synthase is induced",
      "the half-life depends on the protease/antiprotease and oxidant/antioxidant balance",
      "excess sterols make HMG-CoA reductase ubiquitinated and destroyed by proteasomes (ERAD)"
    ]],
    ["Activity of enzyme", [
      "allosteric regulation is fast and short-lasting",
      "allosteric enzymes are oligomers with catalytic and regulatory subunits and an allosteric site for modulators unlike the substrate",
      "they give a sigmoid curve (cooperative binding) with K0.5 instead of Km",
      "homotropic when the substrate is the modulator, heterotropic when another compound is; examples acetyl-CoA carboxylase, aspartate transcarbamoylase",
      "covalent modification is fast and driven by hormones",
      "protein kinases phosphorylate Ser, Thr or Tyr using ATP, protein phosphatases remove the phosphate",
      "phosphorylation activates glycogen phosphorylase and inhibits glycogen synthase",
      "other modifications: adenylation, uridylation, ADP-ribosylation (PARP), acetylation, methylation",
      "proteolytic activation turns zymogens into enzymes: digestion, clotting, fibrinolysis",
      "protein–protein binding: PKA subunits, PP1 with inhibitor-1, NF-κB with IκB, p53 with MDM2"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE9a */
  essays.push(X({
    id: 409, num: "9a", topic: "pe", lecture: "F9", day: 5,
    q: "Diagnostic significance of enzymes. Units of measurement of enzyme activity. (Syllabus topic 9, part a)",
    draw: "Timeline after myocardial infarction (hours → days) with three humps: CK (starts 4–6 h, peak ~12–24 h, normal 2–3 d), AST (8–12 h, peak 24–48 h, normal 3–5 d), LDH (12–18 h, peak 48–62 h, normal 7–10 d). Beside it: LDH electrophoresis — MI: LDH1 > LDH2 (flipped); hepatitis: LDH5.",
    hook: "Enzymes belong inside cells. When cells die, they spill their enzymes into blood like a burst piñata, and each organ has its own candy. Heart cells spill CK-MB and LDH1, liver cells ALT and LDH5, muscle spills CK-MM, the pancreas amylase and lipase, bone ALP, prostate acid phosphatase. If mitochondrial enzymes show up too, the damage went deep. In a heart attack the piñatas burst in order: CK first, then AST, then LDH, which lingers for a week.",
    links: "Isoenzymes in PE5; enzyme units in PE6; enzymopathies in PE9b.",
    setting: "Measured in serum or plasma (also CSF, urine, gastric juice) and compared with reference ranges; level = release − elimination.",
    cast: [["Functional plasma enzymes", "Work in plasma: LPL, LCAT, ceruloplasmin, clotting/fibrinolysis proenzymes; made by the liver (↓ in liver disease)"], ["Secreted non-functional enzymes", "α-Amylase, lipase from pancreas"], ["Cellular non-functional enzymes", "ALT, AST, CK, LDH: rise = tissue damage"], ["ALT (GPT)", "Cytoplasmic, highest in liver"], ["AST (GOT)", "Cytoplasmic 35% + mitochondrial 65%; heart, liver, muscle"], ["CK", "BB brain, MB heart, MM muscle"], ["LDH", "5 isoenzymes; LDH1/2 heart and RBC, LDH4/5 liver and muscle"], ["ALP", "pH 8.5–9.5; liver/bile, bone, intestine, placenta"], ["ACP", "pH 3.6–6; prostate, bone osteoclasts"]],
    twists: ["The serum level is the balance between enzyme release (synthesis, cell turnover, damage) and its elimination.", "Mitochondrial isoenzymes in blood (e.g. mitochondrial AST) mean more severe cell damage.", "A second rise of AST after normalising means the infarct is extending.", "Children have 2–2.5× (up to 5–6×) higher ALP from growing bone; pregnancy raises ALP (placental)."],
    disease: ["**Myocardial infarction**: CK-MB ↑ (4–6 h, max ~12–24 h, normal 2–3 d), AST ↑ up to 10× (8–12 h, max 24–48 h, normal 3–5 d), LDH1 > LDH2 (12–18 h, max 48–62 h, normal 7–10 d).", "**Viral hepatitis**: ALT up more than 100×, rising around day 15 when jaundice appears, normal after day 45; LDH5 ↑.", "**Acute pancreatitis**: amylase rises within 2–12 h, lipase within 4–8 h.", "**ALP ↑** in cholestasis/obstructive jaundice and bone disease with osteoblast activity (rickets, osteomalacia, bone tumours); **ACP ↑** in prostate cancer with bone metastases.", "**CK-MM** ↑ in muscular dystrophy, polymyositis, trauma; **CK-BB** in stroke, brain tumours, meningitis, prostate/lung cancer."],
    connect: ["Isoenzyme structure (LDH H/M tetramers) from PE5 and PE2b.", "Ischaemia: no O₂ → no ATP → Na⁺/K⁺-ATPase stops → cell swells and bursts → LDH-H leaks (BE14).", "ALT and AST are PLP-dependent transaminases (vitamin B6, PE10; N-compounds section)."],
    angle: ["Draw the MI enzyme timeline and know which rises first and which stays longest.", "Explain the LDH1/LDH2 flip and why LDH5 points to the liver."],
    rapid: [["**ALT (GPT)**", "PLP", "Cytoplasmic, liver", "Viral hepatitis (>100×)", "L for Liver"], ["**AST (GOT)**", "PLP", "Cyto 35% + mito 65%", "MI (up to 10×), hepatitis, myositis", "Mito AST = deep damage"], ["**CK-MB**", "Mg-ATP", "Up to 6% of total CK", "MI: starts 4–6 h, first to normalise", "MB = My Beat"], ["**CK-MM**", "Mg-ATP", "94–100% of CK", "Muscular dystrophy, polymyositis, trauma", "MM = Muscle Mass"], ["**LDH1**", "NAD⁺, H₄", "Heart and RBC", "MI (LDH1 > LDH2), haemolysis", "Heart flips the 1"], ["**LDH5**", "NAD⁺, M₄", "Liver, skeletal muscle", "Hepatitis", "Five for the liver"], ["**ALP**", "Zn, Mg; pH 9", "Liver/bile, bone, placenta, intestine", "Cholestasis, rickets, bone tumours", "Alkaline bones and bile"], ["**ACP**", "pH 5", "Prostate, osteoclasts", "Prostate cancer with bone metastases", "Acid prostate"], ["**Amylase / lipase**", "Cl⁻ activates amylase", "Secreted by pancreas", "Acute pancreatitis (amylase 2–12 h, lipase 4–8 h)", "The pancreas leak"]],
    sections: [
      S("Principles",
        P("Enzyme activity is measured in body fluids (serum, plasma, CSF, urine) and compared with reference values; the level reflects synthesis, release from dying cells and elimination.", "serum|plasma|body fluid; reference|normal", "L9"),
        P("Functional plasma enzymes act in plasma (LPL, LCAT, ceruloplasmin, clotting and fibrinolysis proenzymes); made in the liver, so they fall in liver disease.", "functional; lpl|lcat|clotting|ceruloplasmin; liver", "L9"),
        P("Non-functional plasma enzymes have no role in plasma: secreted (amylase, lipase) and cellular (ALT, AST, CK, LDH); a rise means tissue damage, mitochondrial isoenzymes mean severe damage, specific isoenzymes point to the organ.", "non functional|nonfunctional; secreted; cellular; damage", "L9")
      ),
      S("Main diagnostic enzymes",
        P("ALT (GPT): cytoplasmic, highest in liver; >100× in acute viral hepatitis, rising ~day 15 with jaundice, normal after ~day 45.", "alt|gpt|alanine; hepatitis|liver", "L9"),
        P("AST (GOT): heart, liver, muscle; cytoplasmic 35%, mitochondrial 65%; used in MI, liver disease and myopathies.", "ast|got|aspartate; mitochondrial|myocardial", "L9"),
        P("CK: BB (brain, prostate, lung), MB (myocardium, up to 6%), MM (skeletal muscle, 94–100%); MB in MI, MM in dystrophy/myositis/trauma, BB in stroke, brain tumours, meningitis.", "ck|creatine kinase; mb|mm|bb", "L9"),
        P("LDH: 5 isoenzymes (H and M); LDH1 heart/RBC (MI, haemolysis), LDH5 liver/muscle (hepatitis), LDH3 leukaemia and metastases.", "ldh; ldh1|ldh5|isoenzyme", "L9"),
        P("ALP (pH 8.5–9.5; liver, bone, intestine, placenta, bile): ↑ cholestasis, obstructive jaundice, rickets, osteomalacia, bone tumours; higher in children and pregnancy.", "alkaline phosphatase|alp; cholestasis|bone|jaundice", "L9"),
        P("ACP (pH 3.6–6; prostate, osteoclasts): ↑ prostate carcinoma with bone metastases.", "acid phosphatase|acp; prostate", "L9"),
        P("α-Amylase and lipase rise in acute pancreatitis (amylase in 2–12 h, lipase in 4–8 h), also parotitis, perforated ulcer, renal disease.", "amylase; lipase; pancreatitis", "L9")
      ),
      S("Myocardial infarction",
        P("CK (CK-MB): rises at 4–6 h, maximum ~12–24 h, normal in 2–3 days.", "ck; 4 6|6 h|2 3", "L9"),
        P("AST: rises at 8–12 h, maximum 24–48 h (up to 10×), normal in 3–5 days; a second rise means extension of the infarct.", "ast|got; 24 48|3 5|second rise", "L9"),
        P("LDH: rises at 12–18 h, maximum 48–62 h, stays raised 7–10(–15) days; LDH1 > LDH2.", "ldh; ldh1|7 10|48", "L9")
      )
    ]
  }, CH([
    ["Principles", [
      "enzyme activity is measured in serum, plasma, CSF, urine or gastric juice and compared with reference values",
      "the level is the balance of synthesis, release from dying cells and elimination",
      "functional plasma enzymes work in the plasma: LPL, LCAT, ceruloplasmin, clotting and fibrinolysis proenzymes",
      "they are made by the liver, so liver disease lowers them",
      "non-functional plasma enzymes have no job in plasma and are normally low",
      "secreted ones (amylase, lipase) leak a little from exocrine glands",
      "cellular ones (ALT, AST, CK, LDH) rise when cells are damaged, in proportion to the damage",
      "mitochondrial isoenzymes in blood mean severe damage, specific isoenzymes point to the organ"
    ]],
    ["Main diagnostic enzymes", [
      "ALT (GPT) is cytoplasmic and highest in liver: in acute viral hepatitis it rises over 100×, around day 15 with jaundice, normal after day 45",
      "AST (GOT) is in heart, liver and muscle, 35% cytoplasmic and 65% mitochondrial, used in MI, liver disease and myositis",
      "CK: BB in brain, prostate and lung, MB in heart, MM in skeletal muscle",
      "CK-MB in MI; CK-MM in muscular dystrophy, polymyositis, trauma; CK-BB in stroke, brain tumours, meningitis",
      "LDH has 5 isoenzymes: LDH1 and 2 in heart and red cells, LDH4 and 5 in liver and muscle",
      "alkaline phosphatase (pH 9) rises in cholestasis, obstructive jaundice, rickets, osteomalacia and bone tumours, and is high in children and pregnancy",
      "acid phosphatase (pH 5) from prostate and osteoclasts rises in prostate cancer with bone metastases",
      "amylase and lipase rise in acute pancreatitis: amylase in 2–12 h, lipase in 4–8 h"
    ]],
    ["Myocardial infarction", [
      "after a heart attack the enzymes rise in order",
      "CK (CK-MB) first: starts at 4–6 h, peaks around 12–24 h, normal in 2–3 days",
      "AST next: starts at 8–12 h, peaks at 24–48 h up to 10×, normal in 3–5 days",
      "a second AST rise after normalising means the infarct is extending",
      "LDH last: starts at 12–18 h, peaks at 48–62 h, stays up 7–10 days",
      "LDH1 becomes higher than LDH2, the flipped pattern"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE9b */
  essays.push(X({
    id: 410, num: "9b", topic: "pe", lecture: "F9", day: 5,
    q: "Enzyme deficiencies/disorders (enzymopathies) - common characteristic, metabolic effects. (Syllabus topic 9, part b)",
    draw: "A → B → C → D → E → P with enzymes E1–E4. Draw a red X at E3: (1) no P → deficiency disease; (2) P no longer inhibits E1 → everything upstream speeds up; (3) D piles up → small molecules spill into urine (fructosuria, galactosuria), big ones are stored (glycogenoses, sphingolipidoses). Side box: overproduction (acute intermittent porphyria), transport block (Hartnup).",
    hook: "Break one machine on an assembly line and three things happen. The factory runs out of the finished product (deficiency disease). If that product used to tell the first machine to slow down, nobody tells it anymore, so the upstream machines go wild (loss of feedback: orotic aciduria, Lesch–Nyhan). And the parts pile up in front of the broken machine: small parts spill into urine, big ones clog the warehouse, the lysosome (storage diseases).",
    links: "Regulation and feedback in PE8; urea cycle, purines and porphyrins in the N-compounds section.",
    setting: "Any pathway in any tissue; inborn = gene mutation, acquired = secondary (liver disease, toxins, drugs).",
    cast: [["Inborn enzymopathy", "Mutation in the enzyme gene; a 'molecular disease' (Abderhalden)"], ["Acquired enzymopathy", "Secondary to disease, toxins or drugs"], ["G6PD variants", "Port Royal 40% activity; Oklahoma low affinity; B variant half-life 13 h vs 62 h"], ["PRPP synthetase variants", "Higher affinity or loss of feedback → gout"], ["HGPRT", "Purine salvage; total loss → Lesch–Nyhan, partial → gout"], ["ALA synthase", "Overactive in acute intermittent porphyria"]],
    twists: ["A mutation may change activity, substrate affinity, stability, coenzyme affinity or sensitivity to allosteric modulators.", "If the end product normally inhibits the first enzyme, the block removes that brake.", "Low-molecular-weight metabolites before a block leave in urine; high-molecular ones are stored, often in lysosomes."],
    disease: ["**Deficiency**: glycogen storage disease type 0 (no hepatic glycogen synthase).", "**Loss of feedback**: orotic aciduria (low CTP), Lesch–Nyhan (no HGPRT: low IMP/GMP, de novo purine synthesis runs wild; X-linked, gout + self-mutilation).", "**Accumulation**: argininosuccinic aciduria; fructosuria (fructokinase, aldolase B); galactosuria (galactokinase, GALT).", "**Storage**: von Gierke (glucose-6-phosphatase), Pompe (lysosomal acid α-glucosidase), Niemann–Pick (sphingomyelinase), Gaucher (β-glucocerebrosidase).", "**Overproduction**: acute intermittent porphyria (high ALA synthase); haemolysis from overactive adenosine deaminase in RBC.", "**Transport block**: Hartnup disease (neutral amino acids in urine)."],
    connect: ["Urea cycle defects: earlier steps (1, 2) give worse hyperammonaemia (N-compounds section).", "Porphyrias: ALA in blood → abdominal pain and neuropsychiatric symptoms; porphyrins → photosensitivity via ROS (BE16).", "Feedback inhibition logic from PE8."],
    angle: ["Prof. Vlaykova taught the enzymopathy lecture: be ready to draw the A → P scheme and give one example for each consequence.", "Know that gout can come from PRPP synthetase variants or partial HGPRT deficiency."],
    rapid: [["**Glucose-6-phosphatase**", "–", "Last step of glycogenolysis/GNG", "von Gierke (GSD I): hypoglycaemia, big liver", "Liver can't release sugar"], ["**Acid α-glucosidase**", "Lysosomal", "–", "Pompe (GSD II): heart failure", "Lysosome glycogen jam"], ["**Sphingomyelinase**", "Lysosomal", "–", "Niemann–Pick", "Myelin wrapper piles up"], ["**β-Glucocerebrosidase**", "Lysosomal", "–", "Gaucher", "Glucocerebroside storage"], ["**HGPRT**", "PRPP", "Salvage keeps IMP/GMP feedback", "Lesch–Nyhan (X-linked), gout", "No recycling, boys self-harm"], ["**PRPP synthetase**", "Mg-ATP, ribose-5-P", "Feedback by purine nucleotides", "Gout if superactive/resistant", "The runaway starter"], ["**Orotate PRT / OMP decarboxylase**", "PRPP", "CTP feedback lost", "Orotic aciduria", "Orange crystals in urine"], ["**Argininosuccinase**", "–", "Urea cycle", "Argininosuccinic aciduria", "Substrate leaks into urine"], ["**ALA synthase**", "PLP", "Repressed by heme", "Acute intermittent porphyria (overproduction)", "No brake on heme start"]],
    sections: [
      S("Definition and basis",
        P("Enzymopathy: inborn or acquired defect or absence of an enzyme causing a metabolic disorder (Abderhalden).", "enzymopathy; inborn|inherited|acquired", "L9"),
        P("Inborn enzymopathies come from gene mutations (point, chromosomal, nuclear or extranuclear) that change the enzyme structure: they are molecular diseases.", "mutation; molecular|gene", "L9"),
        P("Results of mutations: no change, decreased activity (G6PD Port Royal 40%), changed substrate affinity (PRPP synthetase → gout), decreased stability (G6PD B: t½ 13 h vs 62 h), changed coenzyme affinity (glutathione reductase–B2), changed sensitivity to allosteric modulators (PRPP synthetase).", "activity; affinity; stability|half life; allosteric|coenzyme", "L9")
      ),
      S("Metabolic block",
        P("Most often the activity of one step falls → metabolic block.", "metabolic block|block", "L9"),
        P("If the block is in the synthesis of an important product → deficiency disease (glycogen storage disease type 0: no hepatic glycogen synthase).", "deficiency; gsd 0|glycogen synthase|type 0", "L9"),
        P("If the end product normally inhibits the first enzyme → loss of feedback, upstream steps speed up: orotic aciduria (low CTP), Lesch–Nyhan (HGPRT deficiency → low IMP/GMP).", "feedback; orotic|lesch nyhan|hgprt", "L9")
      ),
      S("Accumulation and storage",
        P("The substrate before the block accumulates (and earlier metabolites if steps are reversible); small molecules appear in blood and urine: argininosuccinic aciduria, fructosuria (fructokinase, aldolase B), galactosuria (galactokinase, GALT).", "accumulat; urine|aciduria|fructosuria|galactosuria", "L9"),
        P("Large molecules are deposited in cells, often lysosomes → storage diseases: von Gierke (glucose-6-phosphatase), Pompe (acid α-glucosidase), Niemann–Pick (sphingomyelinase), Gaucher (β-glucocerebrosidase).", "storage|lysosom; gierke|pompe|niemann|gaucher", "L9")
      ),
      S("Overproduction and other examples",
        P("Increased activity in an anabolic pathway → overproduction (acute intermittent porphyria: ALA synthase); in a catabolic pathway → increased breakdown (haemolytic anaemia from high adenosine deaminase in RBC).", "overproduction; porphyria|ala synthase", "L9"),
        P("Transport block: defect of a membrane transporter (Hartnup syndrome: neutral amino acids in urine).", "transport; hartnup", "L9"),
        P("Gout: superactive PRPP synthetase, resistance to feedback, partial HGPRT deficiency → hyperuricaemia, urate crystals in joints; Lesch–Nyhan: total HGPRT deficiency, X-linked, gout + self-mutilation, death before 20.", "gout; urate|uric", "L9"),
        B("Urea cycle defects all cause hyperammonaemia, worst when the block is at step 1 or 2; porphyrias: abdominal pain and neuropsychiatric signs from ALA, photosensitivity from porphyrins.", "ammonia|hyperammon; photosensitiv", "L9")
      )
    ]
  }, CH([
    ["Definition and basis", [
      "a change in the activity of an enzyme, especially a rate-limiting one, upsets the balance of the cell",
      "enzymopathy (Abderhalden): an inborn or acquired error of metabolism from a defective or absent enzyme",
      "inborn ones come from mutations in the gene, so they are molecular diseases",
      "a mutation may leave activity unchanged or lower it (G6PD Port Royal 40%)",
      "change substrate affinity (PRPP synthetase with higher affinity for ribose-5-P gives gout)",
      "lower stability (G6PD B half-life 13 h instead of 62 h)",
      "change coenzyme affinity (glutathione reductase and B2) or sensitivity to allosteric modulators (PRPP synthetase)"
    ]],
    ["Metabolic block", [
      "usually the activity of one step falls, a metabolic block",
      "if that pathway makes an important product, we get a deficiency disease, like glycogen storage disease type 0 without hepatic glycogen synthase",
      "if the end product normally inhibits the first enzyme, the brake is lost and upstream steps speed up",
      "orotic aciduria: low CTP no longer inhibits pyrimidine synthesis",
      "Lesch–Nyhan: no HGPRT, low IMP and GMP, de novo purine synthesis runs wild"
    ]],
    ["Accumulation and storage", [
      "the substrate in front of the block accumulates, and earlier ones if steps are reversible",
      "small molecules leak into blood and urine: argininosuccinic aciduria, fructosuria, galactosuria",
      "large molecules are deposited in cells, often in lysosomes: storage diseases",
      "glycogen storage: von Gierke (glucose-6-phosphatase), Pompe (lysosomal acid α-glucosidase)",
      "sphingolipidoses: Niemann–Pick (sphingomyelinase), Gaucher (β-glucocerebrosidase)"
    ]],
    ["Overproduction and other examples", [
      "higher activity in a synthetic pathway gives overproduction: acute intermittent porphyria with high ALA synthase",
      "higher activity in a catabolic pathway: haemolysis from overactive adenosine deaminase in red cells",
      "a defective transporter gives a transport block: Hartnup syndrome",
      "gout: superactive or feedback-resistant PRPP synthetase, or partial HGPRT deficiency, urate crystals in joints",
      "Lesch–Nyhan: total HGPRT deficiency, X-linked, gout with self-mutilation",
      "urea cycle defects cause hyperammonaemia, worst at the first two steps",
      "porphyrias: ALA causes abdominal pain and neuropsychiatric symptoms, porphyrins cause photosensitivity"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE10 */
  essays.push(X({
    id: 411, num: "10", topic: "pe", lecture: "F10", day: 6,
    q: "Water-soluble vitamins - chemical structure, metabolism and biochemical significance. Deficiency conditions.",
    draw: "Table with 4 columns: vitamin → coenzyme → reactions/enzymes → deficiency. B1 TPP (PDH, α-KGDH, transketolase; beriberi, Wernicke) · B2 FAD/FMN (SDH, acyl-CoA DH, oxidases) · B3 NAD⁺/NADP⁺ (LDH, MDH; pellagra) · B5 CoA, ACP · B6 PLP (transaminases, decarboxylases, ALA synthase, phosphorylase) · biotin (carboxylases) · folate THF (one-carbon; megaloblastic anaemia) · B12 (methylmalonyl-CoA mutase, methionine synthase; pernicious anaemia) · C (hydroxylation of Pro/Lys; scurvy). FORMULAS (seminar asks free + cofactor form): B1 = pyrimidine ring + thiazole ring joined by CH₂; TPP adds pyrophosphate on the thiazole ethyl-OH, active C2 of thiazole. B2 = dimethylisoalloxazine + ribitol; FMN = + phosphate on ribitol; FAD = FMN + AMP. B3 = nicotinic acid / nicotinamide (pyridine-3-carboxamide); NAD⁺ = nicotinamide–ribose–P–P–ribose–adenine; NADP⁺ = extra phosphate on adenosine 2′-OH; reduced at C4 of pyridine. B5 = pantoic acid + β-alanine; CoA = β-mercaptoethylamine–pantothenate–P–P–3′-phospho-ADP, active –SH. B6 = pyridoxol/pyridoxal/pyridoxamine (pyridine with CH₂OH/CHO/CH₂NH₂ at C4); PLP = pyridoxal + phosphate at C5-CH₂OH; aldehyde forms Schiff base with Lys. Biotin = fused ureido + thiophane ring + valeric acid tail amide-bound to Lys (biocytin); CO₂ on N1′. Folate = pteridine + PABA + glutamate; THF = reduced at 5,6,7,8; one-carbon on N5 and/or N10 (N5-methyl, N5,N10-methylene, N10-formyl, N5,N10-methenyl). B12 = corrin ring + Co³⁺; cofactors methylcobalamin, 5′-deoxyadenosylcobalamin. C = ascorbic acid (enediol lactone) ⇄ dehydroascorbate.",
    hook: "The B vitamins are the crew that keep the energy factory running, each with a job title. B1 (TPP) is the decarboxylator that cuts CO₂ off pyruvate. B2 (FAD) and B3 (NAD⁺) are the electron taxis. B5 is the CoA backpack that carries acyl groups. B6 (PLP) is the amino group juggler. Biotin carries CO₂ onto molecules. Folate carries single carbons for DNA, and B12 hands the methyl group on. Vitamin C is the handyman who hydroxylates collagen and keeps iron reduced.",
    links: "Coenzymes in PE5; PDH and respiratory chain in BE14; antioxidants in BE16; fat-soluble vitamins in PE11.",
    setting: "Absorbed in the small intestine, mostly not stored (except B12 and folate in the liver); converted to active coenzymes inside cells.",
    cast: [["B1 thiamine → TPP", "Oxidative decarboxylation of α-keto acids (PDH, α-KGDH, BCKDH), transketolase"], ["B2 riboflavin → FMN, FAD", "Flavoproteins: SDH, acyl-CoA DH, glycerol-3-P DH (mito), AAO, MAO, xanthine oxidase"], ["B3 niacin → NAD⁺, NADP⁺", "Dehydrogenases (LDH, MDH, GDH); ADP-ribose for PARP DNA repair; made from Trp"], ["B5 pantothenic acid → CoA", "Acyl carrier; part of ACP in fatty acid synthase"], ["B6 → PLP", "Transamination, decarboxylation, ALA synthase, glycogen phosphorylase, Trp catabolism"], ["Biotin (H)", "CO₂ carrier: acetyl-CoA, propionyl-CoA, pyruvate carboxylase"], ["Folic acid (B9) → THF", "One-carbon units for purines, dTMP, Met, Ser"], ["B12 cobalamin", "5'-deoxyadenosylcobalamin (methylmalonyl-CoA mutase), methylcobalamin (methionine synthase)"], ["Vitamin C", "H donor: collagen hydroxylation, ROS defence, Fe³⁺ → Fe²⁺ for absorption, catecholamines"]],
    twists: ["Alcohol blocks active absorption of B1 and B2 and lowers vitamin C absorption: alcoholics are at risk.", "Niacin can be made from tryptophan, so B2/B6 deficiency (needed for that pathway) causes secondary pellagra.", "Methyl-THF → THF needs B12: without B12 folate is trapped (methyl trap), so B12 deficiency also gives megaloblastic anaemia.", "B12 absorption needs gastric acid, haptocorrin (R-protein) from saliva and intrinsic factor from parietal cells."],
    disease: ["**Beriberi** (B1): dry (neuropathy) and wet (oedema, cardiomyopathy, heart failure); **Wernicke–Korsakoff** in alcoholics.", "**Riboflavin deficiency**: angular stomatitis, glossitis, neuritis.", "**Pellagra** (B3): 3 D's — dermatitis (sun-exposed), diarrhoea, dementia.", "**B6 deficiency**: seborrhoeic dermatitis, microcytic hypochromic anaemia (ALA synthase), convulsions; too much (>10–150 mg/day) → neuritis.", "**Biotin deficiency**: raw egg (avidin) or long parenteral feeding: dermatitis, alopecia.", "**Folate deficiency**: megaloblastic anaemia, neural tube defects.", "**B12 deficiency**: pernicious anaemia (no intrinsic factor), demyelination, methylmalonic aciduria.", "**Scurvy** (C): bleeding gums, subcutaneous haemorrhage, bone and joint pain, poor wound healing; excess → oxalate stones."],
    connect: ["TPP, lipoate, FAD, NAD⁺ and CoA all work in the pyruvate dehydrogenase complex (BE14).", "Methotrexate blocks dihydrofolate reductase (PE7).", "Vitamin C and E together are the best non-enzymatic antioxidant pair (BE16)."],
    angle: ["Seminar requirement: formulas of the free AND cofactor form for each vitamin (see the Draw box). Folate: know MTHFR (5,10-methylene-THF → 5-methyl-THF) and that the 677C>T variant raises homocysteine.", "Memorise the coenzyme form and one enzyme for each vitamin.", "Explain why B12 deficiency causes both anaemia and neurological damage."],
    rapid: [["**Pyruvate DH / α-KGDH**", "TPP (B1)", "Inhibited by products (NADH, acetyl-CoA)", "Beriberi, Wernicke–Korsakoff", "B1 = the CO₂ cutter"], ["**Transketolase**", "TPP (B1)", "PPP non-oxidative phase", "RBC transketolase test for B1", "Moves 2 carbons"], ["**Succinate DH**", "FAD (B2)", "Complex II", "Riboflavin deficiency: cheilosis", "Flavin = yellow taxi"], ["**Lactate DH / Malate DH**", "NAD⁺ (B3)", "–", "Pellagra: dermatitis, diarrhoea, dementia", "Niacin taxi"], ["**PARP**", "NAD⁺ (ADP-ribose)", "DNA repair", "Pellagra dermatitis in sun (no repair)", "Niacin fixes UV damage"], ["**ALT / AST / DOPA decarboxylase**", "PLP (B6)", "–", "Convulsions, microcytic anaemia", "B6 juggles amino groups"], ["**Pyruvate carboxylase**", "Biotin", "Activated by acetyl-CoA", "Raw egg (avidin) deficiency", "Biotin carries CO₂"], ["**Thymidylate synthase**", "N⁵,N¹⁰-methylene-THF (folate)", "Blocked by 5-FU", "Megaloblastic anaemia, neural tube defects", "Folate makes the T in DNA"], ["**Methylmalonyl-CoA mutase**", "Deoxyadenosylcobalamin (B12)", "Odd-chain FA and Val/Ile/Met", "Methylmalonic aciduria", "B12 rearranges"], ["**Methionine synthase**", "Methylcobalamin (B12) + N⁵-methyl-THF", "Recycles homocysteine", "Pernicious anaemia, high homocysteine", "Methyl trap"], ["**Prolyl/lysyl hydroxylase**", "Vitamin C, Fe²⁺", "Collagen maturation", "Scurvy", "C for Collagen"]],
    sections: [
      S("General and B1",
        P("Vitamins: organic molecules needed in small amounts from the diet; water-soluble ones act mainly as enzyme cofactors.", "cofactor|coenzyme; diet", "L10"),
        P("B1 (thiamine) → thiamine pyrophosphate (TPP): oxidative decarboxylation of α-keto acids (pyruvate DH, α-ketoglutarate DH, branched-chain α-keto acid DH) and transketolase in the PPP.", "tpp|thiamine pyrophosphate; pyruvate|decarboxylation; transketolase", "L10"),
        P("B1 deficiency: beriberi (dry: peripheral neuropathy; wet: oedema, cardiomyopathy, heart failure); Wernicke–Korsakoff in alcoholics (alcohol blocks its active absorption).", "beriberi; wernicke|korsakoff", "L10")
      ),
      S("B2, B3, B5",
        P("B2 (riboflavin) → FMN, FAD (flavoproteins), reduced in two 1-electron steps via semiquinone; enzymes: SDH, acyl-CoA DH, mitochondrial glycerol-3-P DH, and oxidases (AAO, MAO, xanthine oxidase).", "fad|fmn|flavin; succinate|acyl coa|oxidase", "L10"),
        P("B2 deficiency: angular stomatitis, glossitis, peripheral neuritis, secondary pellagra.", "stomatitis|glossitis|cheilosis", "L10"),
        P("B3 (niacin: nicotinic acid, nicotinamide; partly made from Trp) → NAD⁺, NADP⁺ for dehydrogenases (LDH, MDH, GDH); NAD⁺ also gives ADP-ribose for PARP DNA repair.", "nad; niacin|nicotin; dehydrogenase|tryptophan|parp", "L10"),
        P("Pellagra: dermatitis (sun-exposed), diarrhoea, dementia; high-dose niacin (1–2 g/day) lowers cholesterol, LDL, VLDL, TAG.", "pellagra; dermatitis|diarrh|dementia", "L10"),
        P("B5 (pantothenic acid) → coenzyme A and the 4'-phosphopantetheine of ACP; deficiency very rare.", "pantothen|b5; coa|coenzyme a|acp", "L10")
      ),
      S("B6 and biotin",
        P("B6 (pyridoxine, pyridoxal, pyridoxamine) → pyridoxal 5'-phosphate (PLP): transamination (ALT, AST), decarboxylation (glutamate, ornithine, DOPA decarboxylase), non-oxidative deamination, ALA synthase, Trp catabolism, glycogen phosphorylase (80% of body B6 in muscle).", "plp|pyridoxal; transamin|decarboxyl|ala synthase|phosphorylase", "L10"),
        P("B6 deficiency: seborrhoeic dermatitis, microcytic hypochromic anaemia, convulsions, depression; toxicity → neuritis.", "anaemia|anemia|convulsion|seborrh", "L10"),
        P("Biotin: CO₂ carrier for carboxylases (acetyl-CoA, propionyl-CoA, pyruvate carboxylase); made by gut bacteria; deficiency with raw egg (avidin) or long parenteral feeding: dermatitis, alopecia.", "biotin; carboxylase|co2; avidin|egg", "L10")
      ),
      S("Folate and B12",
        P("Folic acid (pteridine + PABA + glutamate) is reduced by NADPH-dependent dihydrofolate reductase to THF, which carries one-carbon units (formyl, methyl, methylene, methenyl, formimino) on N5/N10.", "folic|folate|thf|tetrahydrofolate; one carbon|dihydrofolate reductase", "L10"),
        P("One-carbon units come from Ser, Gly, His, Trp and are used for purine synthesis, dTMP from dUMP, Met from homocysteine, Ser/Gly.", "purine; dtmp|thymidylate|methionine", "L10"),
        P("Folate deficiency: impaired DNA synthesis, megaloblastic anaemia, neural tube defects.", "megaloblastic; neural tube", "L10"),
        P("B12 (corrin ring with Co) has two coenzymes: 5'-deoxyadenosylcobalamin (methylmalonyl-CoA mutase) and methylcobalamin (methionine synthase, N⁵-methyl-THF + homocysteine → Met).", "cobalamin|b12; methylmalonyl|mutase; methionine|homocysteine", "L10"),
        P("B12 absorption needs gastric acid/pepsin, haptocorrin (R-protein) from saliva and intrinsic factor from parietal cells (ileum, receptor endocytosis); transported by transcobalamins.", "intrinsic factor; haptocorrin|cobalophilin|r protein|transcobalamin", "L10"),
        P("B12 deficiency: pernicious anaemia (no intrinsic factor) — megaloblastic anaemia, leuko- and thrombocytopenia, demyelination, methylmalonic aciduria.", "pernicious; demyelin|neurolog|methylmalon", "L10")
      ),
      S("Vitamin C",
        P("Ascorbic acid is an H donor: hydroxylation of Pro and Lys in collagen and elastin, antioxidant against ROS, reduces Fe³⁺ to Fe²⁺ for iron absorption, synthesis of (nor)adrenaline, amino acid catabolism; oxidised in two 1-electron steps via the ascorbyl radical.", "ascorbic|vitamin c; collagen|hydroxyl; iron|antioxidant", "L10"),
        P("Deficiency: scurvy — defective collagen, subcutaneous haemorrhage, bone, joint and muscle pain, anaemia, infections; excess → oxalate kidney stones; more needed by smokers (100 mg/day).", "scurvy; haemorrhage|hemorrhage|bleeding|oxalate", "L10")
      )
    ]
  }, CH([
    ["General and B1", [
      "vitamins are organic molecules we need in small amounts from food; water-soluble ones work mainly as coenzymes",
      "vitamin B1 (thiamine) becomes thiamine pyrophosphate (TPP) in brain and liver",
      "TPP drives oxidative decarboxylation of α-keto acids: pyruvate DH, α-ketoglutarate DH, branched-chain α-keto acid DH",
      "TPP is also the coenzyme of transketolase in the pentose phosphate pathway, C2 of the thiazole ring is the active atom",
      "sources: whole grains, yeast, pork, beans, nuts; alcohol blocks its active absorption",
      "deficiency is beriberi: dry form with peripheral neuropathy and muscle weakness, wet form with oedema, cardiomyopathy and heart failure",
      "in alcoholics Wernicke–Korsakoff syndrome: encephalopathy with total disorientation"
    ]],
    ["B2, B3, B5", [
      "vitamin B2 (riboflavin) forms FMN and FAD, the prosthetic groups of flavoproteins",
      "FAD is reduced in two one-electron steps through the semiquinone radical",
      "flavoproteins: succinate DH, acyl-CoA DH, mitochondrial glycerol-3-P DH, and oxidases (amino acid oxidase, MAO, xanthine oxidase)",
      "B2 deficiency: angular stomatitis, glossitis, neuritis and secondary pellagra",
      "niacin (nicotinic acid and nicotinamide, partly made from tryptophan) forms NAD+ and NADP+",
      "NAD+ is the coenzyme of anaerobic dehydrogenases (LDH, MDH, glutamate DH) and gives ADP-ribose for PARP DNA repair",
      "deficiency is pellagra: dermatitis on sun-exposed skin, diarrhoea, dementia",
      "high-dose niacin (1–2 g/day) lowers cholesterol, LDL, VLDL and TAG",
      "pantothenic acid (B5) forms coenzyme A and the phosphopantetheine of ACP in fatty acid synthase"
    ]],
    ["B6 and biotin", [
      "vitamin B6 (pyridoxine, pyridoxal, pyridoxamine) forms pyridoxal 5'-phosphate (PLP)",
      "PLP serves transamination (ALT, AST), decarboxylation (glutamate, ornithine, DOPA decarboxylase) and non-oxidative deamination",
      "also ALA synthase for heme, tryptophan catabolism and glycogen phosphorylase, where 80% of body B6 sits in muscle",
      "B6 deficiency: seborrhoeic dermatitis, microcytic hypochromic anaemia, convulsions, depression; too much causes neuritis",
      "biotin carries CO2 for carboxylases: acetyl-CoA carboxylase, propionyl-CoA carboxylase, pyruvate carboxylase",
      "gut bacteria make biotin; deficiency with raw egg white (avidin) or long parenteral feeding: dermatitis, alopecia, glossitis"
    ]],
    ["Folate and B12", [
      "folic acid is pteridine + p-aminobenzoic acid + glutamate",
      "dihydrofolate reductase with NADPH reduces it twice to tetrahydrofolate (THF), stored in the liver",
      "THF carries one-carbon units (formyl, formimino, methyl, methylene, methenyl) on N5 and N10",
      "the units come from serine, glycine, histidine and tryptophan",
      "they are used for purine synthesis, dTMP from dUMP (thymidylate synthase), methionine from homocysteine",
      "folate deficiency: poor DNA synthesis, megaloblastic anaemia, neural tube defects",
      "vitamin B12 is a corrin ring with cobalt, with two coenzymes",
      "5'-deoxyadenosylcobalamin for methylmalonyl-CoA mutase (odd-chain fatty acids, Val, Ile, Met)",
      "methylcobalamin for methionine synthase, moving the methyl from N5-methyl-THF to homocysteine",
      "absorption: acid and pepsin free it, haptocorrin from saliva binds it, intrinsic factor from parietal cells carries it to the ileum, transcobalamins carry it in blood",
      "deficiency is pernicious anaemia (no intrinsic factor): megaloblastic anaemia, low white cells and platelets, demyelination, methylmalonic aciduria"
    ]],
    ["Vitamin C", [
      "vitamin C (ascorbic acid) donates hydrogen in redox reactions, oxidised via the ascorbyl radical to dehydroascorbate",
      "it hydroxylates proline and lysine in collagen and elastin",
      "it fights ROS, reduces Fe3+ to Fe2+ for iron absorption and helps make adrenaline and noradrenaline",
      "needs: 40–60 mg/day, smokers 100 mg/day; destroyed by heat, light, O2 and metals",
      "deficiency is scurvy: defective collagen, subcutaneous bleeding, bone, joint and muscle pain, anaemia, infections",
      "too much can cause oxalate kidney stones"
    ]]
  ])));

  /* ---------------------------------------------------------------- PE11 */
  essays.push(X({
    id: 412, num: "11", topic: "pe", lecture: "F11", day: 6,
    q: "Fat soluble vitamin - chemical structure, metabolism and biochemical significance. Deficiency conditions and hypervitaminosis.",
    draw: "Four boxes. A: β-carotene → retinal ⇄ retinol → retinoic acid; rod cell: 11-cis-retinal + opsin = rhodopsin → light → all-trans → transducin → cGMP PDE → channels close. D: 7-dehydrocholesterol → UV → D3 → liver 25-hydroxylase → 25-OH-D3 → kidney 1α-hydroxylase (PTH) → calcitriol → VDR. E: tocopherol traps LOO• (recycled by vit C). K: γ-glutamyl carboxylase → Gla in II, VII, IX, X, C, S; warfarin blocks VKOR.",
    hook: "The four fat-soluble vitamins ride in on chylomicrons and each has a superpower. A is the night-vision goggles: light flips 11-cis-retinal to all-trans and fires the rod cell. D is the calcium manager, built in your skin by sunlight and switched on by liver then kidney. E is the bodyguard of membrane fats, catching radicals before they spread. K is the glue-gun of clotting, adding a carboxyl to glutamates so clotting factors can grab calcium. Since they're stored in fat, too much of A or D poisons you.",
    links: "Water-soluble vitamins in PE10; vitamin E and ROS in BE16; vitamin K redox system in BE13.",
    setting: "Absorbed with dietary fat in micelles, carried in chylomicrons; A stored in hepatic stellate cells, E in adipose tissue, D activated in liver and kidney.",
    cast: [["Retinol / retinal / retinoic acid", "Vitamin A forms; β-carotene is provitamin"], ["Rhodopsin", "11-cis-retinal + opsin (Schiff base) in rods"], ["Transducin (Gt)", "G-protein activated by light-activated rhodopsin"], ["RBP / CRBP", "Carry retinol in plasma and cells"], ["Calcitriol 1,25-(OH)₂D₃", "Active vitamin D; binds nuclear VDR"], ["25-Hydroxylase (liver), 1α-hydroxylase (kidney)", "Two activation steps of vitamin D"], ["α-Tocopherol", "Most active vitamin E, chain-breaking antioxidant"], ["γ-Glutamyl carboxylase", "Vitamin K-dependent; makes Gla residues"], ["VKOR", "Vitamin K epoxide reductase; blocked by warfarin"]],
    twists: ["PTH (low Ca²⁺) induces kidney 1α-hydroxylase → calcitriol; low PTH → inactive 24,25-(OH)₂D₃.", "FGF-23 from osteocytes (raised by calcitriol) lowers phosphate reabsorption (NPT2).", "Retinoic acid acts as a hormone through RAR/RXR nuclear receptors controlling gene expression."],
    disease: ["**Vitamin A deficiency**: night blindness, xerophthalmia, keratinised epithelia, poor growth and immunity; excess: liver toxicity, hypercalcaemia, dry itchy skin.", "**Vitamin D deficiency**: rickets (children, poorly mineralised soft bones), osteomalacia (adults).", "**Vitamin E deficiency** (fat malabsorption): fragile RBC (haemolysis), neurological disorders, atherosclerosis risk.", "**Vitamin K deficiency** (malabsorption, long antibiotics, alcoholism): bleeding; haemorrhagic disease of the newborn; excess (synthetic) → haemolysis, neonatal jaundice."],
    connect: ["Vitamin D is made from cholesterol (7-dehydrocholesterol) like steroid hormones (lipid section).", "Vitamin E + C are the best non-enzymatic antioxidant pair against lipid peroxidation (BE16).", "Warfarin's delay vs heparin's immediate effect (BE13 redox systems)."],
    angle: ["Draw the visual cycle step by step down to channel closure.", "Draw vitamin D activation with the two hydroxylases and their regulation."],
    rapid: [["**β-Carotene dioxygenase**", "O₂", "Gut lumen", "–", "Carrot cut into two retinals"], ["**Retinal reductase**", "NADPH", "Retinal → retinol in gut", "–", "Reduce to store"], ["**Rhodopsin / transducin**", "11-cis-retinal, GTP", "Light → all-trans → cGMP PDE ↑", "Night blindness", "Light flips the switch"], ["**25-Hydroxylase**", "Liver, P450", "Makes 25-OH-D3 (main circulating form)", "Liver disease → low D", "Liver adds the first OH"], ["**1α-Hydroxylase**", "Kidney, P450", "↑ PTH, low Ca²⁺/phosphate", "Renal failure → rickets/osteodystrophy", "Kidney adds the active OH"], ["**α-Tocopherol**", "Chroman ring", "Recycled by vitamin C", "Haemolysis, neuropathy", "Membrane bodyguard"], ["**γ-Glutamyl carboxylase**", "Vitamin K hydroquinone", "Makes Gla for Ca²⁺ binding", "Bleeding, newborn haemorrhage", "K = Koagulation"], ["**VKOR**", "Reduces K epoxide", "Inhibited by warfarin (coumarins)", "Warfarin over-dose bleeding", "Warfarin stops K recycling"]],
    sections: [
      S("Vitamin A",
        P("Vitamin A: retinol, retinal and retinoic acid; provitamin β-carotene is cleaved in the gut by β-carotene dioxygenase to retinal, reduced (NADPH) to retinol.", "retinol; retinal; carotene", "L11"),
        P("Retinol esterified with palmitate travels in chylomicrons, is stored in hepatic stellate cells, carried in plasma by retinol-binding protein (RBP) and in cells by CRBP; retinoic acid travels on albumin.", "chylomicron|stellate|liver; rbp|retinol binding", "L11"),
        P("Vision: 11-cis-retinal + opsin (Schiff base) = rhodopsin; light isomerises it to all-trans, activated rhodopsin activates transducin (GDP → GTP), which activates cGMP phosphodiesterase; cGMP falls, cation channels close, the rod hyperpolarises.", "rhodopsin; 11 cis|all trans; transducin|cgmp|phosphodiesterase", "L11"),
        P("Retinoic acid acts as a hormone via nuclear RAR/RXR receptors, controlling growth, differentiation and glycoprotein synthesis.", "retinoic acid; rar|rxr|nuclear|gene", "L11"),
        P("Deficiency: night blindness, xerophthalmia, keratinisation of epithelia, poor growth and immunity; excess: liver toxicity, hypercalcaemia, dry skin.", "night blindness|xerophthalmia; toxic|hypervitaminosis", "L11")
      ),
      S("Vitamin D",
        P("Vitamin D3 (cholecalciferol) forms in skin from 7-dehydrocholesterol by UV; D2 (ergocalciferol) from plant ergosterol.", "7 dehydrocholesterol|cholecalciferol; uv|ultraviolet|skin", "L11"),
        P("Activation: liver 25-hydroxylase → 25-(OH)D3 (main circulating form); kidney 1α-hydroxylase → calcitriol 1,25-(OH)₂D₃ (active); PTH induces it, low PTH gives inactive 24,25-(OH)₂D₃.", "25 hydroxy|25 oh; 1 hydroxylase|1α|kidney; calcitriol", "L11"),
        P("Calcitriol binds the nuclear vitamin D receptor (VDR); raises Ca²⁺ absorption in the gut (calbindin), with PTH mobilises bone Ca²⁺, and reduces renal Ca²⁺ excretion.", "vdr|receptor; calbindin|absorption; bone|resorption", "L11"),
        P("Deficiency: rickets in children, osteomalacia in adults.", "rickets; osteomalacia", "L11"),
        B("FGF-23 from osteocytes (raised by calcitriol) lowers renal phosphate reabsorption via NPT2.", "fgf", "L11")
      ),
      S("Vitamin E",
        P("Vitamin E: tocopherols (chroman ring), α-tocopherol most active; from plant oils; carried in chylomicrons and VLDL, stored in adipose tissue, sits in membranes.", "tocopherol; membrane|adipose", "L11"),
        P("Main function: natural fat-soluble antioxidant, stops peroxidation of membrane PUFA by trapping peroxyl radicals; works with vitamin C, which regenerates it.", "antioxidant; peroxidation|radical; vitamin c|ascorb", "L11"),
        P("Deficiency (fat malabsorption): RBC fragility (haemolysis), neurological disorders, skin ageing, atherosclerosis risk; hypervitaminosis not reported.", "haemoly|hemoly|fragil; neurolog", "L11")
      ),
      S("Vitamin K",
        P("K1 phylloquinone (green vegetables), K2 menaquinone (gut bacteria), K3 menadione (synthetic); naphthoquinone ring.", "phylloquinone|menaquinone|menadione; naphthoquinone", "L11"),
        P("Cofactor of γ-glutamyl carboxylase: post-translational carboxylation of Glu to Gla in factors II, VII, IX, X and proteins C and S, so they chelate Ca²⁺ and bind phospholipids.", "carboxyl; gla|glutamate; ii vii ix x|prothrombin|clotting", "L11"),
        P("Vitamin K epoxide reductase (VKOR) recycles it; warfarin/coumarins block VKOR (effect after days, so heparin is given first).", "vkor|epoxide reductase; warfarin|coumarin", "L11, L13"),
        P("Deficiency (malabsorption, long antibiotics, alcoholism): defective clotting, haemorrhagic disease of the newborn.", "bleeding|coagulation|haemorrhagic|hemorrhagic; newborn", "L11")
      )
    ]
  }, CH([
    ["Vitamin A", [
      "vitamin A is retinol, retinal and retinoic acid; β-carotene from plants is the provitamin",
      "β-carotene dioxygenase in the gut splits β-carotene into retinal, retinal reductase (NADPH) makes retinol",
      "retinol is esterified with palmitate, carried in chylomicrons and stored in hepatic stellate cells",
      "retinol-binding protein carries it in plasma, CRBP inside cells, albumin carries retinoic acid",
      "in rods 11-cis-retinal binds opsin by a Schiff base to form rhodopsin",
      "light flips 11-cis to all-trans-retinal and activates rhodopsin",
      "activated rhodopsin makes transducin swap GDP for GTP, transducin activates cGMP phosphodiesterase",
      "cGMP falls, cGMP-gated Na+ channels close, the rod hyperpolarises and a signal goes to the brain",
      "all-trans-retinal is recycled back to 11-cis by isomerase or via retinol and alcohol dehydrogenase",
      "retinoic acid works as a hormone on nuclear RAR/RXR receptors, controlling growth and differentiation",
      "deficiency: night blindness, xerophthalmia, keratinised epithelium, poor growth and immunity; excess: liver toxicity, hypercalcaemia"
    ]],
    ["Vitamin D", [
      "UV light turns 7-dehydrocholesterol in the skin into cholecalciferol (D3); ergosterol from plants gives D2",
      "the liver's 25-hydroxylase makes 25-hydroxy-D3, the main circulating form",
      "the kidney's 1α-hydroxylase makes calcitriol (1,25-dihydroxy-D3), the active hormone",
      "PTH, released on low calcium, induces 1α-hydroxylase; low PTH leads to inactive 24,25-dihydroxy-D3",
      "calcitriol binds the nuclear vitamin D receptor (VDR)",
      "in the gut it induces calbindin and raises calcium absorption",
      "in bone, with PTH, it mobilises calcium; in the kidney it reduces calcium excretion",
      "FGF-23 from osteocytes lowers phosphate reabsorption",
      "deficiency gives rickets in children and osteomalacia in adults"
    ]],
    ["Vitamin E", [
      "vitamin E is a group of tocopherols with a chroman ring, α-tocopherol is the most potent",
      "it comes from plant oils, travels in chylomicrons and VLDL, sits in membranes and is stored in adipose tissue",
      "it is the main fat-soluble antioxidant, trapping peroxyl radicals and stopping lipid peroxidation of membrane PUFA",
      "vitamin C regenerates the tocopherol radical",
      "deficiency from fat malabsorption: fragile red cells, neurological disorders, faster skin ageing, atherosclerosis risk"
    ]],
    ["Vitamin K", [
      "K1 phylloquinone from green vegetables, K2 menaquinone from gut bacteria, K3 menadione synthetic",
      "vitamin K is the cofactor of γ-glutamyl carboxylase",
      "it carboxylates glutamate to γ-carboxyglutamate (Gla) in factors II, VII, IX, X and proteins C and S",
      "Gla residues chelate Ca2+, letting prothrombin bind membrane phospholipids and be cut to thrombin by factor Xa",
      "vitamin K epoxide reductase (VKOR) recycles the vitamin; warfarin blocks VKOR",
      "deficiency from malabsorption, long antibiotic therapy or alcoholism gives bleeding and haemorrhagic disease of the newborn"
    ]]
  ])));

  /* ---------------------------------------------------------------- BE12 */
  essays.push(X({
    id: 413, num: "12", topic: "be", lecture: "F12", day: 1,
    q: "Fundamentals of bioenergetics. Free energy. Conjugation of endergonic and exergonic reactions. Macroergic bonds and macroergic compounds. Central role of ATP in bioenergetics.",
    draw: "Left: metabolism map — I digestion → II monomers → acetyl-CoA → TCA → NADH/FADH₂ → respiratory chain → ATP; III end products CO₂, H₂O, urea. Right: ΔG = ΔH − TΔS; ΔG < 0 exergonic, > 0 endergonic; ΔG = ΔG°' + RT ln([P]/[S]). Bottom: table of macroergic bonds (pyrophosphate ATP, enol-phosphate PEP, acyl-phosphate 1,3-BPG, guanidine-phosphate creatine phosphate, thioester acetyl-CoA).",
    hook: "Your body and a car engine burn fuel the same way: hydrocarbons plus O₂ give CO₂, water and energy. The difference is that the body burns slowly, step by step, and stores the energy in coins called ATP. Downhill reactions (ΔG negative, exergonic) mint coins; uphill ones (ΔG positive, endergonic) spend them. Coupling is the trick: you pay for an uphill job with an ATP coin. ATP is the perfect coin because it sits in the middle of the energy ladder and doesn't break by itself.",
    links: "Redox and redox potentials in BE13; ATP synthesis in BE14; heat production in BE15.",
    setting: "Catabolism: digestion (gut) → cytosol and mitochondria (acetyl-CoA, TCA, respiratory chain). Anabolism mostly in cytosol and ER. Living organisms are open systems in steady state, not equilibrium.",
    cast: [["Enthalpy (H, ΔH)", "Total heat content; ΔH < 0 exothermic, > 0 endothermic"], ["Entropy (S)", "Disorder; processes go spontaneously towards more disorder (2nd law)"], ["Gibbs free energy (ΔG)", "ΔG = ΔH − TΔS; the part of energy that can do work and decides direction"], ["ΔG°'", "Standard free energy change (1 M, pH 7, 25 °C), set by K'eq"], ["ATP", "ΔG°' hydrolysis −30.5 kJ/mol (to ADP); ~−52 kJ/mol in the cell"], ["Macroergic compounds", "Hydrolysis ΔG°' more negative than −30 kJ/mol"], ["Creatine phosphate", "Reserve high-energy compound in muscle; creatine phosphate shuttle"], ["Acetyl-CoA", "Thioester macroergic bond; key metabolite"], ["NADH, NADPH, FADH₂", "Reducing equivalents, carriers of H"]],
    twists: ["The real ΔG depends on concentrations: ΔG = ΔG°' + RT ln([products]/[substrates]); cells keep ATP high and ADP low, so ATP gives ~−52 kJ/mol, not −30.5.", "Organisms are open systems: reactions rarely reach equilibrium because products are removed (steady state, dynamic equilibrium).", "Coupling happens through a shared metabolite, a shared H-carrier (NADH, NADPH, FADH₂), simultaneous ATP hydrolysis, or conformational change of a protein after ATP hydrolysis."],
    disease: ["Energy failure (no ATP) stops Na⁺/K⁺-ATPase: cells swell and burst → necrosis (myocardial infarction, BE14).", "Muscle depends on creatine phosphate for the first seconds of contraction; creatine kinase leaks from damaged muscle (PE9a)."],
    connect: ["Macroergic compounds 1,3-BPG and PEP make ATP by substrate-level phosphorylation in glycolysis (BE14, carbohydrate section).", "ΔG°' = −nFΔE°' links free energy to redox potentials (BE13).", "The citric acid cycle is the central meeting point of catabolism (carbohydrate section)."],
    angle: ["Write ΔG = ΔH − TΔS and explain each sign.", "List the five macroergic bond types with one compound each, and explain why ATP sits in the middle."],
    rapid: [["**ATP**", "Pyrophosphate (anhydride) bond", "ΔG°' −30.5 (→ADP), −43 (→AMP+PPi); −52 in cell", "Energy failure → necrosis", "The universal coin"], ["**Phosphoenolpyruvate**", "Enol-phosphate", "ΔG°' −61.9 kJ/mol, highest", "–", "The strongest spring"], ["**1,3-Bisphosphoglycerate**", "Acyl-phosphate", "Glycolysis, makes ATP", "–", "Acid anhydride with phosphate"], ["**Creatine phosphate**", "Guanidine-phosphate", "Muscle reserve; creatine kinase", "CK leaks in muscle/heart damage", "Muscle's battery pack"], ["**Acetyl-CoA**", "Thioester", "Key metabolite of catabolism", "–", "Sulfur bond with punch"], ["**ΔG < 0**", "–", "Exergonic, spontaneous", "–", "Downhill"], ["**ΔG > 0**", "–", "Endergonic, needs coupling", "–", "Uphill, pay with ATP"]],
    sections: [
      S("Metabolism",
        P("Living organisms are open systems that exchange matter, energy and information; metabolism has three phases: digestion, intermediary metabolism, excretion of end products (CO₂, H₂O, urea, uric acid, bilirubin, creatinine).", "open system; digestion; intermediary|intermediate; excret|end product", "F17"),
        P("Catabolism: degradation, oxidative, exergonic; releases energy stored in ATP and reducing equivalents (NADH, FADH₂) and partly as heat.", "catabolism; oxidative; exergonic", "F12, F17"),
        P("Anabolism: synthesis, reductive, endergonic; uses ATP and reducing equivalents (NADPH).", "anabolism; reductive; endergonic", "F12, F17"),
        P("Catabolic stages: I polymers → monomers (no ATP); II monomers → acetyl-CoA or TCA intermediates (only carbohydrates give substrate-level ATP); III acetyl-CoA → CO₂ in the citric acid cycle, H → respiratory chain → most ATP (oxidative phosphorylation).", "acetyl coa; citric acid cycle|krebs|tca; respiratory chain|oxidative phosphorylation", "F17"),
        B("Pathways are linear (glycolysis), cyclic (TCA, urea cycle) or spiral (β-oxidation, FA synthesis); key metabolites (pyruvate, acetyl-CoA) join pathways; pathways are compartmentalised.", "linear|cyclic|spiral; key metabolite|compartment", "F17")
      ),
      S("Thermodynamics",
        P("Enthalpy H: total energy; ΔH < 0 exothermic (heat released), ΔH > 0 endothermic.", "enthalpy; exothermic|endothermic", "F12"),
        P("Entropy S: degree of disorder; 2nd law: processes run spontaneously towards more disorder.", "entropy; disorder|chaos|second law", "F12"),
        P("Gibbs free energy: ΔG = ΔH − TΔS; ΔG < 0 exergonic, spontaneous; ΔG > 0 endergonic, needs energy; ΔG = 0 at equilibrium.", "gibbs|free energy; δg|dg|delta g|exergonic", "F12"),
        P("ΔG°' (standard: 1 M, pH 7, 25 °C) is set by K'eq (ΔG°' = −RT ln K'eq); real ΔG = ΔG°' + RT ln([P]/[S]) depends on concentrations (ATP: −30.5 standard, about −52 kJ/mol in the cell).", "standard; equilibrium constant|keq|concentration", "F12"),
        P("Organisms are open systems in steady state (dynamic equilibrium): products are constantly removed, so reactions keep releasing free energy.", "steady state|dynamic equilibrium", "F12")
      ),
      S("Coupling and macroergic compounds",
        P("Endergonic reactions are driven by coupling with exergonic ones: via a common metabolite, via H-carriers (NADH, NADPH, FADH₂), via hydrolysis of a macroergic compound, or via conformational change of the enzyme after ATP hydrolysis.", "coupl; common metabolite|carrier|conformation", "F12"),
        P("Macroergic compounds release more than 30 kJ/mol on hydrolysis (bond marked ~): pyrophosphate (ATP, NTP), enol-phosphate (PEP, −61.9), acyl-phosphate (1,3-BPG), guanidine-phosphate (creatine phosphate), thioester (acetyl-CoA, acyl-CoA).", "macroergic|high energy; 30 kj; pep|phosphoenolpyruvate|creatine phosphate|thioester", "F12"),
        P("ATP is central: its ΔG°' is in the middle, between higher-energy compounds and normoergic ones; it is kinetically stable (high activation energy, 200–400 kJ/mol), so it doesn't hydrolyse spontaneously.", "atp; central|middle|intermediate; kinetically stable|activation energy", "F12"),
        B("ATP → ADP + Pi −30.5 kJ/mol; ATP → AMP + PPi −43 kJ/mol; creatine phosphate shuttle moves energy from mitochondria to myofibrils.", "creatine; shuttle", "F12")
      )
    ]
  }, CH([
    ["Metabolism", [
      "living organisms are open systems: they take matter, energy and information and give them back changed",
      "phase I digestion breaks food into building blocks",
      "phase II intermediary metabolism: synthesis and breakdown and their regulation",
      "phase III excretion of end products: CO2, H2O, urea, uric acid, bile pigments, creatinine",
      "catabolism is degradation: oxidative and exergonic, it stores energy in ATP and reducing equivalents and releases some as heat",
      "anabolism is synthesis: reductive and endergonic, it spends ATP and NADPH",
      "stage I: polymers to monomers, no ATP",
      "stage II: monomers to acetyl-CoA or TCA intermediates, only carbohydrate breakdown gives substrate-level ATP",
      "stage III: acetyl-CoA is burned to CO2 in the citric acid cycle, its hydrogens go to the respiratory chain, which makes most ATP",
      "pathways are linear (glycolysis), cyclic (TCA, urea cycle) or spiral (β-oxidation), joined by key metabolites like pyruvate and acetyl-CoA"
    ]],
    ["Thermodynamics", [
      "enthalpy (H) is the total energy; ΔH below 0 is exothermic, above 0 endothermic",
      "the sign of ΔH alone can't predict direction because of entropy",
      "entropy (S) is the disorder of the system; the second law says processes go spontaneously towards more disorder",
      "Gibbs free energy: ΔG = ΔH − TΔS, the part of energy that can do work",
      "ΔG below 0 is exergonic and spontaneous; ΔG above 0 is endergonic and needs energy; ΔG = 0 at equilibrium",
      "standard ΔG°' (1 M, pH 7, 25 °C) depends only on the equilibrium constant K'eq",
      "the real ΔG = ΔG°' + RT ln([products]/[substrates]) depends on concentrations",
      "ATP hydrolysis is −30.5 kJ/mol standard but about −52 kJ/mol in the cell, because ATP is kept high and ADP low",
      "organisms are open systems in steady state: products are removed, so reactions never stop at equilibrium"
    ]],
    ["Coupling and macroergic compounds", [
      "endergonic reactions are driven by coupling with exergonic ones",
      "through a common metabolite: the product of the uphill reaction is pulled into a downhill one",
      "through H-carriers (NADH, NADPH, FADH2)",
      "through hydrolysis of a macroergic compound, or a conformational change of the protein after ATP hydrolysis",
      "macroergic compounds release more than 30 kJ/mol on hydrolysis, the bond is marked with ~",
      "pyrophosphate bonds (ATP and other NTPs), enol-phosphate (phosphoenolpyruvate, −61.9 kJ/mol, the highest)",
      "acyl-phosphate (1,3-bisphosphoglycerate), guanidine-phosphate (creatine phosphate, the muscle reserve), thioester (acetyl-CoA, acyl-CoA)",
      "ATP is central because its energy is in the middle: it takes phosphate from higher-energy compounds and gives it to lower ones",
      "ATP is kinetically stable: a high activation energy stops it from hydrolysing by itself"
    ]]
  ])));

  /* ---------------------------------------------------------------- BE13 */
  essays.push(X({
    id: 414, num: "13", topic: "be", lecture: "F13", day: 1,
    q: "Nature and importance of biological oxidation. Redox potential and redox systems of biological interest. Enzymes involved in redox processes.",
    draw: "A staircase from low E°' (top) to high E°' (bottom): substrate → NAD⁺/NADH (−0.32 V) → FMN/FAD → ubiquinone → cytochromes b, c₁, c, a, a₃ → O₂/H₂O (+0.82 V). Next to it: ΔG°' = −nFΔE°'. Below: list of redox systems (nicotinamide, flavin, cytochromes, thiols, quinones, Fe–S, ascorbate, vitamin K). O₂ reduction ladder: O₂ → O₂•⁻ → H₂O₂ → •OH → H₂O.",
    hook: "Electrons always fall from people who hold them loosely (low redox potential) to people who grab them hard (high redox potential), and every fall releases energy. If they fell straight from food to oxygen it would be an explosion (the Hindenburg). The cell builds a staircase instead: NAD⁺, flavins, ubiquinone, cytochromes, then oxygen, so the energy comes out in small, usable steps.",
    links: "Free energy in BE12; respiratory chain in BE14; oxidases and oxygenases in BE15; ROS in BE16.",
    setting: "Cytosol, mitochondria (respiratory chain), ER (microsomal chains: cytochrome b5, P450), peroxisomes.",
    cast: [["NAD⁺/NADH, NADP⁺/NADPH", "Low E°' (−0.32, −0.40 V): collect H from substrates; 2e⁻ + H⁺ (hydride); never react with O₂ directly (except NOX)"], ["FAD/FADH₂, FMN/FMNH₂", "Take 2H, can pass 1 e⁻ at a time via semiquinone; can reduce O₂ → H₂O₂"], ["Cytochromes", "Hemoproteins carrying 1 e⁻ (Fe³⁺/Fe²⁺): b, c₁, c, a, a₃; microsomal b5 and P450"], ["Thiols (GSH, thioredoxin, lipoate)", "Pass 2 H; strong reducers; GSH for GPx, thioredoxin for ribonucleotide reductase, lipoate in PDH"], ["Quinones (ubiquinone, vitamin E)", "Lipophilic, in membranes; 2e⁻ + 2H⁺ via semiquinone"], ["Fe–S centres", "Non-heme iron, 1 e⁻ only, in complexes I–III"], ["Ascorbate", "2e⁻ + 2H⁺ via ascorbyl radical"], ["Vitamin K", "4e⁻ + 4H⁺ in γ-carboxylation; recycled by VKOR"]],
    twists: ["Electrons flow from the system with lower E to the one with higher E; ΔG°' = −nFΔE°': the bigger the gap, the more energy.", "Cells can reverse a redox step by changing the ratio of oxidised/reduced forms (e.g. GAPDH with NAD⁺).", "Energy from oxidation can become ATP only in multistep chains of redox couples, not in one-step reactions."],
    disease: ["**Warfarin** blocks vitamin K epoxide reductase → no γ-carboxylation of II, VII, IX, X, C, S → anticoagulation after a few days (so heparin is started first).", "One-electron reduction of O₂ gives ROS (superoxide, H₂O₂, hydroxyl radical) that damage cells (BE16)."],
    connect: ["The respiratory chain arranges redox systems by increasing E°' (BE14).", "Monooxygenases and oxidases are the 'free oxidation' enzymes (BE15).", "Glutathione, vitamin C and E are antioxidants (BE16)."],
    angle: ["Define oxidation/reduction, redox couple and redox potential; measure E against the hydrogen electrode.", "List the types of biological oxidation: dehydrogenation (dehydrogenases/oxidases), oxygenation (mono-/dioxygenases), electron transfer chains, peroxidase reactions, reductions."],
    rapid: [["**NAD⁺/NADH**", "Nicotinamide (B3)", "E°' −0.32 V; catabolic carrier", "Pellagra", "Hydride taxi from substrates"], ["**NADP⁺/NADPH**", "Nicotinamide (B3)", "E°' −0.40 V; anabolic reducer", "G6PD deficiency → low NADPH", "Builder's reducing power"], ["**FAD/FMN**", "Riboflavin (B2)", "2H, 1 e⁻ steps via semiquinone; reduce O₂ → H₂O₂", "Riboflavin deficiency", "Yellow flavin can split pairs"], ["**Ubiquinone (CoQ)**", "Isoprenoid tail, quinone", "Mobile in the inner membrane, 1 or 2 e⁻", "–", "Free-roaming ferry"], ["**Cytochromes**", "Heme Fe³⁺/Fe²⁺", "1 e⁻ only; b, c₁, c, a, a₃; b5, P450", "CN⁻, CO block a₃", "One-electron bucket brigade"], ["**Fe–S centres**", "Non-heme Fe + acid-labile S", "1 e⁻, no H⁺", "Superoxide damages them (aconitase)", "Rusty relay"], ["**Glutathione**", "–SH (Cys)", "Cofactor of glutathione peroxidase", "Haemolysis if low", "Thiol bodyguard"], ["**Lipoic acid**", "Disulfide/dithiol", "E2 of PDH and α-KGDH", "Arsenic binds it", "Swinging arm"], ["**Vitamin K epoxide reductase**", "Vitamin K", "Blocked by warfarin", "Bleeding", "No recycling, no clotting"]],
    sections: [
      S("Redox processes",
        P("Oxidation is loss of electrons, reduction is gain; they always occur together; the reducer is oxidised and the oxidiser is reduced.", "oxidation; reduction; electron", "F13"),
        P("In biology oxidation is often removal of H atoms (2e⁻ + 2H⁺) or insertion of O atoms into the substrate.", "hydrogen|dehydrogenation; oxygen|insert", "F13"),
        P("Stepwise one-electron reduction of O₂ gives superoxide, hydrogen peroxide, hydroxyl radical and finally water.", "superoxide; peroxide|h2o2; hydroxyl", "F13")
      ),
      S("Types of biological oxidation",
        P("Dehydrogenation (main type, 2H removed): by oxidases when O₂ is the acceptor (cofactors FAD, FMN, Cu, heme) and by dehydrogenases when NAD⁺, NADP⁺, FAD, FMN accept (energetically most useful).", "dehydrogenase; oxidase", "F13"),
        P("Oxygenase reactions: dioxygenases insert 2 O atoms, monooxygenases (hydroxylases) insert 1.", "dioxygenase|monooxygenase|hydroxylase|oxygenase", "F13"),
        P("Electron transfer along chains of redox couples (respiratory chain) to O₂; peroxidase reactions removing H₂O₂; reductions (reductases, e.g. dihydrofolate reductase) in synthesis.", "chain|respiratory; peroxidase; reductase", "F13")
      ),
      S("Redox potential",
        P("A redox couple (redox system) is the oxidised and reduced form of a substance; one couple can pass electrons to another.", "redox couple|redox system|redox pair", "F13"),
        P("Redox potential E measures a system's tendency to accept electrons; measured in a galvanic cell against the standard hydrogen electrode (0 V); E°' is the standard potential.", "redox potential; hydrogen electrode|galvanic|standard", "F13"),
        P("Electrons flow from the reduced form of the system with lower E to the oxidised form of the system with higher E; ΔG°' = −nFΔE°', the larger ΔE the more free energy.", "lower|higher; nf|faraday|δe|delta e", "F13"),
        P("Cells arrange redox systems in chains of increasing potential so energy is released in steps and can be captured as ATP.", "chain|step|increasing", "F13")
      ),
      S("Biological redox systems",
        P("Nicotinamide: NAD⁺/NADH (−0.32 V), NADP⁺/NADPH (−0.40 V): next to substrates, collect H, not oxidised directly by O₂ (except NOX).", "nad; nadp; nicotinamide", "F13"),
        P("Flavins: FAD/FADH₂, FMN/FMNH₂: take 2H, can pass single electrons via semiquinone, can reduce O₂ to H₂O₂.", "fad|fmn|flavin; semiquinone", "F13"),
        P("Cytochromes (hemoproteins, 1 e⁻ by Fe³⁺/Fe²⁺): respiratory chain b, c₁, c, a, a₃; microsomal b5 and P450.", "cytochrome; heme|haem|fe", "F13"),
        P("Thiols (glutathione, thioredoxin, lipoic acid), quinones (ubiquinone, tocopherol), non-heme Fe–S centres (1 e⁻), ascorbate, vitamin K.", "thiol|glutathione|lipoic|thioredoxin; quinone|ubiquinone; iron sulfur|fe s", "F13"),
        P("Vitamin K redox system: 4e⁻ + 4H⁺ in γ-carboxylation; warfarin blocks vitamin K epoxide reductase (effect after days, heparin works at once).", "vitamin k; warfarin|coumarin", "F13")
      )
    ]
  }, CH([
    ["Redox processes", [
      "oxidation is giving away electrons, reduction is taking them, always together",
      "before the reaction the reducer holds the electrons, after it is oxidised; the oxidiser ends up reduced",
      "in biology, removing hydrogen atoms (2 e- + 2 H+) is oxidation, and so is inserting oxygen atoms",
      "oxygen accepts electrons one by one: superoxide, hydrogen peroxide, hydroxyl radical, then water",
      "burning hydrogen in one step releases all the energy at once, like the Hindenburg"
    ]],
    ["Types of biological oxidation", [
      "dehydrogenation is the main type: 2 H removed from the substrate",
      "oxidases use O2 as acceptor, with FAD, FMN, Cu or heme cofactors",
      "dehydrogenases use NAD+, NADP+, FAD or FMN as acceptor, the most energy-useful reactions",
      "oxygenases insert oxygen: dioxygenases 2 O atoms, monooxygenases (hydroxylases) 1 O atom",
      "electron transfer along a chain of redox couples to O2 in the respiratory chain",
      "peroxidase reactions remove H2O2, reductases reduce substrates in synthesis (dihydrofolate reductase)"
    ]],
    ["Redox potential", [
      "every substance in a redox reaction exists in oxidised and reduced form: a redox couple (redox system)",
      "the redox potential E measures how strongly a system attracts electrons",
      "it is measured in a galvanic cell against the standard hydrogen electrode, set at 0 V",
      "E°' is the standard redox potential and characterises each system",
      "electrons flow from the reduced form of the lower-potential system to the oxidised form of the higher one",
      "ΔG°' = −nFΔE°': the bigger the difference in potential, the more free energy released",
      "cells build chains of redox systems with rising potential so energy comes out in steps and can make ATP",
      "cells can reverse a redox step by changing the ratio of oxidised and reduced forms"
    ]],
    ["Biological redox systems", [
      "nicotinamide systems NAD+/NADH (−0.32 V) and NADP+/NADPH (−0.40 V) collect H from substrates, never react with O2 directly except via NOX",
      "flavin systems FAD and FMN take 2 H but can pass single electrons via the semiquinone radical and can reduce O2 to H2O2",
      "cytochromes are hemoproteins carrying one electron (Fe3+/Fe2+): b, c1, c, a, a3 in the respiratory chain, b5 and P450 in the ER",
      "thiol systems pass 2 H: glutathione (cofactor of glutathione peroxidase), thioredoxin (ribonucleotide reductase), lipoic acid (PDH)",
      "quinones (ubiquinone, tocopherol) have lipophilic tails, sit in membranes and pass electrons via semiquinone",
      "non-heme Fe–S centres pass one electron without a proton",
      "ascorbate passes 2 e- + 2 H+ via the ascorbyl radical",
      "vitamin K passes 4 e- + 4 H+ in γ-carboxylation; warfarin blocks its recycling enzyme, so clotting factors II, VII, IX, X fall over days"
    ]]
  ])));

  /* ---------------------------------------------------------------- BE14 */
  essays.push(X({
    id: 415, num: "14", topic: "be", lecture: "F14", day: 2,
    q: "Oxidative phosphorylation - oxidative phosphorylation at substrate level and in respiratory chain. Structure and localization of respiratory chain, respiratory control. Mechanism of oxidative phosphorylation in the respiratory chain.",
    draw: "Inner mitochondrial membrane: Complex I (NADH → FMN, Fe–S, pumps 4H⁺) → CoQ ← Complex II (succinate → FAD, no pump) → Complex III (Q-cycle, cyt b, c₁, pumps 4H⁺) → cyt c → Complex IV (Cu_A, a, a₃, Cu_B; O₂ → 2H₂O, pumps 2H⁺) → H⁺ gradient (ΔpH + ΔΨ) → ATP synthase F₀ (a, b, c rotor) / F₁ (α₃β₃γδε). Inhibitor arrows: rotenone/amytal (I), malonate (II), antimycin A (III), CN⁻/CO/H₂S/azide (IV), oligomycin (F₀), DNP (uncoupler), atractyloside (ANT). Separate box: PDH complex E1 TPP, E2 lipoate + CoA, E3 FAD + NAD⁺.",
    hook: "The respiratory chain is a hydroelectric dam. Electrons from NADH and FADH₂ run downhill through four turbines, and three of them (I, III, IV) use the fall to pump protons up into the intermembrane reservoir. The protons can only flow back through one door, ATP synthase, a real rotary motor: as they rush through, the rotor spins and squeezes ATP out of ADP + Pi. Blow a hole in the dam wall (uncouplers) and water rushes back without making power, just heat. Block a turbine (cyanide) and the whole plant stops in minutes.",
    links: "Redox systems in BE13; thermodynamics in BE12; free oxidation and thermogenesis in BE15; ROS from the chain in BE16; vitamins B1, B2, B3, B5 in PE10.",
    setting: "Substrate-level phosphorylation: cytosol (glycolysis) and mitochondrial matrix (PDH, α-KGDH, succinyl-CoA synthetase). Respiratory chain and ATP synthase: inner mitochondrial membrane; impermeable to H⁺, so a gradient builds.",
    cast: [["Glyceraldehyde-3-P DH", "GAP + NAD⁺ + Pi → 1,3-BPG (acyl-phosphate); phosphoglycerate kinase then makes ATP"], ["Enolase", "2-PG → PEP (−61.9 kJ/mol enol-phosphate), Mg²⁺; pyruvate kinase makes ATP"], ["PDH complex", "E1 (TPP), E2 (lipoate, CoA), E3 (FAD, NAD⁺); pyruvate → acetyl-CoA + CO₂ + NADH"], ["α-KGDH, BCKDH", "Same mechanism for α-ketoglutarate → succinyl-CoA, branched-chain keto acids"], ["Complex I", "NADH–CoQ oxidoreductase: FMN, Fe–S; 43 subunits, 850 kDa; pumps 4H⁺ per 2e⁻"], ["Complex II", "Succinate DH: FAD, Fe–S, cyt b560, cardiolipin; no pumping"], ["Complex III", "CoQ–cyt c reductase: cyt b, c₁, Fe–S; Q-cycle, 4H⁺ per 2e⁻"], ["Complex IV", "Cytochrome c oxidase: Cu_A, cyt a, a₃, Cu_B; 4e⁻ + O₂ → 2H₂O without releasing ROS; pumps 2H⁺ per 2e⁻"], ["CoQ and cyt c", "Mobile carriers (membrane lipid and intermembrane space)"], ["ATP synthase (complex V)", "F₀ (a, b, c; proton channel) + F₁ (α, β, γ, δ, ε); rotor c, γ, ε; binding-change mechanism (Boyer)"]],
    twists: ["**Respiratory control**: the rate of oxidative phosphorylation is set by ADP and Pi availability (the [ADP]/[ATP] mass-action ratio); at rest high ΔμH⁺ slows the chain.", "In ATP synthase the hard step is releasing ATP from the enzyme, not forming it (binding-change, rotational catalysis).", "Three historical theories: chemical (Slater), conformational (Boyer), chemiosmotic (Mitchell, accepted)."],
    disease: ["**Cyanide, CO, H₂S, azide** block complex IV: the fastest poisons, life stops within minutes.", "**Myocardial infarction**: no O₂ → no ATP → Na⁺/K⁺-ATPase stops → cells swell and burst → LDH-H, CK-MB in blood.", "**Maple syrup urine disease**: deficient branched-chain α-keto acid DH.", "**Uncouplers** (2,4-DNP, dinitrocresol, pentachlorophenol): high O₂ use, low ATP, heat → hyperthermia.", "**MPP⁺** (from MPTP via MAO-B) blocks complex I → ROS → Parkinson-like syndrome; cardiolipin defects (Barth syndrome)."],
    connect: ["NADH from glycolysis enters via the glycerol-phosphate shuttle (FAD, ~2 ATP) or malate–aspartate shuttle (NAD⁺, ~3 ATP) (carbohydrate section).", "Complexes I and III leak superoxide, removed by Mn-SOD (BE16).", "Uncoupling by thermogenin and FFA makes heat in brown fat (BE15)."],
    angle: ["Draw the chain with each complex's prosthetic groups and where each inhibitor acts.", "List Mitchell's evidence: intact membrane needed, membrane impermeable to H⁺, uncouplers stop ATP but not respiration, acid alone makes ATP, measurable gradient."],
    rapid: [["**GAPDH**", "NAD⁺, Pi", "Makes acyl-phosphate 1,3-BPG", "Arsenate uncouples it", "Oxidise and phosphorylate in one go"], ["**Enolase**", "Mg²⁺", "Makes PEP, highest-energy phosphate", "Fluoride inhibits it", "Water out, energy up"], ["**PDH complex**", "TPP, lipoate, CoA, FAD, NAD⁺", "Inhibited by acetyl-CoA, NADH, phosphorylation (PDH kinase)", "Beriberi, lactic acidosis, arsenic poisoning", "Tender Loving Care For Nancy"], ["**α-KGDH**", "TPP, lipoate, CoA, FAD, NAD⁺", "Inhibited by succinyl-CoA, NADH", "B1 deficiency", "PDH's twin in the TCA cycle"], ["**BCKDH**", "TPP, lipoate, CoA, FAD, NAD⁺", "Branched-chain keto acids", "Maple syrup urine disease", "Sweet-smelling urine"], ["**Complex I**", "FMN, Fe–S", "Pumps 4H⁺; blocked by rotenone, amytal, MPP⁺", "Parkinson model", "The big door for NADH"], ["**Complex II (SDH)**", "FAD, Fe–S, cyt b560", "No pump; blocked by malonate", "–", "Succinate's side entrance"], ["**Complex III**", "cyt b, c₁, Fe–S", "Q-cycle, pumps 4H⁺; blocked by antimycin A", "ROS leak", "Q-cycle roundabout"], ["**Complex IV**", "Cu_A, cyt a, a₃, Cu_B", "Pumps 2H⁺; blocked by CN⁻, CO, H₂S, azide", "Cyanide poisoning", "Oxygen's final kiss"], ["**ATP synthase**", "F₀ + F₁", "Blocked by oligomycin; driven by H⁺ flow", "–", "Rotary turbine"], ["**ANT (adenine nucleotide translocase)**", "–", "Blocked by atractyloside", "–", "ATP out, ADP in"]],
    sections: [
      S("Substrate-level phosphorylation",
        P("Oxidative phosphorylation stores the free energy of oxidation in the pyrophosphate bond of ATP; at substrate level or in the respiratory chain.", "oxidative phosphorylation; substrate level|respiratory chain", "F14"),
        P("Glyceraldehyde-3-P dehydrogenase (NAD⁺, Pi) makes the acyl-phosphate 1,3-bisphosphoglycerate; phosphoglycerate kinase gives ATP; important when O₂ is lacking.", "glyceraldehyde 3 phosphate dehydrogenase|gapdh; bisphosphoglycerate|1 3 bpg", "F14"),
        P("Enolase (Mg²⁺) dehydrates 2-phosphoglycerate to phosphoenolpyruvate (enol-phosphate, −61.9 kJ/mol); pyruvate kinase gives ATP.", "enolase; phosphoenolpyruvate|pep", "F14"),
        P("Oxidative decarboxylation of α-keto acids in mitochondria makes thioesters: pyruvate DH → acetyl-CoA, α-ketoglutarate DH → succinyl-CoA (GTP by succinyl-CoA synthetase), branched-chain α-keto acid DH.", "oxidative decarboxylation; succinyl coa|acetyl coa", "F14"),
        P("PDH complex: E1 pyruvate decarboxylase (TPP), E2 dihydrolipoyl transacetylase (lipoic acid, CoA), E3 dihydrolipoyl dehydrogenase (FAD, NAD⁺); in humans 60 E1, 60 E2, 12 E3.", "tpp; lipoic|lipoate; fad; nad; coa", "F14"),
        B("BCKDH deficiency → maple syrup urine disease.", "maple syrup", "F14")
      ),
      S("Respiratory chain",
        P("Redox systems are arranged by increasing potential: NADH → FMN → ubiquinone → cyt b → cyt c₁ → cyt c → cyt aa₃ → O₂; CoQ and cyt c are mobile.", "nadh; ubiquinone|coq; cytochrome c; o2|oxygen", "F14"),
        P("Complex I (NADH–CoQ oxidoreductase): FMN and Fe–S centres, 43 subunits; pumps 4H⁺ per 2e⁻.", "complex i|nadh dehydrogenase|nadh coq; fmn|iron sulfur|fe s", "F14"),
        P("Complex II (succinate–CoQ oxidoreductase = succinate DH): FAD, Fe–S, cyt b560, cardiolipin; does not pump protons.", "complex ii|succinate dehydrogenase; fad; not pump|no pump|does not", "F14"),
        P("Complex III (CoQ–cytochrome c oxidoreductase): cyt b, c₁, Fe–S; Q-cycle moves 4H⁺ while 2e⁻ go to cyt c.", "complex iii; q cycle|cyt b|c1", "F14"),
        P("Complex IV (cytochrome c oxidase): Cu_A, cyt a, a₃, Cu_B; reduces O₂ with 4e⁻ + 4H⁺ to 2H₂O without releasing ROS; pumps 2H⁺ per 2e⁻.", "complex iv|cytochrome c oxidase|cytochrome oxidase; copper|cu; water|h2o", "F14")
      ),
      S("Chemiosmotic theory and ATP synthase",
        P("Mitchell's chemiosmotic theory (accepted; chemical theory of Slater and conformational of Boyer historical): electron transport pumps H⁺ out, creating an electrochemical gradient (ΔpH + membrane potential ΔΨ ≈ 0.168 V) that drives ATP synthase.", "chemiosmotic|mitchell; gradient|proton|electrochemical", "F14"),
        P("Evidence: needs an intact inner membrane impermeable to H⁺; uncouplers stop ATP synthesis but not respiration; adding acid makes ATP; a gradient is measurable; complexes sit asymmetrically.", "intact|impermeable; uncoupl|acid", "F14"),
        P("ATP synthase (complex V): F₀ in the membrane (a, b, c; proton channel) and F₁ in the matrix (α, β, γ, δ, ε); rotor c, γ, ε; rotational (binding-change) catalysis — the gradient mainly drives release of ATP.", "atp synthase; f0|fo; f1; rotor|rotat|binding change", "F14"),
        P("P/O ratio: ATP per ½O₂ (2e⁻): NADH ≈ 3, succinate ≈ 2, ascorbate ≈ 1.", "p o|p/o|phosphorylation coefficient; 3; 2", "F14")
      ),
      S("Control, inhibitors, shuttles",
        P("Respiratory control: respiration rate is set by ADP and Pi (the [ADP]/[ATP] ratio); at rest the high proton gradient slows the chain; OxPhos and the TCA cycle are coordinated.", "respiratory control; adp", "F14"),
        P("Electron transport inhibitors: rotenone, amytal (I), malonate (II), antimycin A, dimercaprol (III), cyanide, CO, H₂S, azide (IV).", "rotenone|amytal; antimycin; cyanide|cn|carbon monoxide|co", "F14"),
        P("Uncouplers (2,4-dinitrophenol, dinitrocresol, pentachlorophenol) collapse the gradient: respiration ↑, ATP ↓, heat; oligomycin blocks ATP synthase; atractyloside blocks the ADP/ATP translocase, N-ethylmaleimide the phosphate carrier.", "uncoupl|dinitrophenol|dnp; oligomycin; atractyloside", "F14"),
        P("Cytosolic NADH enters by the glycerol-3-phosphate shuttle (FAD, fewer ATP) or the malate–aspartate shuttle (malate DH, aspartate aminotransferase).", "shuttle; glycerol|malate aspartate", "F14"),
        B("Efficiency up to ~39% (glycolysis + OxPhos, β-oxidation); the rest is heat. Anoxia: no ATP → Na⁺/K⁺-ATPase stops → swelling → necrosis.", "39|efficien|necrosis", "F14")
      )
    ]
  }, CH([
    ["Substrate-level phosphorylation", [
      "oxidative phosphorylation stores energy from oxidation in the pyrophosphate bond of ATP, either at substrate level or in the respiratory chain",
      "glyceraldehyde-3-phosphate DH oxidises GAP with NAD+ and adds Pi, making the acyl-phosphate 1,3-bisphosphoglycerate",
      "phosphoglycerate kinase then makes ATP; this matters when oxygen is short",
      "enolase (Mg2+) removes water from 2-phosphoglycerate, making phosphoenolpyruvate, the highest-energy phosphate (−61.9 kJ/mol)",
      "pyruvate kinase then makes ATP",
      "oxidative decarboxylation of α-keto acids in mitochondria makes thioester bonds: pyruvate to acetyl-CoA, α-ketoglutarate to succinyl-CoA",
      "these triple complexes pass the substrate from enzyme to enzyme without losses",
      "PDH complex: E1 with TPP decarboxylates, E2 with lipoic acid and CoA makes acetyl-CoA, E3 with FAD regenerates lipoate and passes H to NAD+",
      "succinyl-CoA synthetase uses the thioester to make GTP; branched-chain α-keto acid DH deficiency is maple syrup urine disease"
    ]],
    ["Respiratory chain", [
      "redox systems of the chain sit in order of rising potential: NADH, FMN, ubiquinone, cyt b, cyt c1, cyt c, cyt aa3, O2",
      "ubiquinone moves freely in the lipid of the inner membrane, cytochrome c in the intermembrane space",
      "complex I (NADH–CoQ oxidoreductase) has FMN and Fe–S centres, 43 subunits, and pumps 4 H+ for 2 electrons",
      "complex II (succinate dehydrogenase) has FAD, Fe–S, cyt b560 and cardiolipin, and pumps no protons",
      "complex III (CoQ–cytochrome c reductase) has cyt b, c1 and Fe–S; the Q-cycle moves 4 H+ while 2 electrons reach cyt c",
      "complex IV (cytochrome c oxidase) has CuA, cyt a, a3 and CuB",
      "it reduces O2 with 4 electrons and 4 H+ to 2 H2O without releasing ROS, and pumps 2 H+"
    ]],
    ["Chemiosmotic theory and ATP synthase", [
      "three theories: chemical (Slater), conformational (Boyer) and chemiosmotic (Mitchell), the accepted one",
      "electron flow drives the complexes to pump H+ into the intermembrane space",
      "this builds an electrochemical gradient: a pH difference plus a membrane potential of about 0.168 V",
      "evidence: an intact inner membrane impermeable to H+ is needed; uncouplers stop ATP but not respiration; acid alone makes ATP",
      "ATP synthase (complex V) is a rotary motor: F0 in the membrane (a, b, c subunits) is the proton channel, F1 in the matrix (α, β, γ, δ, ε) makes ATP",
      "protons flowing through F0 turn the rotor (c, γ, ε); by binding change, the energy mainly releases ATP from the enzyme",
      "P/O ratio: NADH about 3 ATP, succinate about 2, ascorbate about 1 per half O2"
    ]],
    ["Control, inhibitors, shuttles", [
      "respiratory control: the chain runs as fast as ADP and Pi are available, the [ADP]/[ATP] ratio",
      "at rest the high proton gradient slows respiration; the TCA cycle and OxPhos are regulated together",
      "electron transport inhibitors: rotenone and amytal block complex I, malonate complex II, antimycin A complex III, cyanide, CO, H2S and azide complex IV",
      "uncouplers like 2,4-dinitrophenol let protons back in: respiration rises, ATP falls, energy becomes heat",
      "oligomycin blocks ATP synthase, atractyloside blocks the ADP/ATP translocase",
      "cytosolic NADH enters through the glycerol-phosphate shuttle (via FAD) or the malate–aspartate shuttle",
      "efficiency is up to about 39%, the rest is heat",
      "without O2 ATP falls, the Na+/K+ pump stops, cells swell and burst, and heart LDH and CK appear in blood"
    ]]
  ])));

  /* ---------------------------------------------------------------- BE15 */
  essays.push(X({
    id: 416, num: "15", topic: "be", lecture: "F15", day: 2,
    q: "Free oxidation. Reactions of free oxidation: microsomal electron transfer – short electron-transport chains (Cytochrome P450 (CYP isoenzymes). Heat production: regulation. Role of brown adipose tissue (BAT).",
    draw: "Three boxes. Thermogenesis: cold → TRH → TSH → T3/T4 + noradrenaline → lipolysis → FFA uncouple; brown fat UCP1 (thermogenin) lets H⁺ back → heat; β₃-receptors, deiodinase D2. Oxidases: substrate + O₂ → product + H₂O₂ (FAD): L/D-AAO, MAO-A/B (FAD, Cu), xanthine oxidase (FAD, Mo, Fe–S), aldehyde oxidase, DAO. Oxygenases: dioxygenase (homogentisate, TDO/IDO) vs monooxygenase RH + O₂ + NADPH → ROH + H₂O (BH4 hydroxylases, P450: NADPH–P450 reductase, CYP1A1, 2E1, 3A4; induction via AhR).",
    hook: "Not every oxidation is for making ATP. Free oxidation is the cell's side business: burning fuel just for heat, or using oxygen as a tool. In the cold, thyroid hormone and noradrenaline make brown fat open a leak (thermogenin) in the mitochondrial dam, so protons flow back and make heat instead of ATP. Oxidases hand electrons straight to O₂ and leave H₂O₂ behind. Oxygenases stick oxygen atoms into molecules: P450 hydroxylates drugs and toxins so the kidney can flush them out, but sometimes makes cancer-causing epoxides by accident.",
    links: "Respiratory chain in BE14; ROS and antioxidants in BE16; vitamins B2 (FAD) and C in PE10.",
    setting: "About 20% of O₂ use is not coupled to ATP. Oxidases in peroxisomes, mitochondrial outer membrane (MAO), cytosol; monooxygenases (P450) in the smooth ER and inner mitochondrial membrane; brown adipose tissue in newborns and adults (back, neck).",
    cast: [["Thermogenin (UCP1)", "Proton channel in brown fat mitochondria; UCP2–5 elsewhere"], ["T3/T4, noradrenaline", "Cold-induced thermogenic hormones; D2 deiodinase raises T3 in brown fat"], ["L-/D-amino acid oxidase", "FAD oxidases; D-AAO (D-serine) linked to schizophrenia"], ["MAO-A / MAO-B", "FAD + Cu; deaminate amines → aldehyde + NH₃ + H₂O₂; MAO-B and Parkinson's"], ["Xanthine oxidase", "2 FAD, 2 Mo, Fe–S; hypoxanthine → xanthine → uric acid + O₂•⁻/H₂O₂; interconverts with xanthine dehydrogenase"], ["Aldehyde oxidase", "Same cofactors; disposes of aldehydes and drugs (liver)"], ["Diamine oxidase", "FAD, Cu; histamine, putrescine, cadaverine"], ["Homogentisate dioxygenase", "Tyrosine breakdown; missing in alkaptonuria"], ["TDO / IDO", "Tryptophan dioxygenases (kynurenine pathway)"], ["BH4 hydroxylases", "Phe, Tyr, Trp hydroxylases and NO synthases"], ["Cytochrome P450 (CYP)", "Heme monooxygenases; NADPH–P450 reductase; 150+ isoforms (CYP1A1, 2E1, 2D6, 3A4)"]],
    twists: ["Cold: shivering burns ATP fast (can't last); partial uncoupling of respiration is the regulated way.", "FFA released by lipolysis are both fuel and uncouplers (increase membrane H⁺ conductance, inhibit adenylate translocase).", "P450 is inducible: phenobarbital, ethanol and smoke components bind AhR (released from Hsp90) → nucleus → more P450 → drug interactions (warfarin + phenobarbital)."],
    disease: ["**Parkinson's**: MPTP → MPP⁺ by MAO-B → blocks complex I → ROS; MAO-B inhibitors selegiline, rasagiline.", "**Alkaptonuria**: homogentisate dioxygenase defect → dark pigment (ochronosis), arthritis, heart valve disease.", "**Gout**: xanthine oxidase makes uric acid (allopurinol blocks it).", "**PKU-like hyperphenylalaninaemia** from defective BH4 synthesis; low BH4 in Parkinson's and Alzheimer's.", "**Cancer**: P450 epoxidation of PAH (CYP1A1, CYP3A4) in tobacco smoke makes reactive epoxides that bind DNA; CYP2E1 activates nitrosamines and makes ROS while metabolising ethanol.", "**IDO** overexpression lets tumours escape immunity; kynurenine metabolites (quinolinic acid) are neurotoxic."],
    connect: ["Oxidases and P450 are endogenous sources of ROS (BE16).", "Brown fat, leptin and obesity (lipid section).", "Tyrosine and tryptophan catabolism (N-compounds section)."],
    angle: ["Know phase I (P450) vs phase II (glutathione-S-transferases GSTM1, GSTT1, GSTP1) biotransformation; GST null genotypes and smoking-related disease are a department research theme.", "Define free oxidation and give its three purposes: metabolic oxidation, thermogenesis, ROS production by immune cells.", "Xenobiotic metabolism by P450 and its link to smoking-related cancer is a classic oral-exam topic."],
    rapid: [["**Thermogenin (UCP1)**", "–", "Activated by FFA; NA via β₃-receptors", "Absent brown fat in obesity", "The dam's leak = heat"], ["**L-/D-Amino acid oxidase**", "FAD", "Makes H₂O₂", "D-AAO ↑ in schizophrenia", "Flavin oxidase"], ["**MAO-B**", "FAD, Cu", "Inhibited by selegiline, rasagiline", "Parkinson's (MPTP → MPP⁺)", "Dopamine shredder"], ["**Xanthine oxidase**", "FAD, Mo, Fe–S", "Interconverts with xanthine DH (–SH oxidation, proteolysis)", "Gout (allopurinol)", "Molybdenum uric-acid maker"], ["**Diamine oxidase**", "FAD, Cu", "Histamine, putrescine, cadaverine", "–", "Histamine eraser"], ["**Homogentisate dioxygenase**", "Non-heme Fe", "Tyr catabolism", "Alkaptonuria", "Black urine"], ["**IDO / TDO**", "Heme", "Trp → kynurenine", "Tumour immune escape, neurotoxicity", "Tryptophan cutter"], ["**Phenylalanine hydroxylase**", "BH4, Fe", "Monooxygenase", "PKU; BH4 defects", "Biopterin's job"], ["**NADPH–P450 reductase**", "FAD, FMN, NADPH", "Feeds e⁻ to P450", "–", "P450's battery"], ["**CYP2E1**", "Heme", "Induced by ethanol", "Activates nitrosamines; ROS", "Alcohol's P450"], ["**CYP1A1 / 3A4**", "Heme", "Induced via AhR", "PAH from smoke → epoxides → cancer", "Smoke turns toxic"]],
    sections: [
      S("Free oxidation and thermogenesis",
        P("Free oxidation: oxidation not coupled to ATP synthesis; energy is released as heat; about 20% of tissue O₂ consumption.", "free oxidation; not coupled|uncoupled|heat", "F15"),
        P("Roles: metabolic oxidations by oxidases, oxygenases and hydroxylases (amino acids, fatty acids, steroids, purines, xenobiotics); thermogenesis; ROS production by immune cells.", "oxidase|oxygenase; thermogenesis; xenobiotic|ros", "F15"),
        P("Cold: shivering (rapid ATP use, not sustainable) and hormonally regulated partial uncoupling of respiration.", "shiver|cold; uncoupl", "F15"),
        P("Cold → TRH → TSH → T4/T3 and sympathetic noradrenaline → lipolysis → FFA, which are fuel and uncouplers (raise membrane H⁺ conductance, inhibit adenylate translocase).", "thyroid|t3|t4; noradrenaline|norepinephrine; ffa|fatty acid", "F15"),
        P("Brown adipose tissue: many mitochondria and cytochromes, low ATP synthase, thermogenin (UCP1) proton channel; activated by noradrenaline via β₃-receptors and T3 (deiodinase D2); in newborns; reduced in obesity.", "brown adipose|brown fat; thermogenin|ucp1|uncoupling protein", "F15")
      ),
      S("Oxidases",
        P("Oxidases transfer substrate electrons directly to O₂, producing H₂O₂ (mostly flavin-dependent); NAD⁺-linked dehydrogenations are not free oxidation.", "oxidase; h2o2|hydrogen peroxide; fad|flavin", "F15"),
        P("L- and D-amino acid oxidases (FAD): deamination to α-keto acids; D-AAO acts on brain D-serine, twice as active in schizophrenia.", "amino acid oxidase|aao; d serine|schizophrenia", "F15"),
        P("MAO (FAD, Cu²⁺) deaminates biogenic amines (adrenaline, noradrenaline, dopamine, serotonin), releasing H₂O₂ and NH₃; MAO-B converts MPTP to MPP⁺, which blocks complex I → ROS → Parkinson's; inhibitors selegiline, rasagiline.", "mao|monoamine oxidase; parkinson|mptp|selegiline", "F15"),
        P("Xanthine oxidase (2 FAD, 2 Mo, Fe–S): hypoxanthine → xanthine → uric acid with O₂•⁻ and H₂O₂; the same protein works as xanthine dehydrogenase (NAD⁺) and is converted by –SH oxidation or proteolysis.", "xanthine oxidase; molybdenum|mo; uric acid|xanthine dehydrogenase", "F15"),
        P("Aldehyde oxidase (FAD, Mo, Fe–S) oxidises aldehydes and drugs; diamine oxidase (FAD, Cu) degrades histamine, polyamines, putrescine, cadaverine.", "aldehyde oxidase; diamine oxidase|histamine", "F15")
      ),
      S("Oxygenases",
        P("Dioxygenases insert both O atoms (aromatic ring cleavage, non-heme Fe): homogentisate dioxygenase (missing in alkaptonuria), tryptophan dioxygenase TDO (liver) and indolamine dioxygenase IDO.", "dioxygenase; homogentisate|alkaptonuria; tdo|ido|tryptophan", "F15"),
        P("IDO is overexpressed in cancers (immune tolerance) and neurodegeneration; kynurenine metabolites like quinolinic acid are neurotoxic; kynurenic acid is linked to schizophrenia.", "ido; tumour|tumor|cancer|quinolinic", "F15"),
        P("Monooxygenases (hydroxylases, mixed-function oxygenases) insert one O atom and reduce the other to water using NADPH/NADH via heme, non-heme Fe or Cu; BH4 is the cofactor of Phe, Tyr, Trp hydroxylases and NO synthases.", "monooxygenase|hydroxylase|mixed function; bh4|tetrahydrobiopterin|biopterin", "F15")
      ),
      S("Cytochrome P450",
        P("Cytochrome P450: heme monooxygenases in the smooth ER and inner mitochondrial membrane; use NADPH (not NADH) via NADPH–P450 reductase; phosphatidylcholine is part of the system.", "p450|cyp; nadph; reductase", "F15"),
        P("Roles: synthesis of cholesterol, steroid hormones, eicosanoids; metabolism of fatty acids, retinoids; hydroxylation of lipophilic xenobiotics, drugs and alcohol so they become water-soluble and are excreted by the kidney.", "steroid|cholesterol; xenobiotic|drug|detox; water soluble|hydrophilic|excret", "F15"),
        P("Aromatic substrates can become reactive epoxides that bind DNA → carcinogenesis; CYP1A1 and CYP3A4 oxidise polycyclic aromatic hydrocarbons from smoke, CYP2E1 oxidises ethanol, nitrosamines, benzene.", "epoxide; carcinogen|cancer|dna; cyp1a1|cyp2e1|cyp3a4", "F15"),
        P("Over 150 isoforms in families/subfamilies (CYP1A1, 2E1, 2D6, 3A4), many polymorphic; inducible by phenobarbital, ethanol, smoke via the AhR (aryl hydrocarbon receptor), causing drug interactions (warfarin + phenobarbital).", "induc; ahr|aryl hydrocarbon|phenobarbital; polymorph|interaction", "F15"),
        B("CYP2E1 metabolising ethanol leaks superoxide and H₂O₂ ('uncoupled reaction').", "uncoupled reaction|superoxide", "F15, F16")
      )
    ]
  }, CH([
    ["Free oxidation and thermogenesis", [
      "free oxidation is oxidation not coupled to ATP synthesis, its energy is released as heat",
      "about 20% of the oxygen used by tissues goes this way",
      "it serves metabolic oxidations by oxidases, oxygenases and hydroxylases (amino acids, fatty acids, steroids, purines, xenobiotics)",
      "it makes heat (thermogenesis) and produces ROS in immune cells",
      "in the cold, O2 use rises 2–4 times: shivering burns ATP fast but can't last",
      "the lasting way is partial uncoupling of respiration from phosphorylation, controlled by hormones",
      "cold makes the hypothalamus release TRH, TSH follows, the thyroid releases T4 and T3",
      "the sympathetic system releases noradrenaline, which narrows skin vessels and with T3 activates lipolysis",
      "free fatty acids are both fuel and uncouplers: they let protons leak and inhibit adenylate translocase",
      "brown adipose tissue has many mitochondria, little ATP synthase and thermogenin (UCP1), a proton channel that turns the gradient into heat",
      "noradrenaline acts on β3-receptors and the D2 deiodinase raises T3 in brown fat; brown fat is big in newborns and lacking in obesity"
    ]],
    ["Oxidases", [
      "oxidases pass electrons from the substrate straight to O2, making H2O2, most use FAD",
      "L- and D-amino acid oxidases (FAD) deaminate amino acids to keto acids; D-AAO breaks down brain D-serine and is twice as active in schizophrenia",
      "monoamine oxidase (FAD, Cu) deaminates adrenaline, noradrenaline, dopamine and serotonin, releasing H2O2 and NH3",
      "MAO-B turns MPTP into MPP+, which blocks complex I, makes it leak ROS and kills dopamine neurons: a Parkinson's model; selegiline and rasagiline block MAO-B",
      "xanthine oxidase (2 FAD, 2 Mo, Fe–S) turns hypoxanthine into xanthine and uric acid, making superoxide and H2O2",
      "the same protein works as xanthine dehydrogenase with NAD+, and is turned into the oxidase by –SH oxidation or proteolysis",
      "aldehyde oxidase (same cofactors) disposes of aldehydes and drugs; diamine oxidase (FAD, Cu) breaks down histamine, putrescine and cadaverine"
    ]],
    ["Oxygenases", [
      "oxygenases insert oxygen atoms into substrates",
      "dioxygenases insert both atoms, often cutting aromatic rings with non-heme iron",
      "homogentisate dioxygenase in tyrosine breakdown is missing in alkaptonuria: dark pigment, arthritis, heart valve damage",
      "tryptophan dioxygenase (liver) and indolamine dioxygenase (IDO) start the kynurenine pathway",
      "IDO is overexpressed in tumours, where it suppresses immunity, and kynurenine products like quinolinic acid are neurotoxic",
      "monooxygenases (hydroxylases) insert one O atom and reduce the other to water using NADPH or NADH",
      "tetrahydrobiopterin (BH4) is the cofactor of phenylalanine, tyrosine and tryptophan hydroxylases and NO synthases; defects give PKU-like disease"
    ]],
    ["Cytochrome P450", [
      "cytochrome P450 is a heme monooxygenase in the smooth ER and inner mitochondrial membrane",
      "it takes electrons from NADPH, not NADH, through NADPH–P450 reductase",
      "it makes cholesterol, steroid hormones and eicosanoids and metabolises fatty acids and retinoids",
      "it hydroxylates lipophilic drugs, toxins and alcohol so they become water-soluble and leave in urine",
      "but epoxidation of aromatic compounds makes reactive epoxides that bind DNA and cause cancer",
      "CYP1A1 and CYP3A4 oxidise polycyclic aromatic hydrocarbons from cigarette smoke, CYP2E1 oxidises ethanol, nitrosamines and benzene",
      "there are over 150 isoforms (CYP1A1, CYP2E1, CYP2D6, CYP3A4), many polymorphic",
      "most are inducible: phenobarbital, ethanol and smoke bind AhR, which leaves Hsp90, enters the nucleus and switches on P450 genes",
      "induction causes drug interactions, such as phenobarbital speeding up warfarin breakdown"
    ]]
  ])));

  /* ---------------------------------------------------------------- BE16 */
  essays.push(X({
    id: 417, num: "16", topic: "be", lecture: "F16", day: 3,
    q: "Oxygen metabolism, oxygen toxicity and protective systems of the body - enzyme systems and low-molecular antioxidants.",
    draw: "Centre: O₂ → (1e⁻) O₂•⁻ → (SOD) H₂O₂ → (Fe²⁺, Fenton) •OH. Sources around it: mitochondria (complex I, III), NADPH oxidase (respiratory burst → myeloperoxidase → HOCl), xanthine oxidase, P450 (CYP2E1), radiation, smoke, metals. Defence ring: SOD1 (Cu/Zn, cytosol), SOD2 (Mn, mitochondria), SOD3 (extracellular), catalase (peroxisomes), GPx (Se, GSH) ← glutathione reductase (NADPH ← G6PD/PPP), vit E + C, carotenoids, flavonoids, metal-binding proteins. Damage: lipid peroxidation (MDA), protein carbonyls/dityrosine, DNA 8-OH-dG. Side box: NOS (FAD, FMN, heme, BH4, NADPH) Arg → NO + citrulline → guanylate cyclase → cGMP → relaxation; PDE5 inhibitor sildenafil.",
    hook: "Oxygen is a dangerous friend. Feed it electrons one at a time and it becomes a gang of vandals: superoxide, hydrogen peroxide and the worst, the hydroxyl radical, which smashes anything it touches. Most of the gang is created by accident (leaky mitochondria, P450, xanthine oxidase), some on purpose (white cells' respiratory burst to kill bacteria). The cell's police: SOD turns superoxide into H₂O₂, catalase and glutathione peroxidase turn H₂O₂ into water, and vitamins E and C mop up radicals in membranes and fluids. When the vandals outnumber the police, that's oxidative stress, at the root of atherosclerosis, cancer, COPD, asthma and neurodegeneration.",
    links: "Redox basics in BE13; ROS sources in BE14–BE15; vitamins C and E in PE10–PE11; PPP and G6PD (carbohydrate section).",
    setting: "Mitochondrial matrix and intermembrane space (respiratory chain leaks), peroxisomes (oxidases, ~35% of liver H₂O₂), ER (P450), plasma membrane (NADPH oxidase), phagosomes of neutrophils and macrophages, red blood cells (Hb autoxidation), extracellular space.",
    cast: [["Superoxide O₂•⁻", "Product of 1-e⁻ reduction; dismutates; inactivates Fe–S enzymes (aconitase)"], ["Hydrogen peroxide H₂O₂", "Neutral, diffuses through membranes; Fenton substrate"], ["Hydroxyl radical •OH", "Most reactive; no enzyme defence; starts lipid peroxidation"], ["NO, ONOO⁻, HOCl", "Reactive nitrogen species and hypochlorous acid"], ["NADPH oxidase (NOX)", "gp91phox (FAD, cyt b558) + p22phox; activated by p47phox (phosphorylated by PKC), p67phox, Rac"], ["Myeloperoxidase", "Heme enzyme of neutrophil granules; makes HOCl"], ["SOD1 / SOD2 / SOD3", "Cu/Zn cytosol (dimer) / Mn mitochondrial matrix (tetramer) / Cu/Zn extracellular"], ["Catalase", "Tetramer with heme; peroxisomes and blood; 2H₂O₂ → 2H₂O + O₂"], ["Glutathione peroxidase", "Se; H₂O₂ + 2GSH → 2H₂O + GSSG"], ["Glutathione reductase + G6PD", "Auxiliary enzymes: regenerate GSH with NADPH from the PPP"], ["Vitamins E and C, carotenoids, flavonoids, urate, ubiquinone", "Non-enzymatic antioxidants"], ["NO synthase", "eNOS, nNOS (Ca²⁺-dependent), iNOS (inducible); FAD, FMN, heme, BH4, NADPH"]],
    twists: ["**Fenton**: Fe²⁺ + H₂O₂ → Fe³⁺ + •OH + OH⁻; **Haber–Weiss**: superoxide recycles Fe³⁺ to Fe²⁺, keeping it going.", "Metal-binding proteins (transferrin, ferritin, ceruloplasmin, albumin) prevent Fenton reactions; compartmentalisation (peroxisomes) keeps oxidases away.", "Mn-SOD is the single most important defence: mice without it die of oxidative stress within days.", "NO activates guanylate cyclase (heme) → cGMP → PKG → smooth muscle relaxation; PDE5 destroys cGMP (sildenafil blocks PDE5)."],
    disease: ["**Chronic granulomatous disease**: NADPH oxidase mutations (one gene on X) → recurrent infections; myeloperoxidase deficiency → Candida infections.", "**G6PD deficiency** (favism): low NADPH → low GSH → haemolytic crises after fava beans, antimalarials, sulfonamides, infections; the commonest enzyme defect.", "**Oxidative stress** in atherosclerosis and ischaemic heart disease, cancers, **bronchial asthma**, aspirin intolerance, allergies, hepatitis, pneumonia, rheumatoid arthritis, ARDS, Parkinson's, Alzheimer's, cataract, glaucoma; ischaemia–reperfusion injury.", "**Down syndrome**: extra copy of SOD1 → high Cu/Zn-SOD/GPx ratio.", "Low catalase expression predisposes to cancer; Mn-SOD changes in liver, breast, GI cancers.", "**Endothelial dysfunction**: ADMA (from damaged DDAH, homocysteine) blocks eNOS → less NO → vasoconstriction, VCAM-1 ↑, atherosclerosis; haemolysis (malaria) destroys NO."],
    connect: ["PPP is the only NADPH source in red cells (carbohydrate section).", "Respiratory chain complexes I and III leak superoxide (BE14); P450 and oxidases (BE15).", "α₁-antitrypsin is oxidised by smoke-derived ROS, adding to COPD (PE3).", "Oxidised LDL is taken up by macrophages → foam cells (lipid section)."],
    angle: ["Oxidative stress markers and enzymes: malondialdehyde (MDA, lipid peroxidation), SOD (Cu/Zn cytosolic, Mn mitochondrial), catalase, GPx, total antioxidant capacity (FRAP). Link to COPD/smoking and cancer, which the department studies.", "Know each antioxidant enzyme with its metal, location and reaction.", "Explain lipid peroxidation step by step (initiation, propagation, termination) and name the markers MDA and 8-OH-dG.", "Oxidative stress, antioxidant enzymes and their polymorphisms in COPD, asthma and cancer are central themes of the department's research; tie your answers to clinical examples like these."],
    rapid: [["**SOD1**", "Cu, Zn", "Cytosol, homodimer", "Down syndrome (↑), familial ALS", "Copper-zinc cleaner in the cytosol"], ["**SOD2**", "Mn", "Mitochondrial matrix, induced by LPS, IL, radiation, hypoxia", "Knockout lethal; cancers", "Mitochondria's Manganese guard"], ["**SOD3**", "Cu, Zn", "Extracellular, bound to heparan sulfate", "–", "Outside guard"], ["**Catalase**", "Heme (ferriprotoporphyrin)", "Peroxisomes, blood", "Low → cancer predisposition", "Peroxide splitter"], ["**Glutathione peroxidase**", "Selenium, GSH", "Needs glutathione reductase", "Se deficiency", "Selenium + GSH"], ["**Glutathione reductase**", "FAD, NADPH", "Auxiliary enzyme", "B2 deficiency lowers it", "Recharger of GSH"], ["**G6PD**", "NADP⁺", "First, rate-limiting enzyme of PPP", "Favism, drug-induced haemolysis", "No NADPH, red cells pop"], ["**NADPH oxidase (NOX)**", "FAD, cyt b558", "Activated by PKC (p47phox), Rac; LPS, cytokines", "Chronic granulomatous disease", "Respiratory burst gun"], ["**Myeloperoxidase**", "Heme, Fe", "H₂O₂ + Cl⁻ → HOCl", "Deficiency → Candida", "Bleach maker"], ["**NO synthase**", "FAD, FMN, heme, BH4, NADPH", "eNOS/nNOS Ca²⁺-dependent; iNOS induced by IFN-γ, LPS", "Endothelial dysfunction (ADMA)", "Arginine to NO"], ["**Guanylate cyclase**", "Heme", "Activated by NO → cGMP", "Nitroglycerin works here", "NO's receiver"], ["**PDE5**", "–", "Breaks cGMP; inhibited by sildenafil", "Erectile dysfunction treatment", "Viagra keeps cGMP"], ["**DDAH**", "Active-site –SH", "Degrades ADMA; inactivated by oxidative stress, homocysteine", "Endothelial dysfunction", "ADMA garbage man"]],
    sections: [
      S("ROS and free radicals",
        P("Free radicals have one or more unpaired electrons; O₂ is a biradical and, like NO, relatively stable; oxygen is essential yet toxic because it easily accepts single electrons.", "radical; unpaired; biradical|oxygen", "F16"),
        P("ROS: superoxide (O₂•⁻), hydrogen peroxide (H₂O₂), hydroxyl radical (•OH), singlet oxygen, plus NO, peroxynitrite (ONOO⁻), HOCl, lipid hydroperoxides (RNS for nitrogen forms).", "superoxide; hydrogen peroxide|h2o2; hydroxyl", "F16"),
        P("Fenton reaction: Fe²⁺ + H₂O₂ → Fe³⁺ + •OH + OH⁻; Haber–Weiss: superoxide reduces Fe³⁺ back to Fe²⁺; •OH is the most reactive and has no enzyme defence.", "fenton; haber weiss|iron|fe", "F16")
      ),
      S("Sources",
        P("Exogenous: ionising and UV radiation, ischaemia–reperfusion, high O₂, ozone, transition metals (Cu, Pb, Cd, Hg), toxins, pesticides, drugs, alcohol, cigarette smoke, dusts.", "radiation|uv; smoke|cigarette|pollut|metal|reperfusion", "F16"),
        P("Endogenous by-products: respiratory chain (complex I into matrix, complex III both sides), oxidases (xanthine oxidase, AAO, aldehyde oxidase), P450 (CYP2E1), Hb autoxidation in RBC, peroxisomes (~35% of liver H₂O₂).", "mitochondri|respiratory chain|complex; xanthine oxidase|p450|cyp2e1|peroxisom", "F16"),
        P("Functional production: respiratory burst of phagocytes by NADPH oxidase (O₂•⁻), then SOD (H₂O₂), myeloperoxidase (HOCl), iNOS (NO → peroxynitrite).", "respiratory burst|nadph oxidase|nox; myeloperoxidase|hocl", "F16"),
        P("NOX: membrane complex gp91phox (FAD, cyt b558) + p22phox, activated when p47phox (phosphorylated by PKC), p67phox and Rac join; triggered by LPS, cytokines, oxidised lipoproteins, smoke, metals; also in non-phagocytic cells (redox signalling).", "gp91|p47|phox|rac|pkc", "F16"),
        B("Chronic granulomatous disease (NOX deficiency, one gene X-linked); myeloperoxidase deficiency → Candida infections.", "granulomatous", "F16")
      ),
      S("Damage and oxidative stress",
        P("Oxidative stress: imbalance between ROS production and removal → damage, apoptosis.", "oxidative stress; imbalance", "F16"),
        P("Lipid peroxidation: initiation (RH + •OH → R• + H₂O), propagation (R• + O₂ → ROO•; ROO• + RH → ROOH + R•), termination (radical recombination or antioxidants); marker malondialdehyde (MDA).", "lipid peroxidation|peroxidation; malondialdehyde|mda; initiation|propagation|chain", "F16"),
        P("Proteins: oxidation of Pro, His, Arg, Cys, Met, Tyr, Lys → fragmentation, cross-links (S–S, dityrosine), carbonylation, faster degradation; superoxide inactivates Fe–S enzymes (aconitase).", "protein; carbonyl|dityrosine|cysteine|fragment", "F16"),
        P("DNA: base and sugar modification, single/double strand breaks, abasic sites, DNA–protein cross-links → point mutations; marker 8-hydroxy-deoxyguanosine (8-OH-dG).", "dna; 8 oh|8 hydroxy|strand|mutation", "F16"),
        P("Diseases: atherosclerosis, ischaemic heart disease, cancers, bronchial asthma, allergies, hepatitis, pneumonia, rheumatoid arthritis, ARDS, Parkinson's, Alzheimer's, cataract, glaucoma.", "atheroscler|cancer|asthma|parkinson|alzheimer", "F16")
      ),
      S("Antioxidant defence",
        P("Prevention: compartmentalisation (peroxisomes) and metal-binding proteins (transferrin, ferritin, ceruloplasmin, albumin) stopping Fenton reactions.", "compartment; transferrin|ferritin|ceruloplasmin|metal binding", "F16"),
        P("SOD: 2O₂•⁻ + 2H⁺ → O₂ + H₂O₂; SOD1 Cu/Zn (cytosol, dimer), SOD2 Mn (mitochondrial matrix, tetramer, most important, inducible), SOD3 Cu/Zn (extracellular).", "superoxide dismutase|sod; mn|cu zn|copper", "F16"),
        P("Catalase (heme tetramer, peroxisomes, blood): 2H₂O₂ → 2H₂O + O₂; glutathione peroxidase (Se): H₂O₂ + 2GSH → 2H₂O + GSSG.", "catalase; glutathione peroxidase|gpx; selenium|se", "F16"),
        P("Auxiliary enzymes: glutathione reductase (NADPH) and G6PD (PPP supplies NADPH, the only source in RBC); GSH synthesis enzymes; thioredoxin, peroxiredoxin, glutaredoxin; glutathione-S-transferase.", "glutathione reductase; g6pd|glucose 6 phosphate dehydrogenase|nadph|pentose", "F16"),
        P("Non-enzymatic: vitamin E (membranes, traps LOO•, regenerated by vitamin C), vitamin C (water-soluble; can be pro-oxidant by reducing metals), carotenoids, flavonoids (resveratrol), urate, ubiquinone, GSH.", "vitamin e|tocopherol; vitamin c|ascorb; carotenoid|flavonoid", "F16"),
        P("G6PD deficiency (favism): low NADPH → low GSH → haemolysis triggered by fava beans, antimalarials, sulfonamides, infections.", "favism|g6pd deficiency|haemoly|hemoly", "F16")
      ),
      S("Nitric oxide",
        P("NO synthase (FAD, FMN, heme, BH4, NADPH): arginine → NO + citrulline; eNOS and nNOS constitutive, Ca²⁺-dependent; iNOS induced by IFN-γ and LPS, Ca²⁺-independent, makes toxic amounts.", "nitric oxide synthase|nos; arginine; citrulline|bh4", "F16"),
        P("NO (EDRF) activates heme guanylate cyclase → cGMP → PKG → smooth muscle relaxation (vasodilation), inhibits platelet aggregation; neurotransmitter; PDE5 inhibitor sildenafil prolongs cGMP; nitroglycerin releases NO.", "guanylate cyclase|cgmp; vasodilat|relax; sildenafil|pde5|nitroglycerin", "F16"),
        P("ADMA (asymmetric dimethylarginine) inhibits eNOS; DDAH degrades it but is inactivated by oxidative stress and homocysteine → endothelial dysfunction, VCAM-1 ↑, atherosclerosis; haemolysis lowers NO (Hb, arginase, ADMA).", "adma; ddah|homocysteine|endothelial dysfunction", "F16")
      )
    ]
  }, CH([
    ["ROS and free radicals", [
      "free radicals have one or more unpaired electrons and react fast",
      "O2 is a biradical and, like NO, relatively stable, but it easily takes single electrons",
      "one-electron steps give superoxide, hydrogen peroxide and the hydroxyl radical, the reactive oxygen species",
      "singlet oxygen, NO, peroxynitrite, hypochlorous acid and lipid hydroperoxides also count; nitrogen forms are RNS",
      "Fenton reaction: Fe2+ + H2O2 gives Fe3+, hydroxyl radical and OH-",
      "Haber–Weiss: superoxide turns Fe3+ back into Fe2+, so the cycle continues",
      "the hydroxyl radical is the most reactive and no enzyme can catch it"
    ]],
    ["Sources", [
      "exogenous: ionising and UV radiation, ischaemia–reperfusion, high O2, ozone, metals (Cu, Pb, Cd, Hg), toxins, drugs, alcohol, cigarette smoke, dusts",
      "endogenous by-products: complex I leaks superoxide into the matrix, complex III on both sides",
      "oxidases (xanthine oxidase, amino acid oxidase, aldehyde oxidase), cytochrome P450 (CYP2E1 with alcohol), Hb autoxidation in red cells",
      "peroxisomal oxidases make about 35% of liver H2O2",
      "functional production: the respiratory burst of neutrophils and macrophages",
      "NADPH oxidase makes superoxide, SOD makes H2O2, myeloperoxidase makes HOCl, iNOS adds NO and peroxynitrite",
      "NADPH oxidase is gp91phox (FAD, cyt b558) + p22phox, switched on when phosphorylated p47phox, p67phox and Rac join",
      "LPS, cytokines, oxidised lipoproteins, smoke and metals activate it, also in non-immune cells for redox signalling",
      "NADPH oxidase deficiency is chronic granulomatous disease; myeloperoxidase deficiency gives Candida infections"
    ]],
    ["Damage and oxidative stress", [
      "oxidative stress is an imbalance where ROS production exceeds removal",
      "lipid peroxidation: initiation, a hydroxyl radical takes H from a fatty acid, making a lipid radical",
      "propagation: the lipid radical adds O2 to form a peroxyl radical, which takes H from the next fatty acid, a chain reaction",
      "termination: radicals combine or antioxidants stop the chain; malondialdehyde (MDA) is the marker",
      "proteins: Pro, His, Arg, Cys, Met, Tyr and Lys are oxidised, giving fragments, S–S and dityrosine cross-links and carbonyls",
      "superoxide destroys Fe–S enzymes such as aconitase, freeing iron for more Fenton",
      "DNA: modified bases and sugars, strand breaks, abasic sites and cross-links lead to point mutations; marker 8-OH-dG",
      "oxidative stress underlies atherosclerosis, cancers, asthma, allergies, infections, rheumatoid arthritis, Parkinson's, Alzheimer's, cataract"
    ]],
    ["Antioxidant defence", [
      "prevention: compartmentalisation into peroxisomes and metal-binding proteins (transferrin, ferritin, ceruloplasmin, albumin) that stop Fenton",
      "superoxide dismutase turns 2 superoxide into O2 and H2O2",
      "SOD1 (Cu/Zn) in cytosol, SOD2 (Mn) in the mitochondrial matrix, the most vital, SOD3 (Cu/Zn) outside cells",
      "catalase, a heme tetramer in peroxisomes and blood, splits H2O2 into water and O2",
      "glutathione peroxidase (selenium) reduces H2O2 with 2 GSH, making GSSG",
      "glutathione reductase uses NADPH to regenerate GSH; G6PD in the PPP supplies NADPH, the only source in red cells",
      "thioredoxin, peroxiredoxin, glutaredoxin and glutathione-S-transferase help",
      "non-enzymatic: vitamin E traps peroxyl radicals in membranes and vitamin C regenerates it",
      "carotenoids, flavonoids like resveratrol, urate, ubiquinone and glutathione also scavenge",
      "G6PD deficiency (favism): low NADPH, low GSH, haemolysis after fava beans, antimalarials, sulfonamides or infection"
    ]],
    ["Nitric oxide", [
      "NO synthase (FAD, FMN, heme, BH4, NADPH) turns arginine into NO and citrulline",
      "eNOS and nNOS are constitutive and need Ca2+, iNOS is induced by IFN-γ and LPS and makes toxic amounts",
      "NO activates heme guanylate cyclase, cGMP activates protein kinase G and smooth muscle relaxes",
      "NO dilates vessels, stops platelet aggregation and is a neurotransmitter",
      "PDE5 breaks down cGMP; sildenafil blocks PDE5; nitroglycerin releases NO",
      "ADMA inhibits eNOS; DDAH clears ADMA but is inactivated by oxidative stress and homocysteine",
      "less NO means endothelial dysfunction, VCAM-1 rises and atherosclerosis follows; haemolysis also destroys NO"
    ]]
  ])));

  // Chapters about molecules rather than enzymes get their own rapid-fire column names.
  var MOLCOLS = ["Molecule / concept", "Structure / key part", "Key fact", "Clinical", "Story trigger"];
  essays.forEach(function (e) { if ([401, 402, 403, 404, 406, 413].indexOf(e.id) >= 0) e.rapidCols = MOLCOLS; });

  window.ESSAY_PACKS = window.ESSAY_PACKS || [];
  window.ESSAY_PACKS.push({
    topic: "pe",
    lectures: {
      F1: "Lecture 1: Chemical composition of living organisms",
      F2: "Lecture 2: Amino acids, peptides, protein structure",
      F3: "Lecture 3: Protein classification, plasma proteins",
      F4: "Topic 4 (no lecture file): Cell, membranes, transport",
      F5: "Lecture 5: Enzymes: nature, cofactors, classification",
      F6: "Lecture 6: Enzyme kinetics, Michaelis–Menten",
      F7: "Lecture 7: Factors, inhibitors and activators",
      F8: "Lecture 8: Regulation of enzymes",
      F9: "Lecture 9: Clinical enzymology, enzymopathies",
      F10: "Lecture 10: Water-soluble vitamins",
      F11: "Lecture 11: Fat-soluble vitamins",
      F12: "Lectures 12 + 17: Thermodynamics, macroergic compounds, metabolism",
      F13: "Lecture 13: Redox processes and redox systems",
      F14: "Lecture 14: Oxidative phosphorylation, respiratory chain",
      F15: "Lecture 15: Free oxidation, thermogenesis, P450",
      F16: "Lecture 16: ROS and antioxidant defence"
    },
    essays: essays,
    pathways: []
  });

  if (window.BOSSES) {
    var NB = {
      401: { arch: "blob", c1: "#e8f5c8", c2: "#6b8a2a", glow: "#ff6bb5", label: "Bonds", name: "The Lego Golem", title: "Builder of Everything", taunts: ["Ester, ether, glycosidic... name my studs!", "α or β? Mutarotate this!"] },
      402: { arch: "ghost", c1: "#d8e6ff", c2: "#3554a8", glow: "#ffd23f", label: "AA", name: "Zwitterion Wraith", title: "Wearer of Two Charges", taunts: ["What's my pI?", "Eight essentials. Go."] },
      403: { arch: "serpent", c1: "#ffd6e7", c2: "#b02a66", glow: "#57e3ff", label: "Fold", name: "The Folding Serpent", title: "Coil of the Helix", taunts: ["3.6 residues per turn. Remember?", "Denature me and I keep my sequence!"] },
      404: { arch: "golem", c1: "#fff0b3", c2: "#b08a00", glow: "#ff4d6d", label: "Alb", name: "Albumin Titan", title: "Lord of the Five Bands", taunts: ["Read my electrophoresis!", "α₁-antitrypsin or COPD wins."] },
      418: { arch: "blob", c1: "#d8f5c8", c2: "#3e8a2e", glow: "#ffd54f", label: "M", name: "Membrana", title: "Keeper of the Gates", taunts: ["3 out, 2 in, pay me one!", "Which room burns fat?"] },
      405: { arch: "crystal", c1: "#c8fff0", c2: "#118a6e", glow: "#ff8a3d", label: "E", crown: true, name: "The Catalyst King", title: "Lowerer of Barriers", taunts: ["I never move the equilibrium!", "Coenzyme or prosthetic group?"] },
      406: { arch: "golem", c1: "#e0e0ff", c2: "#4a4fa8", glow: "#ffcf3f", label: "Km", name: "Michaelis Mech", title: "Keeper of Vmax", taunts: ["Half of Vmax means what?", "Draw my double reciprocal!"] },
      407: { arch: "demon", c1: "#ffc2b3", c2: "#a8321a", glow: "#7cf2c4", label: "I", name: "The Saboteur", title: "Master of Inhibition", taunts: ["Competitive or non-competitive?", "Cyanide never lets go."] },
      408: { arch: "serpent", c1: "#d9c9ff", c2: "#5a3fc0", glow: "#9cff57", label: "Reg", name: "Allostera", title: "Twister of Curves", taunts: ["Sigmoid, not hyperbola!", "Phosphate on or off?"] },
      409: { arch: "blob", c1: "#ffd6d6", c2: "#a82a2a", glow: "#57e3ff", label: "CK", name: "The Heart-Attack Piñata", title: "Spiller of Enzymes", taunts: ["CK, AST, LDH: which first?", "LDH1 flips over LDH2!"] },
      410: { arch: "ghost", c1: "#e6d6ff", c2: "#6a2fa8", glow: "#ffd23f", label: "Block", name: "The Broken Machine", title: "Hoarder of Substrates", taunts: ["Lesch–Nyhan lost its brake.", "Storage or spill-over?"] },
      411: { arch: "crystal", c1: "#fff5b3", c2: "#a88a00", glow: "#ff5ca8", label: "B", crown: true, name: "The B-Crew Boss", title: "Master of Coenzymes", taunts: ["TPP, FAD, NAD, PLP: who does what?", "Pellagra's three D's!"] },
      412: { arch: "golem", c1: "#ffe0b3", c2: "#b5651d", glow: "#6bf0ff", label: "ADEK", name: "The Fat-Soluble Four", title: "Riders of the Chylomicron", taunts: ["11-cis to all-trans. Then?", "Warfarin blocks which enzyme?"] },
      413: { arch: "crystal", c1: "#c8f0ff", c2: "#1f7a99", glow: "#ff4d6d", label: "ΔG", name: "Gibbs the Judge", title: "Decider of Directions", taunts: ["ΔG = ΔH − TΔS. Explain it.", "Why is ATP in the middle?"] },
      414: { arch: "serpent", c1: "#ffe8a8", c2: "#c47f0f", glow: "#a86bff", label: "E°", name: "The Redox Ladder", title: "Stairway of Electrons", taunts: ["Low to high potential, always!", "Who carries one electron only?"] },
      415: { arch: "golem", c1: "#b3ffe0", c2: "#1a8a5c", glow: "#ff2e63", label: "ATP", crown: true, name: "The Turbine Titan", title: "Lord of the Proton Dam", taunts: ["Name all four complexes!", "Cyanide stops me in minutes."] },
      416: { arch: "demon", c1: "#ffc8a8", c2: "#b4471a", glow: "#5cf2ff", label: "P450", name: "Cyp the Hydroxylator", title: "Breaker of Drugs", taunts: ["Thermogenin leaks my dam!", "Epoxides make cancer..."] },
      417: { arch: "ghost", c1: "#ffb3b3", c2: "#8f1d2c", glow: "#fff176", label: "ROS", crown: true, name: "The Radical Horde", title: "Vandals of Oxygen", taunts: ["Fenton made me!", "SOD, catalase, GPx: which metal?"] }
    };
    for (var k in NB) window.BOSSES[k] = NB[k];
  }

  // Exam technique page (#/strategy)
  window.STRATEGY = [
    { h: "Professional rapport: the honest version", li: [
      "**Know who's in front of you.** Prof. Vlaykova's research: COPD and asthma genetics, proteases and antiproteases (MMPs, α1-antitrypsin), oxidative stress, xenobiotic-metabolising enzymes (GST, P450), cancer markers, MTHFR/folate. Assoc. Prof. Tacheva works with her on the same COPD/asthma, MMP and inflammation markers, plus metabolic topics (leptin, obesity, fructose loading). Asst. Prof. Aleksandrova runs your practicals: for every pathway she expects **formulas, cofactors, metabolite and enzyme names**.",
      "**Academic alignment (the strongest move).** When it fits, end an answer with one clinical line in their field: PPP → NADPH keeps glutathione reduced, the defence against oxidants in smokers' lungs and in tumours; α1-antitrypsin → emphysema; folate → MTHFR and homocysteine; P450 → GST phase II. Each chapter's **Exam angle** and **Oral exam drill** give you the line. It shows you understood why the pathway matters, which is what examiners reward.",
      "**Talk like a story, then add detail.** Open with the big picture in two sentences, then go step by step while drawing. It's clear, it's calm, and it keeps you on track.",
      "**Pace.** Speak at a calm pace that matches the examiner's: if they're brisk, be concise; if they're slow and detailed, take your time. Don't copy gestures on purpose; examiners notice and it looks odd. Normal eye contact and a steady voice do the job.",
      "**A genuine question, only if there's time.** If the examiner seems open at the end and you're truly curious, one short question is fine (e.g. whether GST null genotypes change how smokers handle oxidative stress). Never use it to fill a gap or to steer away from a question you couldn't answer; that backfires.",
      "**Afterwards.** Once grades are final, a short thank-you to the department for a lecture that genuinely helped is polite. Don't mention or ask about your grade. If it isn't sincere, skip it."
    ] },
    { h: "Your exam format (from the course posts)", li: [
      "The final has a **stop-test** (MCQ) first. You normally need **10 correct** to pass it; students who failed or missed colloquia and then scored under half on the summary test need **13** (and **15** if it happens again next semester). Check with Asst. Prof. Aleksandrova which number applies to you.",
      "Only after passing the written part do you go to the oral. Grades follow the syllabus numbering, which this app now uses (PE1–BE16, with PE2a/b and PE9a/b where one syllabus topic has two chapters).",
      "Colloquium 1 was MCQ on topics 1–11 and colloquium 2 MCQ on 12–16, so Section I is mostly tested by precise facts: drill the **Rapid-fire** tables.",
      "For vitamins the seminar asked for the **formula of the free and the cofactor form** of each one; the Draw box of PE10 lists them."
    ] },
    { h: "Stage 1: MCQ", li: [
      "Most MCQs test one precise fact: the cofactor, the deficient enzyme, the organ, the number. That's exactly what the **Rapid-fire** tables drill, so run them until every row is instant.",
      "Read the stem for the twist word: NOT, EXCEPT, most likely, first. Underline it before reading the options.",
      "If two options look right, pick the one that matches the lecture's wording; your exam is set from these lectures.",
      "Don't leave a question blank unless there is negative marking. Check the exam rules."
    ] },
    { h: "Stage 2: Written essay", li: [
      "Spend the first 3 minutes writing your **chain** for the question as bare keywords down the margin. It's your plan, and it stops you forgetting a section.",
      "Structure each answer the same way: definition and where it happens → the steps (enzymes, cofactors, products) → regulation → clinical significance → connections.",
      "Draw the pathway or scheme early. A clear labelled diagram carries many marks on its own and saves words.",
      "Use the lecture's own terms (e.g. 'free oxidation', 'macroergic compounds', 'respiratory control'). They show you followed the course.",
      "Every pass point in the app is something an examiner looks for. If you write all of them, you pass. Boost points lift the grade."
    ] },
    { h: "Stage 3: Oral", li: [
      "Start with the big picture in two sentences (the story hook), then go step by step. It shows understanding, and it gives you a map if you get nervous.",
      "Draw while you talk. Building the pathway on paper keeps you on track and lets the examiner follow.",
      "Link each topic to a disease and to one other pathway. Examiners often ask 'what happens if this enzyme is missing?' or 'where else do we meet this cofactor?'.",
      "If you don't know something, say what you do know that's nearby, and reason it out loud from first principles. A thoughtful 'I'm not sure, but it should be…' beats silence or guessing wildly.",
      "Keep normal eye contact and a calm, steady pace. Pause before answering a hard question; it reads as thinking, not panic."
    ] },
    { h: "How to practise with a partner", li: [
      "**On call**: your partner reads the story, you retell it, she ticks the key words and sends hint questions. After each story she can open the **Rapid-fire round** to grill you on cofactors and diseases.",
      "**Mock oral**: have your partner pick a random chapter and ask you to explain it from the start for 5 minutes without notes, then ask one 'what if' question from the Disease or Connections box.",
      "Record yourself explaining one chapter on your phone and listen back. You'll hear exactly where you hesitate."
    ] },
    { h: "The last 48 hours", li: [
      "Do reviews and rapid-fire only, no new topics. Sleep is when today's learning gets fixed into memory, so protect it.",
      "Run one full mock under time on paper. Then read only the misses.",
      "On the morning: a short warm-up (two chains you know well) to get into the flow, then stop."
    ] }
  ];
})();
