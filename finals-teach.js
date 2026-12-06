/*
  "Start from zero" lessons, oral-exam drills and couple games for the finals chapters.
  baby: [heading, text] — assumes no prior knowledge at all.
  oral: [examiner question, what a strong answer says] — the partner plays examiner.
  fun:  couple challenges for On call.
  Made by Ibad Siddiqui.
*/
(function () {
  "use strict";
  var T = {};

  /* ===== PE1 Chemical composition ===== */
  T[401] = {
    baby: [
      ["What is a body made of?", "If you put a person in a blender and sorted the soup, you'd find about 60–70% water, then four big families of molecules: sugars (carbohydrates), fats (lipids), proteins, and nucleic acids (DNA, RNA). Plus small minerals like Na⁺, K⁺, Ca²⁺, Fe. That's it. Everything in biochemistry is these pieces moving around."],
      ["Small pieces make big pieces", "Each big molecule is a chain of small repeating pieces, like LEGO. Glucose pieces make glycogen and starch. Amino acids make proteins. Nucleotides make DNA and RNA. Fatty acids + glycerol make fat (fat isn't a long chain, it's more like a little bundle)."],
      ["The glue: bonds", "Pieces click together by losing a water molecule (condensation) and come apart by adding water back (hydrolysis). Each family uses its own click: sugar–sugar = glycosidic bond; amino acid–amino acid = peptide bond; acid + alcohol = ester bond (fats); phosphate–phosphate = anhydride bond (the energy-rich bond in ATP)."],
      ["Sugars in one minute", "A sugar is a carbon chain covered in –OH groups with one C=O. If the C=O is at the end it's an aldose (glucose); in the middle, a ketose (fructose). In water, the chain bites its own tail and makes a ring. The carbon where it bites (the anomeric carbon) can point its –OH down (α) or up (β). That tiny difference is why we can digest starch (α) but not cellulose (β)."],
      ["Fats and nucleic acids in one minute", "Fats don't mix with water. Triacylglycerol = glycerol + 3 fatty acids, our energy store. Phospholipids have a water-loving head and two fatty tails, so they line up into membranes. Nucleotides = base + sugar (ribose or deoxyribose) + phosphate; chained together they store genetic information (DNA) or carry it out (RNA)."]
    ],
    oral: [
      ["What are the main classes of biomolecules?", "Water, carbohydrates, lipids, proteins, nucleic acids, plus inorganic ions. Give each one's monomer and bond: monosaccharide/glycosidic, amino acid/peptide, nucleotide/phosphodiester, fatty acid + glycerol/ester."],
      ["What is the anomeric carbon?", "The carbon that becomes chiral when the sugar forms a ring (C1 in glucose). Its OH can be α or β; they interconvert in solution (mutarotation). α-1,4 bonds in starch/glycogen are digestible, β-1,4 in cellulose are not."],
      ["Why are lipids important besides energy?", "Membranes (phospholipids, cholesterol), signalling (eicosanoids, steroid hormones), vitamins A, D, E, K, insulation. Essential fatty acids linoleic and α-linolenic must come from food."],
      ["Nucleic acids — structure and role?", "Nucleotide = nitrogen base (purine A, G; pyrimidine C, T, U) + pentose + phosphate. DNA double helix stores information; RNA (mRNA, tRNA, rRNA) expresses it. Nucleotides also make ATP, NAD⁺, FAD, CoA."]
    ],
    fun: ["Speed round: she says a bond (ester, glycosidic, peptide, anhydride), you name a molecule that has it in under 3 seconds. Three misses and you owe her a compliment in Bulgarian.", "Draw glucose as a ring together over video: each of you adds one carbon until it's done."]
  };

  /* ===== PE2a Amino acids ===== */
  T[402] = {
    baby: [
      ["What is an amino acid?", "Picture a person: a central carbon (the body), an amino group –NH₂ (one hand), a carboxyl group –COOH (other hand), a hydrogen (a hat), and a side chain called R (the outfit). There are 20 standard outfits. The outfit decides everything about the amino acid."],
      ["Left- and right-handed", "Because the central carbon holds four different things, it can exist in two mirror shapes, L and D, like your left and right hands. Our proteins use only L-amino acids. (Glycine is the exception that has no handedness: its R is just H.)"],
      ["Groups by outfit", "Non-polar (hide from water): Gly, Ala, Val, Leu, Ile, Pro, Phe, Trp, Met. Polar uncharged: Ser, Thr, Cys, Tyr, Asn, Gln. Acidic (negative): Asp, Glu. Basic (positive): Lys, Arg, His. Essential ones the body can't make: 'PVT TIM HaLL' — Phe, Val, Thr, Trp, Ile, Met, His, Arg (children), Leu, Lys."],
      ["Charge and the isoelectric point", "In water the –COOH lets go of H⁺ (becomes –COO⁻) and the –NH₂ grabs one (becomes –NH₃⁺). So an amino acid carries both charges at once: a zwitterion. In acid it becomes overall positive, in base overall negative. The pH where it is exactly neutral and doesn't move in an electric field is the isoelectric point (pI). Because it can act as acid or base, it is amphoteric, and that makes it a buffer."],
      ["Peptides that matter", "Two amino acids join by a peptide bond (–CO–NH–), losing water. Short chains already do big jobs: glutathione (Glu-Cys-Gly) protects cells from oxidants; oxytocin and vasopressin (9 aa) are hormones; carnosine buffers muscle; enkephalins are natural painkillers; insulin and glucagon are bigger peptide hormones."]
    ],
    oral: [
      ["Classify the amino acids.", "By R group polarity: non-polar, polar uncharged, acidic, basic; by nutrition: essential vs non-essential; by fate: glucogenic vs ketogenic (Leu, Lys purely ketogenic). Mention L-configuration and that Gly is achiral."],
      ["What is the isoelectric point and why is it useful?", "pH at which net charge is zero; the molecule doesn't migrate in an electric field and solubility is lowest. Used in electrophoresis and isoelectric focusing to separate proteins, e.g. plasma protein fractions."],
      ["Name biologically important peptides.", "Glutathione (γ-Glu-Cys-Gly), the main cellular antioxidant and the substrate of glutathione-S-transferases (GST) in detoxification — a strong link to the department's research on GST polymorphisms and COPD. Also oxytocin, vasopressin, angiotensin II, enkephalins, carnosine."],
      ["Why are amino acids buffers?", "They have ionisable groups; His (imidazole, pKa ~6) buffers best at physiological pH, which is why haemoglobin is an important blood buffer."]
    ],
    fun: ["She names an amino acid, you say its group AND one place it matters (Cys → disulfide bonds, glutathione). Swap roles every 5.", "Make a nickname for each essential amino acid together; the funniest one wins the right to pick tonight's movie."]
  };

  /* ===== PE2b Protein structure ===== */
  T[403] = {
    baby: [
      ["From a string to a shape", "A protein starts as a long string of amino acids, like beads on a necklace. The order of beads is the primary structure, written in the genes. That order alone decides how the string will fold."],
      ["Secondary: local folds", "The backbone makes hydrogen bonds with itself. It can coil like a phone cord (α-helix) or zig-zag side by side like a folded paper fan (β-pleated sheet). These are held only by H-bonds between backbone C=O and N–H."],
      ["Tertiary: the whole 3D shape", "Then the whole chain scrunches into a ball (globular, like enzymes) or stays long (fibrous, like collagen and keratin). Water-hating side chains hide inside, water-loving ones face out. It's held by hydrophobic interactions, H-bonds, ionic (salt) bridges and strong covalent disulfide bridges between two Cys."],
      ["Quaternary: a team", "Some proteins are made of several chains (subunits) working together. Haemoglobin = 4 chains (2α, 2β). Teams allow cooperation: when one subunit grabs O₂, the others get greedier."],
      ["Breaking the shape: denaturation", "Heat, strong acid or base, alcohol, heavy metals, urea or detergents break the weak bonds holding the shape, so the protein unfolds and stops working, but the peptide bonds stay (primary structure intact). Cooking an egg is denaturation. Sometimes it can refold (renaturation, Anfinsen's ribonuclease), proving the sequence holds the folding instructions."],
      ["Proteins as charged balls", "A protein has many charged side chains, so it is an amphoteric polyelectrolyte: positive below its pI, negative above. Charge and water shells keep proteins dissolved; salts can strip the water and make them precipitate (salting out). Proteins are big colloids that can't pass membranes, which creates oncotic pressure in blood."]
    ],
    oral: [
      ["Describe the levels of protein structure and the bonds.", "Primary: sequence, peptide bonds (planar, trans, partial double bond). Secondary: α-helix, β-sheet, turns; H-bonds of the backbone. Tertiary: 3D fold; hydrophobic, H-bonds, ionic, disulfide. Quaternary: subunits, e.g. haemoglobin. Then one disease: misfolding in prion disease/Alzheimer (β-sheet amyloid), sickle cell (one amino acid change, Glu6Val)."],
      ["What is denaturation? Practical use?", "Loss of native conformation without breaking peptide bonds; loss of function. Agents: heat, pH, organic solvents, heavy metals, urea. Uses: sterilisation, precipitation of proteins in lab samples, egg white as antidote in heavy-metal poisoning."],
      ["Why is a protein called an amphoteric polyelectrolyte?", "Many ionisable side chains; net charge depends on pH relative to pI. That's the basis of electrophoresis and of protein buffering in blood."],
      ["Fibrous vs globular?", "Fibrous: elongated, insoluble, structural (collagen triple helix, keratin, elastin). Globular: compact, soluble, functional (enzymes, haemoglobin, albumin, antibodies)."]
    ],
    fun: ["Act it out on camera: she says 'α-helix', 'β-sheet', 'denatured' — you show it with your hands. She rates 1–10.", "Two truths and a lie about protein structure. Whoever spots the lie fastest gets a point."]
  };

  /* ===== PE3 Classification & conjugated proteins ===== */
  T[404] = {
    baby: [
      ["Sorting proteins", "Proteins are sorted three ways: by shape (fibrous vs globular), by job (enzymes, transport, structure, defence, hormones, contraction, storage), and by what they're made of: simple proteins are only amino acids; conjugated proteins have an extra non-protein part called a prosthetic group."],
      ["Simple proteins", "Albumins (dissolve in water: serum albumin), globulins (need a little salt: antibodies), histones (very positive, wrap DNA), protamines (in sperm), scleroproteins (insoluble: collagen, keratin, elastin)."],
      ["Conjugated proteins = protein + a passenger", "Name them by the passenger: glycoproteins (sugar: antibodies, mucins, blood group markers), lipoproteins (fat: LDL, HDL carry cholesterol), nucleoproteins (DNA/RNA: chromatin, ribosomes), chromoproteins (coloured: haemoglobin with heme, rhodopsin), metalloproteins (metal: ferritin and transferrin with Fe, ceruloplasmin with Cu), phosphoproteins (phosphate: casein in milk)."],
      ["Plasma proteins", "Blood plasma has about 60–80 g/L of protein. Put a drop on a gel with electricity and it splits into 5 bands: albumin (biggest, keeps water in vessels and carries things), α1 (α1-antitrypsin), α2 (haptoglobin, ceruloplasmin), β (transferrin, LDL), γ (antibodies). Most are made in the liver; antibodies by plasma cells."],
      ["Acute-phase proteins", "When there is inflammation, the liver changes production: some go up (CRP, fibrinogen, α1-antitrypsin, haptoglobin, ceruloplasmin) and some go down (albumin, transferrin). Doctors use CRP as an alarm bell."]
    ],
    oral: [
      ["Classify proteins by composition and give examples of conjugated proteins.", "Simple vs conjugated; then list each conjugated class with prosthetic group and a representative (haemoglobin–heme, ceruloplasmin–Cu, LDL–lipid, mucins–carbohydrate, casein–phosphate, chromatin–DNA)."],
      ["What is α1-antitrypsin and why does it matter?", "A serine-protease inhibitor (serpin) from the liver, the main α1-globulin. It inhibits neutrophil elastase in the lung. Genetic deficiency (PiZZ) → unopposed elastase → panacinar emphysema/COPD at a young age, especially with smoking (oxidants inactivate it); misfolded Z protein also accumulates in liver → cirrhosis. This protease–antiprotease balance is a core research theme of the department (MMPs, α1-AT in COPD and asthma)."],
      ["What happens to plasma proteins in inflammation and liver disease?", "Acute phase: CRP, fibrinogen, α1-AT, haptoglobin, ceruloplasmin rise; albumin and transferrin fall. Cirrhosis: low albumin → oedema/ascites; polyclonal γ rise. Myeloma: monoclonal M-spike in γ."],
      ["Functions of albumin?", "Oncotic pressure, transport of fatty acids, bilirubin, Ca²⁺, drugs, hormones; amino acid reserve; buffer."]
    ],
    fun: ["Guess the passenger: she says a protein, you name its prosthetic group. Then swap.", "She draws the 5 electrophoresis bands from memory; you draw them too. Compare — closest to the real proportions wins."]
  };

  /* ===== PE4 Cell ===== */
  T[418] = {
    baby: [
      ["Why a cell has rooms", "A cell is a tiny house. Different chemistry needs different rooms, otherwise one reaction would undo another (you can't build fat and burn fat in the same pot). Each room is wrapped in membrane: that's compartmentalisation."],
      ["The wall: membrane", "The membrane is a double layer of phospholipids: water-loving heads out, oily tails in, like a sandwich with butter inside. Cholesterol sits between them like a thermostat. Proteins float in it like boats: some go right through (integral, used as doors and pumps), some sit on the surface (peripheral). Sugars on the outside are the cell's ID card (glycocalyx). The whole thing is fluid: the fluid mosaic model."],
      ["Getting things in and out", "Downhill (from high to low concentration) is free: small fat-soluble things just pass (simple diffusion), others use a door protein (facilitated diffusion, e.g. GLUT for glucose). Uphill costs energy: the Na⁺/K⁺ pump spends 1 ATP to push 3 Na⁺ out and 2 K⁺ in (primary active). Then glucose can ride in together with Na⁺ as Na⁺ rushes back in (secondary active, SGLT1). Big things are swallowed in bubbles (endocytosis) or spat out (exocytosis)."],
      ["The rooms and their jobs", "Nucleus: keeps DNA, makes RNA. Cytosol: glycolysis, pentose phosphate pathway, making fatty acids. Mitochondria: the power plant — TCA cycle, burning fat (β-oxidation), making ATP. Rough ER: makes proteins to export. Smooth ER: makes lipids and steroids, detoxifies drugs with cytochrome P450. Golgi: post office, adds sugars and address labels. Lysosomes: the stomach, digests with acid enzymes. Peroxisomes: burn very long fatty acids and destroy H₂O₂ with catalase."]
    ],
    oral: [
      ["Describe membrane structure.", "Fluid mosaic model (Singer–Nicolson): bilayer of amphipathic phospholipids, cholesterol modulating fluidity, integral and peripheral proteins, glycocalyx; asymmetry; lateral diffusion fast, flip-flop rare."],
      ["Types of membrane transport with examples.", "Passive: simple diffusion (O₂, CO₂, steroids), facilitated (GLUT, channels; saturable). Active primary (Na⁺/K⁺-ATPase 3:2; Ca²⁺-ATPase; ABC transporters such as CFTR and MDR), secondary (SGLT1 symport, Na⁺/Ca²⁺ antiport). Vesicular: receptor-mediated endocytosis of LDL."],
      ["Which processes take place in mitochondria vs cytosol?", "Mitochondria: PDH, TCA, β-oxidation, OxPhos, ketogenesis, first urea-cycle and heme steps. Cytosol: glycolysis, PPP, FA synthesis, most gluconeogenesis. Smooth ER: P450 biotransformation (phase I), and phase II conjugation including glutathione-S-transferases in cytosol."],
      ["Give a disease of each organelle.", "Lysosome: Tay–Sachs, Gaucher, I-cell. Peroxisome: Zellweger. Mitochondria: MELAS. Membrane transport: cystic fibrosis (CFTR)."]
    ],
    fun: ["Room tour: she names a process, you name the room in 3 seconds. Every wrong room = you describe her favourite room in her future house.", "Act as the Na⁺/K⁺ pump: say '3 out, 2 in, pay one' faster each round until someone laughs."]
  };

  /* ===== PE5 Enzymes ===== */
  T[405] = {
    baby: [
      ["What an enzyme does", "Most reactions in the body would take years by themselves. An enzyme is a protein that makes a reaction happen millions of times faster without being used up. It doesn't change where the reaction ends (equilibrium); it only gets there faster."],
      ["How: lowering the hill", "Every reaction has to climb a small energy hill first (activation energy), like pushing a ball over a bump before it rolls down. The enzyme digs a tunnel through the hill: it holds the molecule (substrate) in exactly the right position in a pocket called the active site, so it reacts easily."],
      ["Lock and key, or a glove", "Fischer said the substrate fits the active site like a key in a lock. Koshland improved it: the enzyme changes shape a little when the substrate arrives, like a glove around a hand (induced fit). Enzyme + substrate → enzyme–substrate complex → enzyme + product."],
      ["Helpers: cofactors", "Many enzymes need a helper. If the protein part (apoenzyme) is the car, the helper is the driver: together they make the working holoenzyme. Helpers are metal ions (Zn²⁺, Mg²⁺, Fe²⁺, Cu²⁺) or organic coenzymes, mostly made from B vitamins (NAD⁺ from B3, FAD from B2, TPP from B1, PLP from B6, CoA from B5). If tightly attached, it's called a prosthetic group."],
      ["Six families (EC classes)", "1 Oxidoreductases move electrons (dehydrogenases). 2 Transferases move groups (transaminases, kinases). 3 Hydrolases cut with water (lipase, protease). 4 Lyases break bonds without water, often making double bonds (aldolase, decarboxylases). 5 Isomerases rearrange (triose-phosphate isomerase). 6 Ligases join using ATP (synthetases, carboxylases). Memory: 'Over The HiLL I Leap'."],
      ["Same job, different forms", "Isoenzymes are different proteins doing the same reaction in different tissues, e.g. LDH has 5 forms (LDH1 heart, LDH5 liver/muscle), CK has MB in heart. That's why a blood test can show which organ is damaged. Alloenzymes are variants of one enzyme in different people (genetic polymorphism), like GST or G6PD variants."]
    ],
    oral: [
      ["Define enzymes and explain how they catalyse.", "Biological catalysts, mostly proteins (also ribozymes); lower activation energy, do not change ΔG or equilibrium; form ES complex; active site with binding and catalytic groups; mechanisms: proximity/orientation, strain, acid–base, covalent catalysis, metal ions."],
      ["Classification of enzymes.", "Six EC classes with an example each and the 4-number EC code; mention a seventh class, translocases, added in 2018."],
      ["Isoenzymes vs alloenzymes — significance?", "Isoenzymes: multiple molecular forms from different genes or subunit combinations, tissue-specific, diagnostic (LDH1–5, CK-MM/MB/BB, ALP). Alloenzymes: allelic variants in the population; can change drug metabolism and disease risk — e.g. GST M1/T1 null genotypes and GSTP1 Ile105Val studied as COPD and colorectal cancer risk factors, which is the department's own research."],
      ["What is enzyme specificity?", "Absolute (urease–urea), group (hexokinase–hexoses), bond (peptidases), stereospecificity (L-amino acid oxidase), reaction specificity."]
    ],
    fun: ["She shouts an enzyme name, you shout its EC class number. Five in a row = she owes you a voice note singing 'Over The HiLL I Leap'.", "Explain induced fit using holding hands. Best explanation gets recorded and saved."]
  };

  /* ===== PE6 Kinetics ===== */
  T[406] = {
    baby: [
      ["Speed of a reaction", "Kinetics just means 'how fast'. We measure how much product appears per minute at the very start (initial velocity, v₀), before anything gets in the way."],
      ["More enzyme = faster", "If there's plenty of substrate, doubling the enzyme doubles the speed. A straight line. That's how labs measure enzyme amount in blood."],
      ["More substrate = faster, until it isn't", "Think of a car wash with 10 lanes (enzymes) and cars (substrate). Few cars: add more cars, more get washed per minute. Eventually every lane is busy: adding more cars doesn't help. That ceiling is Vmax. The curve rises then flattens (a hyperbola)."],
      ["Km — the friendliness number", "Km is the substrate concentration that makes the enzyme work at half its top speed. Small Km = the enzyme grabs substrate even when there's little around (high affinity). Big Km = it needs lots (low affinity). Example: hexokinase (tiny Km) keeps working in fasting; glucokinase in liver (big Km) only works after a meal when glucose is high."],
      ["The formula and the straight line", "Michaelis–Menten: v = Vmax·[S] / (Km + [S]). Curves are hard to read, so Lineweaver–Burk flipped both sides (1/v against 1/[S]) to make a straight line: where it crosses the y-axis = 1/Vmax, the x-axis = −1/Km."],
      ["Units", "1 international unit (U) = enzyme that converts 1 µmol of substrate per minute. 1 katal = 1 mol per second (SI). Specific activity = units per mg protein."]
    ],
    oral: [
      ["Explain the dependence of rate on [S].", "Hyperbolic; first order at low [S], mixed, zero order at saturation (Vmax). Derive meaning from Michaelis–Menten assumptions: steady state, [S] ≫ [E], initial velocity."],
      ["What is Km and its significance?", "[S] at ½Vmax; approximates affinity (if k₂ ≪ k₋₁); characteristic constant of enzyme–substrate pair; compare hexokinase (Km ~0.1 mM) vs glucokinase (~10 mM) and what that means physiologically."],
      ["Why use Lineweaver–Burk?", "Linearises, gives Km and Vmax accurately, and distinguishes inhibition types by where the lines cross."],
      ["Units of enzyme activity?", "IU (µmol/min), katal (mol/s; 1 U = 16.67 nkat), specific activity, turnover number (kcat)."]
    ],
    fun: ["Car wash role-play: she adds 'cars' (says numbers), you say whether speed goes up or you're at Vmax.", "Draw the Michaelis–Menten curve and Lineweaver–Burk line both, timer 60 s, show each other on camera."]
  };

  /* ===== PE7 Factors & inhibition ===== */
  T[407] = {
    baby: [
      ["Temperature", "Warmer = molecules bump into each other more = faster, roughly double per 10 °C. But proteins cook: above ~40–50 °C the enzyme denatures and speed crashes. So the graph is a hill with a peak, the optimum (~37 °C for us)."],
      ["pH", "Enzymes have charged groups in the active site that must be in the right charge state. Too acidic or basic and they're wrong. Each enzyme has its own best pH: pepsin in stomach ~2, trypsin in intestine ~8, most others ~7.4."],
      ["Activators", "Some enzymes need a switch on: metal ions (Mg²⁺ for kinases, Cl⁻ for amylase), or a cut that removes a blocking piece (zymogens like trypsinogen → trypsin)."],
      ["Competitive inhibitors", "A look-alike sits in the active site so the real substrate can't. Flood with more substrate and you win back: Vmax unchanged, Km goes up. Example: malonate vs succinate for succinate dehydrogenase; methotrexate vs folate; statins vs HMG-CoA; ethanol given to beat methanol at alcohol dehydrogenase."],
      ["Non-competitive and uncompetitive", "Non-competitive: binds somewhere else and spoils the machine; more substrate doesn't help; Vmax down, Km same (heavy metals). Uncompetitive: binds only to the enzyme–substrate complex; both Vmax and Km go down."],
      ["Irreversible", "Glues itself on forever (covalent): aspirin acetylates COX; organophosphate nerve agents and insecticides block acetylcholinesterase; penicillin blocks bacterial transpeptidase; cyanide blocks cytochrome oxidase (iron)."]
    ],
    oral: [
      ["How do temperature and pH affect enzymes?", "Bell-shaped curves with optimum; Q10 ~2; denaturation above optimum; pH changes ionisation of active-site groups and substrate; examples of pH optima (pepsin, trypsin, acid/alkaline phosphatase)."],
      ["Compare types of reversible inhibition.", "Competitive: Km↑, Vmax same, lines cross on y-axis. Non-competitive: Vmax↓, Km same, cross on x-axis. Uncompetitive: both↓, parallel lines. Give a drug example for each class."],
      ["Examples of enzyme inhibitors as drugs?", "Statins (HMG-CoA reductase), aspirin/NSAIDs (COX), allopurinol (xanthine oxidase, suicide inhibitor), ACE inhibitors, methotrexate (DHFR), 5-fluorouracil (thymidylate synthase — studied by Prof. Vlaykova in melanoma), MAO inhibitors."],
      ["What is suicide inhibition?", "Enzyme converts the inhibitor into a reactive form that inactivates it: allopurinol→alloxanthine, 5-FU, aspirin is covalent."]
    ],
    fun: ["Inhibitor charades: she acts competitive (sits in your seat), non-competitive (hides your phone), irreversible (glues…). You name the type.", "Who can list more enzyme-inhibiting drugs in 30 s? Loser tells the winner one thing they love about them."]
  };

  /* ===== PE8 Regulation ===== */
  T[408] = {
    baby: [
      ["Why regulate?", "A cell can't run every pathway at full speed all the time. It needs to turn pathways up when it needs the product and down when it has enough — like a tap."],
      ["Where's the tap?", "Pathways are assembly lines. You don't control every machine; you control the slowest, first unique step: the rate-limiting (key, regulatory) enzyme. Examples: PFK-1 in glycolysis, HMG-CoA reductase in cholesterol synthesis, carbamoyl-phosphate synthetase I in urea cycle."],
      ["Fast control 1: allosteric", "Molecules sit on a second spot (allosteric site), not the active site, and change the enzyme's shape. The final product often tells the first enzyme to stop: feedback inhibition (CTP stops aspartate transcarbamoylase). Allosteric enzymes give an S-shaped curve instead of a hyperbola."],
      ["Fast control 2: on/off switches", "Hormones make kinases stick a phosphate on enzymes (covalent modification). Phosphate turns some on and some off. Glucagon/adrenaline → cAMP → PKA → glycogen phosphorylase ON, glycogen synthase OFF. Insulin → phosphatase removes phosphates, reversing it."],
      ["Fast control 3: cutting the safety pin", "Some enzymes are made inactive (zymogens: pepsinogen, trypsinogen, clotting factors) and turned on by cutting off a piece. That stops them digesting the pancreas itself. If they activate too early → acute pancreatitis."],
      ["Slow control: how many enzymes", "Hours to days: the cell can make more enzyme (induction, e.g. insulin induces glucokinase; drugs induce P450) or less (repression, e.g. heme represses ALA synthase), and can destroy enzymes (ubiquitin–proteasome)."],
      ["Teams: multienzyme systems", "Some enzymes stick together in one complex so the substrate is passed hand to hand without getting lost: pyruvate dehydrogenase complex, fatty acid synthase."]
    ],
    oral: [
      ["Mechanisms of regulation of enzyme activity.", "Fast: allosteric (homotropic/heterotropic, feedback, sigmoid kinetics, T/R states), covalent modification (phosphorylation by kinases/phosphatases, cascade amplification), proteolytic activation (zymogens), protein–protein interaction (calmodulin, regulatory subunits). Slow: amount — induction, repression, degradation. Compartmentalisation."],
      ["What is a regulatory enzyme? Give examples.", "Catalyses committed, usually irreversible, rate-limiting step; allosteric or covalently modified: PFK-1, glycogen phosphorylase/synthase, acetyl-CoA carboxylase, HMG-CoA reductase, ALA synthase, CPS I."],
      ["Example of proteolytic activation and its pathology?", "Trypsinogen → trypsin (enteropeptidase), activating others; premature activation in acute pancreatitis. Also MMPs: secreted as pro-MMPs, activated by cleavage, inhibited by TIMPs; imbalance in COPD, asthma and tumour invasion — the department studies MMP-2, -3, -8, -12 polymorphisms and serum levels."],
      ["What is a multienzyme complex? Advantage?", "Several enzymes physically associated (PDH: E1–E3; FA synthase): substrate channelling, speed, coordinated regulation, less side reaction."]
    ],
    fun: ["She's a hormone, you're an enzyme: she says 'glucagon!', you say what happens to you (phosphorylated → on or off).", "Build a 'traffic light' rule together: green/amber/red for fast vs slow regulation. Screenshot it as your lock screen for a day."]
  };

  /* ===== PE9a Diagnostic enzymes ===== */
  T[409] = {
    baby: [
      ["Why measure enzymes in blood?", "Most enzymes live inside cells. When cells get damaged, enzymes leak into the blood. So finding a lot of a 'heart enzyme' in blood means heart cells were damaged. It's like finding a shop's goods on the street: the shop window must be broken."],
      ["Plasma-specific vs non-functional", "A few enzymes are meant to work in blood (clotting factors, lipoprotein lipase, ceruloplasmin) — low levels suggest the liver isn't making them. Most others are just leaked cell enzymes; high levels suggest damage."],
      ["The usual suspects", "ALT (mostly liver) and AST (liver, heart, muscle): hepatitis, ALT > AST in viral hepatitis, AST > ALT in alcohol. CK (muscle, heart, brain) and CK-MB (heart): heart attack. LDH (everywhere; LDH1 heart): late marker, haemolysis. ALP (bone, liver bile ducts): blocked bile, bone growth. GGT: alcohol and bile duct. Amylase and lipase: pancreatitis (lipase more specific). Acid phosphatase/PSA: prostate."],
      ["Heart attack timeline", "Troponins (not enzymes, but the best markers) rise at 3–4 h; CK-MB rises 4–6 h and normalises by 2–3 days; AST at 6–8 h; LDH last, 24–48 h, stays a week (LDH1 > LDH2 'flip')."],
      ["Enzymes as tools and drugs", "Labs use enzymes to measure things (glucose oxidase for blood glucose). Doctors use enzymes as drugs: streptokinase/tPA dissolve clots, asparaginase treats leukaemia, pancreatic enzymes in cystic fibrosis."],
      ["Units", "Activity is measured as speed: IU = µmol substrate per minute; katal = mol per second, under standard conditions (37 °C, optimal pH, saturating substrate)."]
    ],
    oral: [
      ["Principles of enzyme diagnostics.", "Tissue damage/necrosis/membrane permeability → release; level depends on amount in tissue, size of damage, compartment (cytosolic ALT vs mitochondrial AST → more severe), half-life, clearance. Use of isoenzymes and enzyme ratios (De Ritis AST/ALT)."],
      ["Which enzymes for myocardial infarction, liver, pancreas, bone?", "MI: troponin, CK-MB, AST, LDH1. Liver cell damage: ALT, AST; cholestasis: ALP, GGT. Pancreas: lipase, amylase. Bone: ALP (bone isoform). Prostate: ACP, PSA. Muscle: CK-MM (dystrophy, rhabdomyolysis)."],
      ["Units of enzyme activity.", "IU and katal, conditions of measurement, normal reference ranges differ by lab."],
      ["Beyond tissue enzymes, any modern enzyme biomarkers?", "Serum MMPs (e.g. MMP-8 in non-eosinophilic asthma, MMP-3 in children with asthma) and antioxidant enzymes (SOD, catalase) are studied as disease biomarkers — this is research from our department, and it shows enzymes are used as markers beyond classic organ damage."]
    ],
    fun: ["Detective game: she gives you a 'lab result' (high lipase), you name the crime scene (pancreas). Five cases, then you invent cases for her.", "Draw the MI timeline on paper, whoever finishes first calls the other 'Doctor' for the rest of the call."]
  };

  /* ===== PE9b Enzymopathies ===== */
  T[410] = {
    baby: [
      ["What is an enzymopathy?", "A disease caused by an enzyme that's missing, broken or works too much. Usually it's a spelling mistake in the gene (inherited, 'inborn error of metabolism'), but enzymes can also be damaged by illness or drugs (acquired)."],
      ["A factory line", "Imagine A → B → C → D → product, each arrow an enzyme. Break one arrow. Three problems happen at once."],
      ["Problem 1: no product", "The thing at the end isn't made. You get a deficiency. Example: no liver glycogen synthase (GSD type 0) → can't store glucose → low sugar between meals."],
      ["Problem 2: the brake is gone", "Many end products tell the first enzyme to slow down. No end product = no brake, so the start of the line goes crazy. Lesch–Nyhan (no HGPRT): purine making runs wild → huge uric acid → gout and self-injury. Orotic aciduria likewise."],
      ["Problem 3: pile-up", "Stuff before the break piles up. Small molecules spill into urine (fructosuria, galactosuria, phenylketonuria's phenylpyruvate). Big molecules can't leave the cell and get stuck in lysosomes: storage diseases (von Gierke, Pompe, Gaucher, Niemann–Pick, Tay–Sachs)."],
      ["Too much activity", "Sometimes an enzyme works too hard: overactive PRPP synthetase → gout; acute intermittent porphyria (ALA synthase driven up, PBG deaminase low) → toxic precursors. Broken transporters (Hartnup) are a similar idea."]
    ],
    oral: [
      ["Define enzymopathies and their types.", "Inborn (gene mutation: quantitative or qualitative change — activity, affinity, stability, coenzyme binding, allosteric sensitivity) and acquired. Usually autosomal recessive (enzyme 50% is enough in carriers), some X-linked (G6PD, Lesch–Nyhan, OTC)."],
      ["Metabolic consequences of a block?", "Deficiency of product; accumulation of substrate and precursors (spill-over to urine, storage); loss of feedback → overproduction of upstream intermediates; diversion into side pathways (phenylpyruvate in PKU). Give one example for each — the lecture uses exactly this scheme."],
      ["Give examples of enzymopathies by metabolism.", "Carbohydrate: G6PD deficiency, galactosaemia, von Gierke. Amino acid: PKU, alkaptonuria, MSUD. Lipid: Gaucher, Tay–Sachs. Purine: Lesch–Nyhan, gout. Heme: porphyrias. Urea cycle: OTC deficiency."],
      ["How are they diagnosed and treated?", "Neonatal screening (PKU), measuring metabolites and enzyme activity, genetic testing; treatment by diet restriction, supplying product, cofactor megadoses, enzyme replacement (Gaucher), removal of toxic metabolite."]
    ],
    fun: ["Break the line: she draws A→B→C→D, puts an X anywhere, and you must name all three consequences in 15 s.", "Pick a storage disease each, explain it to the other as if they were 5 years old. Cutest explanation wins."]
  };

  /* ===== PE10 Water-soluble vitamins ===== */
  T[411] = {
    baby: [
      ["What a vitamin is", "A vitamin is a small molecule we need in tiny amounts but can't make, so it must come from food. Most B vitamins aren't used as they are: the body turns them into coenzymes, the helper tools that enzymes hold. No vitamin → no tool → the enzyme stops → disease."],
      ["B1 thiamine → TPP: the CO₂ cutter", "TPP cuts CO₂ off sugar-derived molecules: pyruvate dehydrogenase, α-ketoglutarate dehydrogenase, transketolase (PPP), branched-chain keto acid DH. Brain and heart burn glucose and depend on it. Lack → beriberi (heart failure, nerve damage), and in alcoholics Wernicke–Korsakoff (confusion, eye problems, memory). Sources: whole grains, pork, legumes."],
      ["B2 riboflavin → FMN, FAD: electron taxi #1", "Carries 2 H atoms in redox reactions: succinate dehydrogenase, acyl-CoA dehydrogenase, complex I (FMN), glutathione reductase, xanthine oxidase. Lack → cracked mouth corners, sore red tongue. Sources: milk, eggs, liver."],
      ["B3 niacin → NAD⁺, NADP⁺: electron taxi #2", "NAD⁺ picks up electrons when burning food (catabolism) → takes them to the respiratory chain. NADPH gives electrons to build things (fat, cholesterol) and to keep glutathione ready. Can be made from tryptophan (60 mg Trp → 1 mg niacin). Lack → pellagra: 3 Ds — dermatitis, diarrhoea, dementia (4th: death). Also seen in Hartnup and carcinoid."],
      ["B5 pantothenate → Coenzyme A: the backpack", "CoA carries 2-carbon (acetyl) and bigger acyl groups via its –SH: acetyl-CoA, fatty acid synthase (ACP). It's everywhere, so deficiency is rare ('burning feet')."],
      ["B6 pyridoxine → PLP: the amino-group juggler", "PLP moves amino groups (transaminases ALT, AST), removes CO₂ from amino acids (making GABA, serotonin, dopamine, histamine), starts heme (ALA synthase) and helps glycogen phosphorylase. Lack → anaemia, seizures, neuropathy; isoniazid (TB drug) causes it."],
      ["Biotin: the CO₂ adder", "Biotin attaches CO₂ to molecules: pyruvate carboxylase (gluconeogenesis), acetyl-CoA carboxylase (fat synthesis), propionyl-CoA carboxylase. Raw egg white (avidin) traps it → dermatitis, hair loss."],
      ["Folate → THF and B12: the one-carbon team", "THF carries single carbons (methyl, methylene, formyl) to build DNA bases (thymidine, purines). B12 (cobalt in a corrin ring) helps methionine synthase take a methyl from THF to make methionine from homocysteine, and methylmalonyl-CoA mutase. Lack of either → cells can't make DNA → big immature red cells (megaloblastic anaemia). B12 lack also → nerve damage and methylmalonic acid; it needs intrinsic factor from the stomach (lost in pernicious anaemia). If B12 is missing, folate gets stuck as methyl-THF (methyl trap). Folate in pregnancy prevents neural tube defects."],
      ["Vitamin C: the collagen handyman", "Ascorbate keeps iron in Fe²⁺ in prolyl and lysyl hydroxylases so collagen can be cross-linked into strong ropes. Also an antioxidant, helps iron absorption, makes noradrenaline (dopamine β-hydroxylase) and carnitine. Lack → scurvy: bleeding gums, bruises, poor wound healing, loose teeth. Sources: citrus, peppers, potatoes."]
    ],
    oral: [
      ["For thiamine: coenzyme, reactions, deficiency.", "TPP (thiamine pyrophosphate; thiazole C2 is the active carbanion) for oxidative decarboxylation of α-keto acids (PDH, α-KGDH, BCKDH) and transketolase. Deficiency: dry beriberi (neuropathy), wet beriberi (high-output heart failure), Wernicke–Korsakoff; diagnosis by erythrocyte transketolase activity; giving glucose before thiamine in alcoholics worsens it."],
      ["Compare B2 and B3 coenzymes.", "FMN/FAD: flavin isoalloxazine ring, carries 2H (2e⁻ + 2H⁺), usually tightly bound (flavoproteins). NAD⁺/NADP⁺: nicotinamide ring, takes a hydride (H⁻) at C4, free-diffusing; NAD⁺ catabolic, NADPH anabolic and antioxidant (glutathione reductase)."],
      ["Folate and B12 — the connection.", "Methionine synthase (B12, N5-methyl-THF → THF, homocysteine → methionine); methyl-folate trap; both → megaloblastic anaemia; only B12 → neurological signs and ↑methylmalonic acid; homocysteine ↑ in both. MTHFR 677C>T polymorphism lowers MTHFR activity, raises homocysteine — studied in COPD by the department."],
      ["Vitamin C: role and scurvy mechanism.", "Cofactor for prolyl and lysyl hydroxylase (keeps Fe²⁺), hydroxyproline stabilises the triple helix; no hydroxylation → weak collagen → bleeding, poor healing. Antioxidant recycled with vitamin E and glutathione; iron absorption; catecholamine and carnitine synthesis."],
      ["Write the formula of the free and cofactor form of a B vitamin.", "Use the Draw box: e.g. pyridoxal → pyridoxal-5′-phosphate, aldehyde at C4 forms the Schiff base with lysine/substrate amino group. The seminar asked exactly this."]
    ],
    fun: ["Vitamin job interview: she's HR, you're a vitamin. She asks 'What's your coenzyme form? What happens if you quit?' You must answer in character.", "Deficiency bingo: each of you writes 9 symptoms; the other names the vitamin. First full line wins a 2-minute back-and-forth compliment battle."]
  };

  /* ===== PE11 Fat-soluble vitamins ===== */
  T[412] = {
    baby: [
      ["Fat-soluble = stored", "Vitamins A, D, E, K dissolve in fat, not water. They are absorbed with fat (need bile), carried in chylomicrons, and stored in liver and fat tissue. So you can run out slowly, but you can also overdose (hypervitaminosis), especially A and D. Fat malabsorption (cystic fibrosis, blocked bile) causes deficiency of all four."],
      ["Vitamin A: seeing and growing", "Retinol (alcohol) → retinal (aldehyde) → retinoic acid. In the eye, 11-cis-retinal + opsin = rhodopsin; light flips it to all-trans and fires the nerve. Retinoic acid acts like a hormone on nuclear receptors (RAR) to control growth of skin and mucosa. Lack → night blindness, dry eyes (xerophthalmia), keratinised skin. Too much → liver damage, birth defects (no isotretinoin in pregnancy). Source: liver; β-carotene in carrots."],
      ["Vitamin D: the calcium hormone", "Skin makes cholecalciferol (D3) from 7-dehydrocholesterol with UV light. Liver adds OH at 25 (25-OH-D, the storage form we measure), kidney adds OH at 1 (1,25-(OH)₂D, calcitriol, the active hormone, controlled by PTH). Calcitriol raises Ca²⁺ and phosphate absorption from gut. Lack → rickets in children, osteomalacia in adults. Too much → high calcium, kidney stones."],
      ["Vitamin E: the fat bodyguard", "α-Tocopherol sits in membranes and stops lipid peroxidation chain reactions by giving its H to lipid radicals; vitamin C then recharges it. Lack (rare) → haemolysis and nerve problems."],
      ["Vitamin K: the clotting activator", "K is needed by γ-glutamyl carboxylase to add a second COO⁻ to glutamates on clotting factors II, VII, IX, X (and proteins C, S, osteocalcin), so they can grab Ca²⁺ and stick to platelet membranes. Warfarin blocks vitamin K epoxide reductase (VKOR), stopping K recycling. Newborns get a K injection to prevent bleeding (gut bacteria not yet established)."]
    ],
    oral: [
      ["Vitamin A: forms and role in vision.", "Retinol, retinal, retinoic acid, β-carotene; rhodopsin cycle (11-cis → all-trans, transducin, cGMP phosphodiesterase, closed Na⁺ channels); retinoic acid via RAR/RXR in gene expression; deficiency and hypervitaminosis."],
      ["Describe vitamin D metabolism.", "7-dehydrocholesterol → (UV) D3 → liver 25-hydroxylase → kidney 1α-hydroxylase (stimulated by PTH, low phosphate) → calcitriol; nuclear VDR; actions on gut, bone, kidney; 24-hydroxylase inactivates; rickets/osteomalacia; renal failure → low calcitriol."],
      ["Mechanism of vitamin K and warfarin.", "Carboxylation of Glu → Gla on factors II, VII, IX, X, proteins C, S; Ca²⁺ binding; VKOR recycles epoxide; warfarin blocks VKOR (monitor INR); antidote vitamin K."],
      ["Vitamin E as antioxidant.", "Chain-breaking lipid-soluble antioxidant in membranes and LDL; tocopheroxyl radical regenerated by ascorbate. Ties to oxidative stress, lipid peroxidation (MDA) and LDL oxidation in atherosclerosis — markers the department measures in patients."]
    ],
    fun: ["ADEK quick-draw: she says a symptom, you shout the vitamin and whether it's lack or excess.", "Tell her the vision story (rhodopsin) as a romantic movie scene in 4 sentences. She grades the plot."]
  };

  // attach to essays
  var packs = window.ESSAY_PACKS || [];
  packs.forEach(function (p) { (p.essays || []).forEach(function (e) { var t = T[e.id]; if (t) { e.baby = t.baby; e.oral = t.oral; e.fun = t.fun; } }); });
  window.TEACH = T;
})();
