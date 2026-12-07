/* Understanding-based warm-up questions (why / what-if / which-step / clinical), each with a one-line reason.
   Compact form: [part, question, [RIGHT, wrong, wrong, wrong], why]. Options are shuffled at runtime. */
window.MCQ_RAW = {};
const Q = (id, list) => { window.MCQ_RAW[id] = list; };
Q(401, [
[0,"Why are polymers built by 'losing a water' between pieces?",["Each bond is a condensation; hydrolysis adds water back to break it","Water makes the polymer too heavy to leave cells","Enzymes only work when no water is present","Water is needed to make the pieces chiral"],"Glycosidic, peptide and ester bonds are all condensations; digestion is hydrolysis."],
[0,"Glycogen vs a protein: what's the key difference in how they're built?",["Glycogen repeats one unit; proteins mix 20 different units","Glycogen uses peptide bonds; proteins use glycosidic bonds","Proteins branch at α-1,6; glycogen never branches","Glycogen is built in the nucleus, proteins in the ER"],"Homopolymer (glycogen, starch, cellulose) vs heteropolymer (proteins, nucleic acids)."],
[1,"We digest starch but not cellulose, though both are glucose. Why?",["Cellulose uses β-bonds and our enzymes only cut α-bonds","Cellulose glucose is the L form we can't absorb","Cellulose is built from fructose, not glucose","Starch is a disaccharide, cellulose a polymer"],"α vs β at the anomeric carbon changes the bond shape; amylase fits only α-1,4."],
[1,"What is special about the anomeric carbon?",["It forms when the ring closes and its –OH can point α or β","It is the carbon farthest from C=O and sets D or L","It is the carbon that makes a sugar a ketose","It is the carbon that differs between epimers"],"Ring closure creates it; α/β flip in water = mutarotation."],
[2,"Why can TAG be made into soap but cholesterol can't?",["TAG has ester bonds alkali can break; cholesterol has none","Cholesterol dissolves in water so it washes away","TAG is a protein that alkali denatures","Cholesterol is too small to form micelles"],"Saponifiable = has esters (TAG, phospholipids); steroids and eicosanoids don't."],
[2,"Months of a fat-free diet cause skin problems. What's missing?",["Linoleic and α-linolenic acid, the essential fatty acids","Cholesterol, which the liver can't make","Palmitate, which the body can't make","Sphingolipids, which only come from food"],"We can't make ω6 linoleic or ω3 α-linolenic; they must come from food."],
[3,"One person's haemoglobin differs from another's by one DNA letter. These versions are…",["Alloproteins","Isoproteins","Heteroproteins","Apoproteins"],"Iso = tissues of one person; allo = between people (SNPs); hetero = between species."]
]);
Q(402, [
[0,"Why can an amino acid act as both an acid and a base?",["It carries –COO⁻ and –NH₃⁺ at once, so it can give or take H⁺","Its R group always contains both an acid and a base","It changes from L to D form depending on pH","It binds water molecules that release H⁺"],"Zwitterion: one group donates H⁺, the other accepts it."],
[1,"Which pair would most likely sit inside a folded protein, away from water?",["Leucine and phenylalanine","Aspartate and lysine","Serine and glutamine","Glutamate and arginine"],"Non-polar/aromatic R groups hide inside; charged and polar ones face water."],
[1,"A child needs arginine and histidine from food but an adult doesn't. Why?",["They're conditionally essential: made, but not enough during growth","Children lack the gene for all amino acid synthesis","Adults get them from gut bacteria only","They're needed only for brain development"],"Arg and His are conditionally essential."],
[2,"At its pI, what happens to an amino acid in an electric field?",["It doesn't move, because its net charge is zero","It moves to the anode, being fully negative","It moves to the cathode, being fully positive","It splits into its charged groups"],"pI = pH where + and − charges cancel."],
[3,"Why is glutathione important for cells?",["It donates hydrogens to neutralise oxidants (GSH → GSSG)","It stores amino acids for protein synthesis","It carries oxygen in muscle","It is the main peptide hormone of the gut"],"γ-Glu-Cys-Gly; the –SH of Cys is the antioxidant part."]
]);
Q(403, [
[0,"Why can't the backbone rotate freely around the peptide bond?",["Resonance gives it partial double-bond character, making it planar","Disulfide bridges lock every peptide bond","Hydrogen bonds from water fix it in place","The R groups are too large to rotate"],"Planar, trans, partial double bond."],
[1,"What holds an α-helix together?",["H-bonds between backbone C=O and N–H a few residues apart","Disulfide bridges between neighbouring cysteines","Ionic bonds between R groups","Peptide bonds between turns"],"Secondary structure = backbone H-bonds only."],
[1,"Haemoglobin has quaternary structure but myoglobin doesn't. Why?",["Hb is made of 4 chains; Mb is a single chain","Mb has no heme","Hb has no tertiary structure","Mb is fibrous, Hb globular"],"Quaternary = arrangement of several subunits."],
[2,"Why is collagen tough while enzymes are soluble balls?",["Collagen is fibrous (triple-helix ropes); enzymes are globular","Collagen has no peptide bonds","Enzymes contain no secondary structure","Collagen is made only of glycine"],"Shape follows job: fibrous = strength, globular = function."],
[3,"Cooking an egg denatures its proteins. What is NOT broken?",["The peptide bonds of the primary structure","The hydrogen bonds","The hydrophobic core","The 3D shape"],"Denaturation unfolds the shape; the sequence stays."],
[3,"In SDS-PAGE, why do proteins separate only by size?",["SDS coats them evenly negative, cancelling charge differences","SDS removes all their charges","SDS makes them all the same shape and size","SDS binds only to small proteins"],"Uniform charge/mass ratio → separation by mass."]
]);
Q(404, [
[0,"Ceruloplasmin carries copper. Which class of protein is it?",["Conjugated: a metalloprotein","Simple protein","Nucleoprotein","Phosphoprotein"],"Protein + metal passenger = metalloprotein."],
[1,"Which band would rise most in a patient with lots of antibodies?",["γ-globulins","Albumin","α₁-globulins","β-globulins"],"Antibodies run in the γ fraction."],
[2,"A patient with very low albumin develops oedema. Why?",["Albumin holds water in vessels (oncotic pressure)","Albumin carries sodium out of the kidney","Albumin is a clotting factor","Albumin pumps water into cells"],"Albumin ≈ 60% of plasma protein, main oncotic force."],
[3,"A smoker with α₁-antitrypsin deficiency gets emphysema. Mechanism?",["Elastase is unopposed and digests lung elastin","Antitrypsin normally builds alveolar walls","Smoking destroys albumin in the lung","Trypsin leaks from the pancreas into the lung"],"α₁-AT inhibits neutrophil elastase."],
[3,"Electrophoresis shows one tall narrow γ spike. Likely diagnosis?",["Multiple myeloma (M band)","Nephrotic syndrome","Acute inflammation","Wilson disease"],"One clone of plasma cells → one antibody → narrow spike."]
]);
Q(418, [
[0,"Why does the cell keep fatty acid synthesis and β-oxidation in different rooms?",["So opposite pathways don't cancel each other out","Because the cytosol has no enzymes","Because mitochondria can't make fat","Because fat synthesis needs oxygen"],"Compartmentalisation separates opposing pathways."],
[1,"What is cholesterol's job in the membrane?",["Fluidity thermostat between the phospholipid tails","Main transport channel for ions","Glycocalyx ID card","Anchor for peripheral proteins only"],"It buffers fluidity."],
[1,"Why do the two faces of a membrane stay different?",["Lipids rarely flip-flop between layers","Proteins hold each lipid in place","Cholesterol only sits in one layer","The glycocalyx blocks lateral movement"],"Fast sideways, rare flip-flop → asymmetry."],
[2,"Glucose enters gut cells against its gradient without directly using ATP. How?",["It rides in with Na⁺ through SGLT1 (secondary active)","It diffuses through the bilayer","GLUT4 pumps it using ATP","It enters by endocytosis"],"The Na⁺ gradient made by the Na⁺/K⁺-ATPase powers it."],
[2,"Digoxin blocks the Na⁺/K⁺-ATPase. What does the pump normally do per ATP?",["3 Na⁺ out, 2 K⁺ in","2 Na⁺ out, 3 K⁺ in","3 K⁺ out, 2 Na⁺ in","1 Na⁺ out, 1 K⁺ in"],"Primary active transport."],
[3,"A lysosomal enzyme lacks its mannose-6-phosphate tag. What happens?",["It's not sorted to the lysosome","It's degraded in the nucleus","It's sent to mitochondria instead","It works faster in the cytosol"],"Golgi adds M6P as the lysosome address."]
]);
Q(405, [
[0,"What does an enzyme change about a reaction?",["Its speed, by lowering the activation energy","Its equilibrium constant","How much product finally forms","Whether it is exergonic or endergonic"],"Faster both ways; equilibrium unchanged."],
[1,"An enzyme has its apoenzyme but no cofactor. What is it?",["Inactive: the holoenzyme needs both","Fully active, the cofactor is optional","A ribozyme","A zymogen activated by cutting"],"Apoenzyme + cofactor = holoenzyme."],
[1,"Why do people with magnesium deficiency have problems with energy use?",["Every kinase needs Mg²⁺ (Mg-ATP)","Mg²⁺ is part of hemoglobin","Mg²⁺ carries electrons in the respiratory chain","Mg²⁺ is the cofactor of all hydrolases"],"Kinases use Mg-ATP."],
[2,"Hexokinase adds a phosphate from ATP to glucose. Which class?",["Transferase","Hydrolase","Ligase","Isomerase"],"Moving a group = transferase (kinases)."],
[3,"Why does induced fit describe enzymes better than lock-and-key?",["The pocket changes shape as the substrate binds","The substrate never touches the active site","The enzyme is used up in the reaction","The active site forms only after the reaction"],"Koshland: both adjust to each other."],
[3,"High CK-MB in blood points to damage of which organ?",["Heart","Brain","Skeletal muscle","Liver"],"MB = myocardium; MM = muscle; BB = brain."]
]);
Q(406, [
[0,"Why do labs measure the initial velocity v₀?",["At the start substrate is plentiful and no product interferes","Enzymes only work for the first minute","Later the enzyme changes its class","The reaction reverses after one minute"],"v₀ is measured when [S] ≫ [E]."],
[1,"At very high substrate, adding more doesn't speed the reaction. Why?",["All active sites are already busy (Vmax)","The substrate inhibits the enzyme","The enzyme is denatured","The equilibrium has shifted"],"Saturation = zero order."],
[2,"Liver glucokinase has a much higher Km than brain hexokinase. Meaning?",["Glucokinase only works well when glucose is high (after meals)","Glucokinase is always faster","Hexokinase can't work in fasting","Glucokinase binds glucose more tightly"],"High Km = low affinity: liver takes glucose only when it's abundant."],
[3,"On a Lineweaver–Burk plot, where do you read Vmax?",["1/Vmax at the y-intercept","−1/Vmax at the x-intercept","Vmax as the slope","Vmax at the top of the line"],"y = 1/Vmax; x = −1/Km."]
]);
Q(407, [
[0,"Why does enzyme speed fall sharply above ~45 °C?",["The protein denatures and loses its active site shape","Substrates evaporate","Molecules move too slowly","The equilibrium reverses"],"Rate rises with heat until denaturation."],
[1,"Ethanol is given in methanol poisoning. Why does it work?",["It competes for alcohol dehydrogenase, so less toxic formaldehyde forms","It destroys methanol directly","It's an irreversible inhibitor of the enzyme","It speeds methanol excretion in urine"],"Competitive: more 'substrate' outcompetes the other."],
[1,"A competitive inhibitor changes which kinetic value?",["Km rises; Vmax stays the same","Vmax falls; Km stays the same","Both fall","Neither changes"],"Excess substrate can still reach Vmax."],
[2,"Why do aspirin's effects on platelets last for days?",["It acetylates COX irreversibly and platelets can't make new enzyme","It's stored in fat and released slowly","It's a competitive inhibitor with high affinity","It binds albumin for a week"],"Irreversible covalent inhibition."],
[2,"Nerve gases kill by blocking which kind of enzyme?",["Serine enzymes such as acetylcholinesterase","–SH enzymes such as GAPDH","Heme enzymes such as cytochrome oxidase","Biotin enzymes such as carboxylases"],"Organophosphates bind the active-site serine."],
[3,"Salivary amylase works poorly in a chloride-free solution. Why?",["Cl⁻ is its activator","Cl⁻ is its substrate","Cl⁻ keeps the pH at 2","Cl⁻ is a competitive inhibitor"],"Anion activation."]
]);
Q(408, [
[0,"Why is pyruvate dehydrogenase a multienzyme complex rather than free enzymes?",["Intermediates are passed hand to hand without being lost","Each enzyme alone would be too fast","Complexes don't need cofactors","It lets the enzymes work in the nucleus"],"Substrate channelling."],
[1,"Which enzyme in a pathway is usually regulated?",["The rate-limiting step at the start or a branch point","The last enzyme of the pathway","Every enzyme equally","The fastest enzyme"],"Control the slowest, committed step."],
[1,"CTP inhibits aspartate transcarbamoylase, the first enzyme of its own pathway. This is…",["Feedback inhibition","Feed-forward activation","Induction","Covalent modification"],"End product slows the first step."],
[2,"Phenobarbital speeds the breakdown of other drugs after a few days. Why the delay?",["It induces more P450 gene expression, which takes time","It is a slow competitive activator","It must first be phosphorylated","It works only after degradation of P450"],"Changing enzyme amount = slow control."],
[3,"Glucagon makes glycogen phosphorylase active and glycogen synthase inactive at once. How?",["Phosphorylation via PKA turns one on and the other off","It binds allosterically to both","It induces one gene and represses the other","It cuts both zymogens"],"Covalent modification, reciprocal effects."],
[3,"Allosteric enzymes give an S-shaped curve. Why?",["Binding at one subunit changes the others (cooperativity)","They have no active site","They're always zymogens","They follow first-order kinetics only"],"Sigmoid = cooperative oligomers."]
]);
Q(409, [
[0,"Why does a rise in a 'non-functional' plasma enzyme suggest disease?",["It has no job in blood, so it must have leaked from damaged cells","It shows the liver is making more","It means the kidney stopped excreting enzymes","It's a sign of good tissue health"],"Cellular enzymes leak when cells die."],
[0,"Clotting factors fall in liver failure. Why?",["They're functional plasma enzymes made by the liver","They leak out of damaged liver cells","The kidney destroys them faster","Bile carries them out"],"Functional enzymes fall when synthesis fails."],
[1,"ALT is 100× normal with jaundice. Most likely?",["Acute viral hepatitis","Myocardial infarction","Acute pancreatitis","Prostate cancer"],"ALT is the most liver-specific transaminase."],
[1,"Raised ALP with normal ALT and jaundice suggests…",["Cholestasis / bile duct obstruction","Acute hepatitis","Haemolysis","Heart attack"],"ALP rises with blocked bile flow."],
[2,"A patient 2 days after chest pain has normal CK but high LDH1 > LDH2. Interpretation?",["MI a few days ago: CK has normalised, LDH stays up","Acute MI within the last hour","No heart damage","Skeletal muscle injury"],"CK normal by 2–3 days; LDH stays 7–10 days."]
]);
Q(410, [
[0,"What makes an inborn enzymopathy a 'molecular disease'?",["A gene mutation changes the enzyme protein","A virus damages the enzyme","A vitamin is missing in the diet","The enzyme is made in the wrong organ"],"Inborn error = mutated enzyme structure."],
[1,"In Lesch–Nyhan, purine synthesis runs wild. Why?",["No HGPRT → low IMP/GMP → feedback brake on synthesis is lost","Too much HGPRT makes extra purines","Xanthine oxidase is missing","Uric acid activates PRPP synthetase"],"Loss of feedback upstream."],
[2,"Why do galactosaemia babies spill galactose into urine?",["Substrate piles up before the blocked step and leaks out","The kidney actively secretes galactose","Galactose is made from glucose in the kidney","Galactose blocks reabsorption of glucose"],"Accumulation before the block."],
[2,"Why do large molecules in Pompe or Gaucher get stuck in lysosomes?",["The lysosomal enzyme that digests them is missing","Lysosomes can't fuse with endosomes","They're too small to leave","The Golgi makes too much of them"],"Storage diseases."],
[3,"A gout patient has a PRPP synthetase that ignores feedback. Effect?",["Purine synthesis overproduces → excess uric acid","Purine synthesis stops → low uric acid","Pyrimidines pile up","No effect on uric acid"],"Overactive enzyme → overproduction."]
]);
Q(411, [
[0,"Why do alcoholics get Wernicke–Korsakoff and beriberi?",["Low thiamine → no TPP → brain and heart can't burn glucose properly","Alcohol destroys vitamin C","Alcohol blocks folate in red cells","Low niacin causes heart failure"],"TPP is needed by PDH and α-KGDH."],
[1,"Which vitamin can the body partly make from tryptophan?",["Niacin (B3)","Riboflavin (B2)","Thiamine (B1)","Pantothenate (B5)"],"60 mg Trp → 1 mg niacin; Hartnup/carcinoid → pellagra."],
[1,"Dermatitis, diarrhoea, dementia. Which coenzyme is low?",["NAD⁺","FAD","TPP","Coenzyme A"],"Pellagra = niacin (NAD⁺) deficiency."],
[2,"Why does isoniazid treatment cause seizures without B6 supplements?",["PLP is needed to make GABA (glutamate decarboxylase)","B6 is needed for myelin only","PLP is the cofactor of acetylcholinesterase","B6 deficiency blocks the respiratory chain"],"Low PLP → low GABA → convulsions."],
[2,"Raw egg whites cause dermatitis and hair loss over months. Why?",["Avidin binds biotin, stopping carboxylases","Egg white blocks B12 absorption","Egg white destroys vitamin C","Egg protein binds thiamine"],"Biotin = CO₂ carrier for carboxylases."],
[3,"Why does B12 deficiency cause nerve damage but folate deficiency doesn't?",["Methylmalonyl-CoA mutase also needs B12; folate isn't involved","Folate repairs nerves directly","B12 is part of myelin protein","Folate deficiency affects only the liver"],"Both cause megaloblastic anaemia; only B12 adds demyelination."],
[3,"Why does pernicious anaemia occur even with a B12-rich diet?",["No intrinsic factor from the stomach, so B12 isn't absorbed","The liver destroys B12","B12 is lost in urine","The gut bacteria eat all the B12"],"Absorption needs intrinsic factor in the ileum."],
[4,"Why do scurvy patients have bleeding gums?",["Without vitamin C, collagen can't be hydroxylated and cross-linked","Vitamin C is a clotting factor","Vitamin C makes platelets","Low vitamin C destroys haemoglobin"],"Prolyl/lysyl hydroxylases need ascorbate."]
]);
Q(412, [
[0,"Why does vitamin A deficiency first cause night blindness?",["Rhodopsin in rods needs 11-cis-retinal for dim-light vision","Cones stop working first","Retinoic acid blocks the optic nerve","Vitamin A is needed for the cornea only"],"Rods = dim light; rhodopsin = opsin + 11-cis-retinal."],
[0,"Why can vitamin A cause toxicity but vitamin C rarely does?",["A is fat-soluble and stored in the liver; C is excreted in urine","A is made by the body too","C is never absorbed","A breaks down into toxic C"],"Fat-soluble vitamins accumulate."],
[1,"A patient with chronic kidney failure develops weak bones despite sunlight. Why?",["The kidney can't add the 1α-OH to make calcitriol","The skin can't make vitamin D3","The liver can't store vitamin D","PTH destroys vitamin D"],"Kidney 1α-hydroxylase makes the active form."],
[2,"How does vitamin E protect membranes?",["It stops lipid peroxidation chain reactions by donating H","It makes membranes more rigid","It pumps oxidants out of the cell","It repairs damaged DNA"],"Recharged by vitamin C."],
[3,"Why does warfarin take days to work?",["Existing γ-carboxylated factors must be used up first","It must be activated by the liver for a week","It slowly destroys platelets","It needs to accumulate in bone"],"It blocks VKOR, so new factors lack Gla."],
[3,"Why do newborns get a vitamin K injection?",["Little K crosses the placenta and the gut has no bacteria yet","Breast milk destroys vitamin K","Newborns can't absorb fat","Their liver doesn't make clotting factors at all"],"Prevents haemorrhagic disease of the newborn."]
]);
Q(413, [
[0,"Why does the body burn fuel in many small steps?",["To capture energy as ATP instead of losing it all as heat","Because oxygen can't reach the cell at once","Because enzymes only work slowly","To make more CO₂"],"Stepwise oxidation lets energy be trapped."],
[0,"Which is true of anabolism?",["It's reductive and spends ATP and NADPH","It's oxidative and makes ATP","It breaks polymers into monomers","It produces urea"],"Building = reductive, endergonic."],
[1,"A reaction has ΔG°' slightly positive yet runs in cells. How?",["Products are removed, so the real ΔG becomes negative","Enzymes reverse the sign of ΔG","Cells are at equilibrium","Entropy decreases in cells"],"Real ΔG depends on concentrations; steady state."],
[2,"Why is ATP the cell's main 'coin' and not PEP?",["ATP's energy sits in the middle, so it can be charged and spent","ATP has the highest energy of all","PEP doesn't exist in cells","ATP breaks down spontaneously, PEP doesn't"],"Middle position + kinetic stability."],
[2,"How can an uphill (endergonic) reaction happen in cells?",["By coupling it to a bigger downhill reaction like ATP hydrolysis","By raising body temperature","By adding more enzyme","By lowering entropy"],"Total ΔG must be negative."]
]);
Q(414, [
[0,"In biology, removing 2 hydrogens from a molecule is…",["Oxidation","Reduction","Hydrolysis","Phosphorylation"],"Losing electrons (with H) = oxidation."],
[1,"Why are dehydrogenases more useful for energy than oxidases?",["They load H onto NAD⁺/FAD, which feed the respiratory chain to make ATP","They work without oxygen","They make H₂O₂","They don't need cofactors"],"Oxidases give H straight to O₂, no ATP."],
[2,"Electrons flow from NADH to O₂, not the reverse. Why?",["NADH has a lower (more negative) redox potential than O₂","O₂ has more electrons","NADH is larger","Enzymes block the reverse"],"Electrons flow from low to high E."],
[2,"Why does the cell use a chain of carriers instead of giving NADH's electrons straight to O₂?",["To release energy in small steps that can be captured as ATP","Because O₂ can't accept electrons","Because NADH can't move","To make more NADH"],"Staircase of couples."],
[3,"Which carrier passes only one electron at a time using iron?",["Cytochromes (Fe³⁺/Fe²⁺)","NAD⁺","Ubiquinone","Glutathione"],"Cytochromes and Fe–S are 1-electron carriers."]
]);
Q(415, [
[0,"Which ATP-making step does NOT need oxygen?",["Pyruvate kinase converting PEP to pyruvate","ATP synthase","Complex IV","Complex I"],"Substrate-level phosphorylation."],
[1,"Why does succinate give less ATP than NADH?",["Its electrons enter at complex II, which doesn't pump protons","Succinate has fewer electrons","It enters at complex IV","It bypasses ubiquinone"],"FADH₂ skips complex I's pumping."],
[1,"Cyanide kills quickly. Where does it act?",["Complex IV (cytochrome c oxidase)","Complex I","ATP synthase","Pyruvate dehydrogenase"],"No electron flow to O₂ → no ATP."],
[2,"What actually drives ATP synthase to make ATP?",["Protons flowing back through it down their gradient","Electrons passing through it","Direct transfer of phosphate from NADH","Oxygen binding to it"],"Chemiosmotic theory."],
[3,"Dinitrophenol was once a diet pill. Why did it cause fatal fever?",["It uncouples: protons leak back, energy becomes heat, not ATP","It blocks complex I","It inhibits ATP synthase","It speeds glycolysis only"],"Uncouplers: respiration ↑, ATP ↓, heat ↑."],
[3,"Why does the respiratory chain slow down at rest?",["Little ADP is available (respiratory control)","Oxygen runs out","NADH is destroyed","The membrane becomes leaky"],"No ADP, no flow."]
]);
Q(416, [
[0,"What makes 'free oxidation' different?",["It isn't coupled to ATP synthesis; energy becomes heat or modifies molecules","It needs no enzymes","It happens only in bacteria","It makes more ATP than OxPhos"],"~20% of O₂ use."],
[1,"How does brown fat make heat?",["Thermogenin lets protons leak back without ATP synthase","It shivers","It burns ATP in muscles","It stores more fat"],"UCP1 uncouples."],
[2,"Allopurinol treats gout. Which enzyme does it block?",["Xanthine oxidase","MAO","Amino acid oxidase","Diamine oxidase"],"Xanthine oxidase makes uric acid."],
[3,"A patient on phenobarbital needs more warfarin. Why?",["Phenobarbital induces P450, which breaks warfarin down faster","Phenobarbital blocks vitamin K","Warfarin binds phenobarbital","Phenobarbital destroys albumin"],"Enzyme induction → drug interaction."],
[3,"Why can P450 make smoke more dangerous?",["It turns hydrocarbons into reactive epoxides that bind DNA","It makes smoke water-soluble","It stops lung repair","It converts nicotine into CO"],"Activation of carcinogens."]
]);
Q(417, [
[0,"Why is the hydroxyl radical the most dangerous ROS?",["It's extremely reactive and no enzyme removes it","It lasts for days","It's made in large amounts by SOD","It can cross only one membrane"],"Prevention (locking up iron) is the main defence."],
[0,"Why does free iron make oxidative damage worse?",["Fe²⁺ turns H₂O₂ into hydroxyl radical (Fenton)","Iron removes antioxidants","Iron blocks catalase","Iron makes superoxide directly from water"],"Fenton reaction."],
[1,"A child has repeated serious bacterial infections and NADPH oxidase is missing. Why?",["Phagocytes can't make the respiratory burst to kill bacteria","Antibodies aren't made","Bacteria grow faster with NADPH","White cells can't leave the blood"],"Chronic granulomatous disease."],
[2,"Which marker shows lipid peroxidation?",["Malondialdehyde (MDA)","8-OH-dG","Carbonyl proteins","Uric acid"],"8-OH-dG = DNA damage."],
[3,"Why do G6PD-deficient people haemolyse after fava beans?",["Low NADPH → glutathione can't be recharged → red cells can't remove oxidants","Fava beans destroy G6PD","Fava beans block catalase","Fava beans contain iron"],"PPP is the RBC's only NADPH source."],
[3,"Which enzyme needs selenium?",["Glutathione peroxidase","Catalase","SOD2","Glutathione reductase"],"Se-GPx removes H₂O₂ using GSH."],
[4,"How does sildenafil prolong vasodilation?",["It blocks PDE5 so cGMP isn't broken down","It releases NO directly","It activates NO synthase","It blocks guanylate cyclase"],"NO → cGMP → relaxation."]
]);
Q(501, [
[0,"Catabolic pathways are described as 'converging'. Meaning?",["Many fuels end up as a few common products like acetyl-CoA","Each fuel has its own end product","They build many products from one","They only happen in the nucleus"],"Catabolism converges, anabolism diverges."],
[1,"Why aren't building and breaking pathways exact reverses?",["Irreversible steps use different enzymes so each can be controlled","Building is faster","Breaking needs no enzymes","They happen in the same compartment"],"Separate regulation."],
[2,"Why does the urea cycle need transporters?",["It runs in two compartments (mitochondria and cytosol)","It happens outside the cell","It needs no enzymes","Urea must enter the nucleus"],"Two-compartment pathways need shuttles."],
[3,"Insulin vs glucagon on metabolism:",["Insulin = build and store; glucagon = break down and release","Both make glucose","Insulin breaks glycogen; glucagon stores it","Both stimulate fat breakdown"],"Fed vs fasting signals."]
]);
Q(502, [
[0,"Why is the TCA cycle called amphibolic?",["It breaks fuels down and also supplies building blocks","It works in two directions at once","It only builds molecules","It makes amphipathic lipids"],"Citrate → fat, α-KG → amino acids, etc."],
[1,"Which steps release CO₂ in the TCA cycle?",["Isocitrate DH and α-ketoglutarate DH","Citrate synthase and aconitase","Fumarase and malate DH","Succinate DH and fumarase"],"6C → 5C → 4C."],
[1,"Malonate blocks succinate dehydrogenase. What piles up?",["Succinate","Citrate","Malate","Oxaloacetate"],"Substrate before the block accumulates."],
[2,"How much ATP does one acetyl-CoA give through the cycle (lecture values)?",["12","2","38","24"],"3 NADH×3 + FADH₂×2 + GTP = 12."],
[3,"Why does the cycle slow when ATP and NADH are high?",["They inhibit the key enzymes, e.g. isocitrate DH","They destroy oxaloacetate","They block acetyl-CoA formation only","They uncouple the mitochondria"],"Energy-rich signals = brake."],
[3,"Why is pyruvate carboxylase called anaplerotic?",["It refills oxaloacetate when cycle intermediates are drained","It removes excess oxaloacetate","It burns pyruvate to CO₂","It makes acetyl-CoA"],"Anaplerosis = filling up."]
]);
Q(503, [
[0,"What happens to dietary fibre?",["Gut bacteria ferment it into short-chain fatty acids","It's digested by pancreatic amylase","It's absorbed as glucose in the ileum","It's stored as glycogen"],"β-bonds resist our enzymes."],
[1,"Why does salivary amylase stop working in the stomach?",["Stomach acid inactivates it","Pepsin is its competitive inhibitor","There's no starch in the stomach","It needs bile to work"],"pH too low."],
[2,"Why can fructose enter gut cells even when sodium transport is blocked?",["It uses GLUT5 (facilitated), not SGLT1","It diffuses through the bilayer","It's absorbed as sucrose","It enters by endocytosis"],"Glucose/galactose need Na⁺ (SGLT1)."],
[2,"Why does glucose-6-phosphate stay trapped inside cells?",["The charged phosphate can't pass the membrane or GLUT carriers","It immediately becomes glycogen","It binds albumin","Cells lack GLUT2"],"Phosphorylation traps glucose."],
[3,"Why does milk cause diarrhoea in lactase deficiency?",["Undigested lactose pulls water into the gut and bacteria ferment it","Lactose damages the gut wall","Lactase deficiency blocks fat absorption","Milk proteins are toxic"],"Osmotic diarrhoea + gas."]
]);
Q(504, [
[0,"Why is PFK-1 the main control point of glycolysis?",["It's the first committed, irreversible step unique to glycolysis","It's the last step","It makes the most ATP","It's the only enzyme needing ATP"],"F6P → F1,6BP commits glucose to glycolysis."],
[0,"Why do red blood cells depend on glycolysis?",["They have no mitochondria","They have no glucose transporters","They can't use oxygen at all","They store no glycogen"],"Only anaerobic ATP source."],
[1,"How many net ATP does glycolysis make per glucose?",["2","4","38","0"],"4 made − 2 invested."],
[2,"Why do sprinting muscles make lactate?",["LDH regenerates NAD⁺ so glycolysis can continue without oxygen","Lactate is a better fuel than pyruvate","Pyruvate is toxic","Lactate stores more ATP"],"NAD⁺ is needed by GAPDH."],
[2,"A thiamine-deficient patient has high blood lactate. Why?",["PDH needs TPP, so pyruvate becomes lactate instead of acetyl-CoA","Thiamine blocks LDH","Thiamine is needed for glycolysis","Lactate can't be excreted"],"PDH cofactors: TPP, lipoate, CoA, FAD, NAD⁺."],
[3,"Why does cytosolic NADH give fewer ATP in brain than in heart?",["Brain uses the glycerol-phosphate shuttle (FAD); heart uses malate–aspartate (NADH)","Brain has no mitochondria","Heart makes more NADH","Brain lacks complex IV"],"36 vs 38 ATP."]
]);
Q(505, [
[0,"What does the pentose phosphate pathway make instead of ATP?",["NADPH and ribose-5-phosphate","NADH and pyruvate","FADH₂ and acetyl-CoA","GTP and lactate"],"For building and defence."],
[1,"Which part of the PPP is irreversible?",["The oxidative phase that makes NADPH and CO₂","The non-oxidative carbon swaps","Transketolase steps","The isomerase step"],"G6PD + 6PGD."],
[2,"A cell needs lots of NADPH but no ribose. What happens to the 5-carbon sugars?",["Transketolase/transaldolase convert them back to glycolysis intermediates","They're excreted","They become glycogen","They're used to make DNA anyway"],"Reversible non-oxidative phase."],
[2,"Which vitamin does transketolase need?",["Thiamine (TPP)","Biotin","B12","Vitamin C"],"Used to test B1 status in red cells."],
[3,"Why are fat-making tissues rich in PPP activity?",["Fatty acid synthesis needs lots of NADPH","They need ribose to store fat","PPP makes glycerol","PPP makes ATP for fat storage"],"14 NADPH per palmitate."]
]);
Q(506, [
[0,"Why can large amounts of fructose lead to fatty liver?",["It enters glycolysis below PFK-1, skipping its control","It inhibits β-oxidation directly","It's converted straight into cholesterol","It blocks VLDL secretion"],"Unregulated flow → acetyl-CoA → fat."],
[1,"Why does fruit cause hypoglycaemia in hereditary fructose intolerance?",["Fructose-1-P traps phosphate, ATP falls, liver can't release glucose","Fructose blocks insulin release","Fructose is converted to galactose","The kidney loses glucose"],"Aldolase B deficiency."],
[1,"Which fructose defect is harmless?",["Fructokinase deficiency (essential fructosuria)","Aldolase B deficiency","GALT deficiency","Galactokinase deficiency"],"Fructose just leaves in urine."],
[2,"How does galactose become glucose-1-phosphate?",["GALT swaps it with UDP-glucose","Galactokinase converts it directly","It's oxidised in the PPP","Aldolase B splits it"],"Then the epimerase recycles UDP-galactose."],
[3,"Why must milk be stopped immediately in classic galactosaemia?",["Galactose-1-P and galactitol damage liver, brain and lens","Milk proteins cause allergy","Lactose blocks insulin","Galactose becomes uric acid"],"GALT deficiency."]
]);
Q(507, [
[0,"Why can't even-chain fatty acids make net glucose?",["Acetyl-CoA can't become pyruvate because PDH is irreversible","Fatty acids can't enter the liver","They are all burned to CO₂ in muscle","They make only ketones in the brain"],"Only glycerol and odd-chain parts can."],
[1,"Why can't muscle release glucose into blood?",["It lacks glucose-6-phosphatase","It lacks glycogen","It lacks hexokinase","It lacks GLUT4"],"Only liver and kidney have it."],
[1,"Which bypass needs biotin?",["Pyruvate carboxylase (pyruvate → oxaloacetate)","PEPCK","Fructose-1,6-bisphosphatase","Glucose-6-phosphatase"],"Carboxylases use biotin."],
[2,"What is the Cori cycle?",["Muscle lactate goes to the liver, becomes glucose, returns to muscle","Liver glycogen is broken in muscle","Alanine carries nitrogen to the kidney","Ketones cycle between liver and brain"],"Lactate recycling."],
[3,"Why does heavy drinking on an empty stomach cause hypoglycaemia?",["Ethanol raises NADH, blocking gluconeogenesis","Alcohol destroys glycogen synthase","Alcohol activates insulin release","Alcohol blocks glucose absorption"],"Lactate and pyruvate get trapped."],
[3,"How does glucagon switch the liver to gluconeogenesis?",["It lowers fructose-2,6-bisphosphate","It raises fructose-2,6-bisphosphate","It activates PFK-1","It blocks pyruvate carboxylase"],"Low F2,6BP: PFK-1 off, F1,6-BPase on."]
]);
Q(508, [
[0,"Why is glycogen so highly branched?",["Many ends let enzymes add or remove glucose quickly","Branches make it water-insoluble","Branches stop it being digested","Branches store more water"],"Fast storage and release."],
[1,"What is the activated form of glucose used to build glycogen?",["UDP-glucose","Glucose-6-phosphate","Glucose-1,6-bisphosphate","ATP-glucose"],"UTP activates glucose-1-P."],
[2,"Phosphorylase stops 4 residues from a branch. What finishes the job?",["Debranching enzyme (transferase + α-1,6-glucosidase)","Branching enzyme","Glycogen synthase","Glucose-6-phosphatase"],"Releases one free glucose at each branch."],
[3,"Adrenaline in muscle switches on glycogen breakdown how?",["cAMP → PKA → phosphorylase kinase → phosphorylase a","Insulin → phosphatase → phosphorylase","It binds glycogen directly","It induces the phosphorylase gene"],"Covalent cascade."],
[4,"A child has severe fasting hypoglycaemia, big liver, lactic acidosis. Which defect?",["Glucose-6-phosphatase (von Gierke)","Muscle phosphorylase (McArdle)","Lysosomal α-glucosidase (Pompe)","Branching enzyme (Andersen)"],"Liver can't release free glucose."],
[4,"Muscle cramps and dark urine after exercise, normal fasting glucose. Defect?",["Muscle glycogen phosphorylase (McArdle)","Glucose-6-phosphatase","Liver phosphorylase","Debranching enzyme"],"Muscle can't use its glycogen."]
]);
Q(509, [
[0,"Why is insulin deficiency so dangerous compared with lack of one raising hormone?",["Insulin is the only hormone that lowers blood glucose","Insulin also raises glucose","Glucagon can lower glucose too","Cortisol lowers glucose when insulin is missing"],"Many backups raise it, only one lowers it."],
[1,"After a meal, how does muscle take up more glucose?",["Insulin moves GLUT4 to the membrane","Glucagon opens GLUT2","SGLT1 is induced","Glucose diffuses freely"],"GLUT4 is insulin-dependent."],
[2,"After ~24 h of fasting, where does blood glucose mainly come from?",["Gluconeogenesis from amino acids, lactate, glycerol","Liver glycogen","Muscle glycogen","Fatty acids directly"],"Liver glycogen is exhausted by then."],
[2,"How does starvation spare muscle after a few days?",["The brain switches to ketone bodies, needing less glucose","Muscle stops breaking protein","Insulin rises","The liver makes glucose from fat"],"Less gluconeogenesis needed."],
[3,"Working muscle takes up glucose even without insulin. How?",["Contraction itself moves GLUT4 to the membrane","Muscle uses GLUT2","Glucose enters with Na⁺","Adrenaline opens GLUT5"],"Insulin-independent uptake."]
]);
Q(510, [
[0,"Type 1 vs type 2 diabetes:",["Type 1 = β-cells destroyed (no insulin); type 2 = insulin resistance","Type 1 = obesity; type 2 = autoimmune","Both are lack of glucagon","Type 2 always causes ketoacidosis"],"Absolute vs relative deficiency."],
[1,"Why does diabetes cause polyuria?",["Glucose above the renal threshold spills into urine, dragging water","Insulin is a diuretic","High glucose damages ADH","Ketones block water reabsorption"],"Osmotic diuresis."],
[1,"What does HbA1c measure?",["Glucose stuck to haemoglobin, showing ~3-month average","Today's fasting glucose","Insulin level","Ketone level"],"Non-enzymatic glycation."],
[2,"Why do untreated type 1 diabetics produce ketones?",["No insulin → lipolysis floods the liver with fatty acids → excess acetyl-CoA","Insulin itself is converted into ketones","Glucose becomes acetone","The brain releases ketones"],"Ketoacidosis, Kussmaul breathing."],
[3,"Why do untreated diabetics lose weight despite eating?",["Muscle protein and fat are broken down for fuel and gluconeogenesis","They can't absorb food","Glucose is converted to urea","Insulin destroys fat"],"Negative nitrogen balance."]
]);
Q(701, [
[0,"Why is replication called semiconservative?",["Each new DNA has one old and one new strand","Half the genes are copied","Only one strand is copied","The old DNA is destroyed"],"Meselson–Stahl."],
[1,"Why is the lagging strand made in Okazaki fragments?",["Polymerase builds only 5'→3', so on that strand it works backwards in pieces","The template is damaged there","Primase can't reach it","It's copied by RNA polymerase"],"Ligase joins them."],
[1,"Why does DNA polymerase need a primer?",["It can only add to an existing 3'-OH","It can't read DNA","It needs RNA as a template","Primers provide energy"],"Primase lays RNA primers."],
[2,"Why do cancer cells divide almost endlessly without their chromosomes shrinking?",["They reactivate telomerase","They stop replication","They lack proofreading","They use RNA instead of DNA"],"Telomerase extends ends."],
[3,"Xeroderma pigmentosum patients get skin cancer from sunlight. Which repair fails?",["Nucleotide excision repair (thymine dimers)","Mismatch repair","Base excision repair","Homologous recombination"],"UV damage needs NER."],
[3,"Lynch syndrome (hereditary colon cancer) is a defect in…",["Mismatch repair (MSH2, MLH1)","BRCA1/2 recombination","Telomerase","DNA ligase"],"Copying errors aren't fixed."]
]);
Q(702, [
[0,"How does RNA polymerase differ from DNA polymerase?",["It needs no primer","It builds 3'→5'","It uses dNTPs","It proofreads strongly"],"Starts de novo at promoters."],
[0,"Death-cap mushroom poisoning stops mRNA production. Which enzyme?",["RNA polymerase II","RNA polymerase I","RNA polymerase III","DNA polymerase δ"],"α-Amanitin."],
[1,"What does the 5' cap do?",["Protects mRNA and helps the ribosome bind","Marks the stop codon","Removes introns","Adds the poly-A tail"],"7-methylguanosine."],
[1,"How can one gene make several different proteins?",["Alternative splicing joins exons in different combinations","Each codon has two meanings","Ribosomes skip random codons","The cap changes the reading frame"],"Spliceosome choices."],
[2,"Which antibiotic blocks bacterial RNA polymerase?",["Rifampicin","Tetracycline","Actinomycin D","Chloramphenicol"],"Used for TB."]
]);
Q(703, [
[0,"The code is 'degenerate'. Meaning?",["Several codons code for the same amino acid","One codon codes for several amino acids","Codons overlap","It differs between species"],"Protects against some mutations."],
[0,"Who really 'translates' the code?",["Aminoacyl-tRNA synthetases loading the right amino acid","The ribosome","mRNA","Release factors"],"They match amino acid to tRNA."],
[1,"What forms the peptide bond in the ribosome?",["Peptidyl transferase, an rRNA ribozyme","EF-2","An aminoacyl-tRNA synthetase","Release factor"],"RNA catalysis."],
[2,"A protein with a signal peptide is made where?",["On the rough ER, then through the Golgi","On free cytosolic ribosomes only","In the nucleus","In mitochondria"],"Secreted/membrane proteins."],
[2,"Which modification needs vitamin C?",["Hydroxylation of proline and lysine in collagen","γ-Carboxylation of clotting factors","Glycosylation","Phosphorylation"],"Vitamin K → γ-carboxylation."],
[3,"Diphtheria toxin kills cells by…",["ADP-ribosylating eEF-2, stopping translation","Blocking the 30S subunit","Inhibiting RNA polymerase II","Cutting rRNA"],"Eukaryotic elongation factor."]
]);
Q(704, [
[0,"When are lac operon genes turned on most?",["Lactose present and glucose low","Glucose high, no lactose","Both high","Neither present"],"Repressor removed + cAMP–CAP active."],
[1,"Histone acetylation does what to genes?",["Loosens chromatin so genes can be read","Locks genes off","Destroys DNA","Methylates CpG islands"],"HATs on, HDACs off."],
[1,"How can cancer silence a tumour suppressor without mutating it?",["Methylating its promoter CpG islands","Acetylating its histones","Adding a poly-A tail","Alternative splicing"],"Epigenetic silencing."],
[2,"How does iron regulate ferritin production?",["Through IRE–IRP binding on the mRNA, controlling translation","By methylating the ferritin gene","By splicing ferritin mRNA","By binding the promoter"],"Translational control."]
]);
Q(705, [
[0,"Histamine from mast cells acting on nearby vessels is which signalling?",["Paracrine","Endocrine","Autocrine","Juxtacrine"],"Neighbour cells."],
[1,"Why does cortisol act on an intracellular receptor?",["It's lipophilic and crosses the membrane","It's too large to bind the membrane","It's a peptide","It's water-soluble"],"Steroids enter cells."],
[2,"How can a tiny amount of adrenaline release lots of glucose?",["Each step of the cascade activates many of the next (amplification)","Adrenaline is converted to glucose","It binds all cells equally","It's very long-lived"],"Second messengers amplify."],
[2,"How is a GPCR signal switched off?",["Gα hydrolyses its GTP and PDE destroys cAMP","The hormone stays bound forever","The receptor makes more GTP","Insulin removes the receptor"],"Several off switches."],
[3,"Why do steroid hormones act slowly but last long?",["They change gene transcription","They open ion channels","They're degraded slowly in blood","They act through cAMP"],"Hormone response elements."]
]);
Q(706, [
[0,"Which receptor gives the fastest response?",["Ligand-gated ion channel (e.g. nicotinic ACh)","GPCR","Tyrosine kinase receptor","Nuclear receptor"],"Opens in milliseconds."],
[1,"Cholera toxin causes massive watery diarrhoea. How?",["It locks Gs on, so cAMP stays high in gut cells","It blocks Gi","It destroys cAMP","It blocks chloride channels"],"Constant secretion."],
[2,"Why does caffeine increase cAMP effects?",["It inhibits phosphodiesterase","It activates adenylate cyclase","It is cAMP","It activates Gs"],"Less cAMP breakdown."],
[3,"Phospholipase C splits PIP₂ into what?",["IP₃ (releases Ca²⁺) and DAG (activates PKC)","cAMP and cGMP","Arachidonic acid and choline","Ceramide and sphingosine"],"Gq pathway."],
[3,"Ceramide signals mostly lead to…",["Stress responses and apoptosis","Cell survival and migration","Glucose uptake","Vasodilation"],"S1P is the survival signal."]
]);
Q(707, [
[0,"What happens first when a growth factor binds its tyrosine kinase receptor?",["Receptors pair up and phosphorylate each other","cAMP rises","Ca²⁺ is released from the ER","The receptor enters the nucleus"],"Dimerisation + autophosphorylation."],
[1,"How does insulin get GLUT4 to the membrane?",["Receptor → IRS → PI3K → Akt","Gs → cAMP → PKA","JAK → STAT","Ras → MAPK only"],"Akt drives translocation."],
[1,"Why are Ras mutations common in cancer?",["Ras stuck 'on' keeps sending 'divide' signals","Ras blocks DNA repair","Ras destroys p53","Ras stops apoptosis directly"],"Growth signal never stops."],
[2,"Erythropoietin's receptor has no kinase. How does it signal?",["It recruits JAK, which activates STAT","Through cAMP","Through IP₃","It's a nuclear receptor"],"Cytokine receptors borrow JAK."]
]);
Q(708, [
[0,"What determines which cells respond to a hormone?",["Whether the cell has the right receptor","Distance from the gland","Cell size","Blood flow only"],"Target cells."],
[1,"Long-term cortisol tablets shrink the adrenal glands. Why?",["Negative feedback suppresses CRH and ACTH","Cortisol destroys adrenal cells","Tablets block cholesterol uptake","The kidney removes ACTH"],"No ACTH → atrophy."],
[1,"Which is a positive-feedback example?",["Estradiol triggering the LH surge before ovulation","Cortisol inhibiting ACTH","T4 inhibiting TSH","Insulin lowering glucose"],"Rare in endocrinology."],
[2,"Why aren't steroid hormones stored in granules?",["They're lipophilic and diffuse out as soon as they're made","They're too large","They're made only on demand by the liver","They're stored in fat cells"],"Control is at synthesis."],
[2,"Catecholamines are made from which amino acid?",["Tyrosine","Tryptophan","Histidine","Glutamate"],"Tyr → DOPA → dopamine → NA → A."]
]);
Q(709, [
[0,"How do hypothalamic hormones reach the anterior pituitary?",["Through the hypophyseal portal blood vessels","Down nerve axons","Through the CSF","Directly via general circulation"],"Posterior pituitary uses axons."],
[0,"Which hypothalamic signal mainly inhibits prolactin?",["Dopamine","TRH","GnRH","CRH"],"Dopamine antagonists raise prolactin."],
[1,"Why does Cushing's disease (excess ACTH) darken the skin?",["POMC also gives MSH","ACTH destroys melanocytes","Cortisol is brown","ACTH blocks tyrosinase"],"POMC → ACTH, MSH, β-endorphin."],
[1,"Why do hCG and LH have similar effects?",["They share the same α-subunit and similar β-subunits","They're the same molecule","Both are steroids","Both act on nuclear receptors"],"Glycoprotein hormone family."],
[2,"An adult's hands and jaw grow, with high IGF-1. Diagnosis?",["Acromegaly (excess GH)","Gigantism","Cushing's","Prolactinoma"],"Adults: acromegaly; children: gigantism."]
]);
Q(710, [
[0,"Why does iodine deficiency enlarge the thyroid (goitre)?",["Low T4/T3 → more TSH → gland grows","Iodine blocks TSH receptors","TSH falls","T3 is made without iodine"],"Feedback drive."],
[0,"Which form is the active thyroid hormone in tissues?",["T3, made from T4 by deiodinases","T4","Reverse T3","Thyroglobulin"],"T4 is mostly a prohormone."],
[1,"Why do hyperthyroid patients feel hot and lose weight?",["T3 raises basal metabolic rate and Na⁺/K⁺-ATPase activity","T3 blocks fat storage only","T3 lowers heart rate","T3 inhibits appetite"],"More O₂ use and heat."],
[1,"Why does hypothyroidism raise blood cholesterol?",["Fewer LDL receptors are made","More cholesterol is absorbed","Bile acids increase","HDL falls to zero"],"T3 induces LDL receptors."],
[2,"How does PTH raise blood calcium?",["Bone resorption, kidney Ca²⁺ reabsorption and more calcitriol","It stops calcium excretion in stool only","It makes the gut absorb calcium directly","It activates calcitonin"],"Also phosphaturia."],
[2,"After thyroid surgery, a patient gets tingling and muscle spasms. Why?",["Parathyroids damaged → low PTH → low Ca²⁺ → tetany","Too much calcitonin","Too much T4","Low potassium"],"Hypoparathyroidism."]
]);
Q(711, [
[0,"Which adrenal zone makes aldosterone, and what controls it most?",["Glomerulosa, by angiotensin II and K⁺","Fasciculata, by ACTH","Reticularis, by LH","Medulla, by sympathetic nerves"],"Salt, sugar, sex."],
[0,"What is the rate-limiting step of steroid synthesis?",["Cholesterol → pregnenolone by P450scc","Progesterone → cortisol","Cortisol → cortisone","Cholesterol esterification"],"StAR delivers cholesterol to it."],
[1,"Why do Cushing's patients get high blood glucose?",["Cortisol drives gluconeogenesis and opposes insulin","Cortisol destroys β-cells","Cortisol blocks glucose excretion","Cortisol is converted to glucose"],"Plus muscle breakdown."],
[1,"Addison's disease: low BP, high K⁺, dark skin. Why high K⁺?",["No aldosterone to make the kidney excrete K⁺","Cortisol normally pumps K⁺","ACTH carries K⁺","Insulin is missing"],"Mineralocorticoid deficiency."],
[1,"Congenital 21-hydroxylase deficiency causes virilisation. Why?",["Precursors are diverted to androgens","Cortisol turns into testosterone","Aldosterone becomes androgen","LH rises in the newborn"],"No cortisol → high ACTH → more androgens."],
[2,"Why does the adrenal medulla need the cortex around it?",["PNMT (noradrenaline → adrenaline) is induced by cortisol","The cortex makes adrenaline","The cortex supplies tyrosine","The medulla has no blood supply"],"Portal blood brings cortisol."]
]);
Q(712, [
[0,"Why does 5α-reductase deficiency cause underdeveloped male external genitalia?",["DHT (not testosterone) drives external genitalia","Testosterone can't be made","Estradiol rises","LH is absent"],"DHT is ~10× stronger at those tissues."],
[0,"Why do men need some aromatase?",["It makes estradiol from testosterone (e.g. for bone)","It makes testosterone","It makes DHT","It breaks down LH"],"Aromatase → estrogens."],
[1,"What triggers ovulation?",["High estradiol flips to positive feedback → LH surge","Falling progesterone","FSH alone","hCG from the embryo"],"Mid-cycle switch."],
[1,"Which hormone keeps the endometrium ready for pregnancy?",["Progesterone from the corpus luteum","FSH","Testosterone","Prolactin"],"Secretory phase."],
[2,"Why is gestational diabetes a risk in late pregnancy?",["Placental lactogen opposes insulin","hCG destroys β-cells","Estriol blocks GLUT4","The fetus makes glucagon"],"More glucose for the fetus."]
]);
Q(713, [
[0,"Where are ADH and oxytocin actually made?",["Hypothalamus (supraoptic and paraventricular nuclei)","Posterior pituitary","Anterior pituitary","Kidney"],"Posterior pituitary only stores them."],
[1,"How does ADH concentrate urine?",["V2 → cAMP → aquaporin-2 inserted in collecting ducts","V1 → vasodilation","It pumps sodium out","It blocks the loop of Henle"],"Water reabsorption."],
[1,"A patient passes huge volumes of dilute urine and is very thirsty; glucose is normal. Likely?",["Diabetes insipidus (ADH deficiency or resistance)","Diabetes mellitus","SIADH","Addison's"],"Insipidus = tasteless urine."],
[1,"SIADH causes which electrolyte problem?",["Hyponatraemia from water retention","Hypernatraemia","Hyperkalaemia","Hypercalcaemia"],"Too much water dilutes Na⁺."],
[2,"Why does labour keep intensifying once it starts?",["Positive feedback: stretch → oxytocin → stronger contractions","Negative feedback on oxytocin","Progesterone rises","ADH stimulates the uterus"],"Ferguson reflex."]
]);
Q(714, [
[0,"Why is C-peptide useful clinically?",["It's released 1:1 with the body's own insulin","It's the active part of insulin","It's made by α-cells","It's present in injected insulin"],"Distinguishes own vs injected insulin."],
[0,"How does a high glucose level make β-cells release insulin?",["More ATP closes K-ATP channels → depolarisation → Ca²⁺ in","Glucose binds the insulin receptor","Glucose opens Ca²⁺ channels directly","Glucagon stimulates them"],"Sulfonylureas close the same channels."],
[1,"Why does insulin lower blood potassium?",["It drives K⁺ into cells (Na⁺/K⁺-ATPase)","It increases K⁺ excretion in urine","It binds K⁺ in blood","It blocks K⁺ absorption"],"Used to treat hyperkalaemia."],
[1,"Glucagon acts mainly on which organ?",["Liver","Muscle","Adipose tissue","Brain"],"Muscle has no glucagon receptors."],
[2,"Low glucose with high insulin AND high C-peptide suggests…",["Insulinoma","Insulin overdose injection","Type 1 diabetes","Glucagonoma"],"Injected insulin has no C-peptide."],
[3,"Why does oral glucose release more insulin than IV glucose?",["Gut incretins (GLP-1, GIP) boost insulin release","IV glucose is destroyed","The liver blocks IV glucose","Oral glucose is absorbed faster"],"Incretin effect."]
]);
Q(715, [
[0,"How do proton pump inhibitors reduce stomach acid?",["They block the H⁺/K⁺-ATPase of parietal cells","They neutralise acid","They block gastrin release only","They inhibit pepsin"],"Final step of acid secretion."],
[0,"Why is trypsin activation the key step for pancreatic enzymes?",["Trypsin switches on all the other zymogens","Trypsin digests all fats","Trypsin makes bicarbonate","Trypsin is the only protease"],"Enteropeptidase → trypsin → cascade."],
[1,"Why are bile salts essential for fat digestion?",["They emulsify fat and form micelles for absorption","They are lipases","They digest proteins","They neutralise lipase"],"Bigger surface for lipase."],
[2,"A cystic fibrosis patient has fatty stools and night blindness. Why?",["Pancreatic insufficiency → fat and fat-soluble vitamin malabsorption","Lactase deficiency","Gluten damage","B12 deficiency"],"Steatorrhoea + vitamin A lack."],
[2,"Why do amylase and lipase rise in acute pancreatitis?",["Early trypsin activation digests the pancreas, enzymes leak into blood","The liver makes more","The kidney stops excreting them","Bile backflow produces them"],"Self-digestion."]
]);
Q(716, [
[0,"Which fluid compartment holds most body water?",["Intracellular (about two-thirds)","Plasma","Interstitial","Transcellular"],"ICF ≈ 2/3, ECF ≈ 1/3."],
[0,"Which ion mainly sets plasma osmolality?",["Na⁺","K⁺","Ca²⁺","Proteins"],"ECF's main cation."],
[1,"After blood loss, which system raises volume and pressure?",["RAAS: renin → angiotensin II → aldosterone","ANP","PTH","Calcitonin"],"Also ADH and thirst."],
[1,"ANP is released when atria are stretched. What does it do?",["Increases Na⁺ loss in urine and opens vessels","Retains sodium","Constricts vessels","Releases renin"],"Opposes RAAS."],
[2,"Why does severe liver disease cause oedema?",["Low albumin → low oncotic pressure → fluid leaks out","High ADH from the liver","High sodium from bile","Low renin"],"Albumin holds water in vessels."],
[2,"Why are both high and low potassium dangerous?",["Both disturb the resting membrane potential and heart rhythm","Both cause dehydration","Both block insulin","Both destroy red cells"],"Arrhythmias."]
]);
Q(717, [
[0,"What is the main role of K⁺ inside cells?",["Setting the resting membrane potential","Clotting","Bone mineral","Oxygen transport"],"Main ICF cation."],
[0,"Why does acidosis raise blood K⁺?",["H⁺ enters cells and K⁺ leaves in exchange","Acid destroys the kidney","Acid releases K⁺ from bone","Insulin rises in acidosis"],"Shift out of cells."],
[1,"Where is most body calcium?",["Bone, as hydroxyapatite (99%)","Plasma","Muscle","Liver"],"Only ionised plasma Ca²⁺ is active."],
[1,"FGF23 from bone lowers which mineral?",["Phosphate (and calcitriol)","Calcium","Sodium","Iron"],"Phosphaturic hormone."],
[2,"A patient with Menkes disease has weak, twisted hair and fragile vessels. Which enzyme fails?",["Lysyl oxidase (copper-dependent)","Glutathione peroxidase","Carbonic anhydrase","Xanthine oxidase"],"Collagen/elastin cross-links need Cu."],
[2,"Which trace element is in glutathione peroxidase and deiodinases?",["Selenium","Zinc","Iron","Manganese"],"Antioxidant and thyroid roles."]
]);
Q(718, [
[0,"Why is bicarbonate the most important blood buffer?",["Both parts are regulated: CO₂ by lungs, HCO₃⁻ by kidneys","It's the strongest acid","It's inside red cells only","It doesn't need enzymes"],"Open, adjustable system."],
[1,"Which organ corrects pH faster, and which more powerfully?",["Lungs faster (minutes); kidneys more powerful (days)","Kidneys faster; lungs more powerful","Liver for both","Both work equally fast"],"Ventilation vs HCO₃⁻ handling."],
[1,"How do kidneys excrete acid as ammonium?",["Glutaminase makes NH₃ that traps H⁺ as NH₄⁺","They secrete urea","They excrete bicarbonate","They break down ketones"],"Each NH₄⁺ makes new HCO₃⁻."],
[2,"A diabetic in ketoacidosis breathes deeply and fast. Why?",["Respiratory compensation: blowing off CO₂ raises pH","Lung infection","Low oxygen","High potassium"],"Kussmaul breathing."],
[2,"Repeated vomiting causes which disorder?",["Metabolic alkalosis","Metabolic acidosis","Respiratory acidosis","Respiratory alkalosis"],"Loss of stomach HCl."],
[2,"Panic attack hyperventilation causes…",["Respiratory alkalosis (low pCO₂)","Respiratory acidosis","Metabolic acidosis","Metabolic alkalosis"],"Too much CO₂ blown off."]
]);
Q(719, [
[0,"Where are most plasma proteins made?",["Liver","Bone marrow","Kidney","Spleen"],"Except immunoglobulins (plasma cells)."],
[1,"What is the final common pathway of clotting?",["Xa + Va convert prothrombin to thrombin, which makes fibrin","VIIa + tissue factor make fibrin directly","Plasmin makes fibrin","Platelets make fibrin"],"Then XIIIa cross-links."],
[1,"Why is thrombin called the 'amplifier'?",["It activates V, VIII, XI, XIII and platelets, boosting its own production","It breaks clots","It is made only once","It inhibits protein C"],"Positive feedback."],
[2,"Why does heparin act immediately but warfarin takes days?",["Heparin boosts antithrombin directly; warfarin waits for old factors to clear","Heparin is absorbed faster","Warfarin needs the kidney","Heparin blocks vitamin K"],"Different mechanisms."],
[2,"What does a high D-dimer show?",["Fibrin has been formed and broken down by plasmin","Platelets are low","Vitamin K is missing","Factor VIII is missing"],"Thrombosis/fibrinolysis marker."],
[3,"Factor V Leiden causes clots because…",["Va resists inactivation by protein C","Factor V is missing","Antithrombin is overactive","Platelets can't stick"],"Thrombophilia."],
[3,"A boy bleeds into joints; factor VIII is low. Diagnosis?",["Haemophilia A","Haemophilia B","Von Willebrand disease","Vitamin K deficiency"],"X-linked."]
]);
Q(720, [
[0,"How do neutrophils kill swallowed bacteria?",["Respiratory burst: NADPH oxidase → superoxide → H₂O₂ → HOCl","Antibodies only","Complement only","Phagocytosis without chemicals"],"Myeloperoxidase makes bleach."],
[0,"Why do neutrophils need the pentose phosphate pathway?",["It supplies NADPH for NADPH oxidase","It makes their ATP","It makes their DNA","It makes elastase"],"G6PD links."],
[1,"Why does ADA deficiency cause severe immunodeficiency?",["Toxic purine metabolites kill lymphocytes","Antibodies are destroyed","Neutrophils can't phagocytose","Platelets fall"],"SCID."],
[2,"Why does aspirin's antiplatelet effect last a week?",["Platelets have no nucleus, so they can't make new COX-1","Aspirin is stored in platelets","Aspirin binds fibrinogen","It blocks the bone marrow"],"Irreversible + no resynthesis."],
[2,"What does clopidogrel block?",["Platelet ADP receptors","COX-1","Thrombin","GP Ib"],"Another antiplatelet route."]
]);
Q(721, [
[0,"Why can't red blood cells make proteins or use oxygen for energy?",["They have no nucleus, ribosomes or mitochondria","They lack oxygen","Haemoglobin blocks it","They have no glucose"],"Stripped-down carriers."],
[1,"Why does 2,3-BPG rise at high altitude?",["It makes Hb release O₂ more easily to tissues","It makes Hb hold O₂ tighter","It removes CO₂","It increases red cell count"],"Right shift."],
[1,"Pyruvate kinase deficiency causes haemolysis. Why?",["Red cells lack ATP to maintain pumps and shape","Too much NADPH","Haemoglobin is abnormal","Spectrin is missing"],"Glycolysis is their only ATP source."],
[2,"Which lab pattern fits haemolysis?",["High unconjugated bilirubin, high LDH, low haptoglobin","High conjugated bilirubin, pale stool","Low LDH, high haptoglobin","High ALP, high GGT"],"Plus reticulocytosis."],
[2,"Spherocytosis is caused by defects in…",["Spectrin/ankyrin membrane skeleton","G6PD","Haemoglobin β chain","Pyruvate kinase"],"Round, fragile cells."]
]);
Q(722, [
[0,"Why does Hb change shape when it binds O₂?",["It switches from the tense (T) to the relaxed (R) state","The iron becomes Fe³⁺","The chains separate","Heme leaves the protein"],"Basis of cooperativity."],
[1,"Why is the Hb curve sigmoid but myoglobin's hyperbolic?",["Hb's 4 subunits cooperate; myoglobin has only one","Myoglobin binds CO₂","Hb has no heme","Myoglobin is in blood"],"Cooperative binding."],
[1,"Why can the fetus take O₂ from the mother?",["HbF binds 2,3-BPG poorly, so it has higher O₂ affinity","HbF has more iron","HbF binds CO₂ better","The placenta adds O₂"],"Left-shifted curve."],
[1,"Why is CO poisoning so dangerous?",["CO binds Hb ~200× more strongly than O₂","CO destroys red cells","CO blocks breathing muscles","CO turns iron to Fe³⁺"],"Also blocks cytochrome oxidase."],
[2,"How does Hb help buffer blood?",["Its histidines take up H⁺, especially in the deoxy form","It releases bicarbonate","It makes carbonic acid","It binds chloride"],"Isohydric transport."],
[3,"In sickle cell disease, why do cells sickle?",["HbS (β6 Glu→Val) polymerises when deoxygenated","HbS can't bind oxygen at all","Too few β chains","Iron deficiency"],"Vaso-occlusion and haemolysis."],
[3,"β-thalassaemia trait shows high HbA₂. Why?",["Fewer β chains, so more α pairs with δ","Extra β chains are made","α chains are missing","HbS is present"],"HbA₂ = α₂δ₂."]
]);
Q(723, [
[0,"Why does liver failure cause bleeding?",["The liver makes most clotting factors","The liver stores platelets","Bile destroys fibrin","The liver makes heparin"],"Low synthesis."],
[1,"Why does liver failure cause confusion?",["Ammonia isn't converted to urea and reaches the brain","Glucose is too high","Albumin enters the brain","Bilirubin is conjugated"],"Hepatic encephalopathy."],
[2,"What is the goal of phase I biotransformation?",["Add or expose a polar group (oxidation, reduction, hydrolysis)","Attach glucuronic acid","Excrete the drug directly","Store the drug in fat"],"Mostly P450."],
[2,"Why does grapefruit juice raise some drug levels?",["It inhibits CYP3A4, slowing drug breakdown","It induces CYP3A4","It blocks drug absorption","It binds albumin"],"Inhibitor → higher levels."],
[3,"Why is N-acetylcysteine the antidote for paracetamol overdose?",["It refills glutathione to neutralise toxic NAPQI","It blocks P450 completely","It conjugates paracetamol with glucuronide","It speeds kidney excretion"],"Phase II conjugation."],
[3,"Which phase II reaction uses UDP-glucuronic acid?",["Glucuronidation (UGT)","Sulfation","Acetylation","Methylation"],"Also used for bilirubin."]
]);
Q(724, [
[0,"Why does glucose appear in urine above ~10 mmol/L?",["SGLT2 carriers in the proximal tubule are saturated","The glomerulus stops filtering","Insulin is lost in urine","The loop of Henle secretes glucose"],"Renal threshold."],
[0,"Loop diuretics block which transporter?",["NKCC2 in the loop of Henle","NCC in the distal tubule","ENaC in the collecting duct","Aquaporin-2"],"Thiazides block NCC."],
[1,"Why does the kidney increase gluconeogenesis in acidosis?",["Glutamine breakdown makes NH₄⁺ for acid excretion and carbon for glucose","Acidosis blocks liver gluconeogenesis","Kidney needs glucose for urine","Insulin rises"],"Glutaminase pathway."],
[2,"Why are chronic kidney disease patients anaemic?",["Low erythropoietin","Too much calcitriol","Low renin","Iron loss in urine"],"EPO from the kidney."],
[2,"Why do CKD patients get weak bones?",["Low calcitriol, high phosphate → secondary hyperparathyroidism","Too much vitamin D","Low PTH","Calcium is retained"],"Renal osteodystrophy."]
]);
Q(725, [
[0,"What lets myosin bind actin?",["Ca²⁺ binds troponin C and moves tropomyosin away","ATP binds actin","Myosin is phosphorylated","Acetylcholine binds myosin"],"Skeletal muscle trigger."],
[0,"Why does rigor mortis occur?",["No ATP to release myosin from actin","Too much Ca²⁺ is pumped back","Actin is destroyed","Lactic acid hardens muscle"],"ATP binding detaches myosin."],
[1,"What powers the first seconds of a sprint?",["Creatine phosphate regenerating ATP via creatine kinase","Fatty acid oxidation","Ketone bodies","Liver glycogen"],"Immediate reserve."],
[1,"Red (type I) vs white (type II) fibres:",["Red use oxygen and fat (myoglobin, mitochondria); white use anaerobic glycolysis","Red use only glucose anaerobically","White are rich in myoglobin","Both use the same fuel"],"Endurance vs power."],
[2,"How is smooth muscle contraction switched on without troponin?",["Ca²⁺–calmodulin activates myosin light-chain kinase","cAMP activates actin","Troponin C in a different form","Acetylcholine binds myosin directly"],"Different control."],
[2,"What is the heart's main fuel?",["Fatty acids","Glucose only","Amino acids","Lactate only"],"Strictly aerobic."]
]);
Q(726, [
[0,"Why does every third amino acid in collagen have to be glycine?",["Only glycine is small enough to fit inside the triple helix","Glycine forms disulfide bonds","Glycine gets hydroxylated","Glycine binds calcium"],"Gly-X-Y repeats."],
[0,"Which enzyme cross-links collagen, and what does it need?",["Lysyl oxidase, needing copper","Prolyl hydroxylase, needing zinc","Collagenase, needing iron","Elastase, needing vitamin C"],"Menkes = copper lack."],
[1,"Why do lungs and arteries recoil after stretching?",["Elastin, cross-linked by desmosine","Type IV collagen","Hyaluronic acid","Fibronectin"],"Destroyed in emphysema."],
[2,"Why do GAGs form a water-holding gel?",["They're very negative and attract water and cations","They're hydrophobic","They're branched like glycogen","They're bound to DNA"],"Cartilage cushioning."],
[3,"In Hurler syndrome, what accumulates and why?",["GAGs, because a lysosomal enzyme that degrades them is missing","Collagen, because lysyl oxidase is missing","Elastin, because elastase is missing","Glycogen, because phosphorylase is missing"],"Mucopolysaccharidosis."],
[3,"Brittle bones from birth with blue sclera suggest a defect in…",["Type I collagen (osteogenesis imperfecta)","Fibrillin","Elastin","Type IV collagen"],"Marfan = fibrillin."]
]);
Q(727, [
[0,"Which marker shows osteoblast (bone-building) activity?",["Alkaline phosphatase","Tartrate-resistant acid phosphatase","Cathepsin K","Calcitonin"],"TRAP marks osteoclasts."],
[0,"How do osteoblasts control osteoclasts?",["RANKL activates them; OPG blocks RANKL","They release calcitonin","They release PTH","They make hydroxyapatite"],"RANKL/OPG balance."],
[1,"How does calcitriol mainly raise blood calcium?",["Increasing gut calcium absorption (calbindin)","Blocking osteoclasts","Increasing urinary calcium","Releasing calcitonin"],"Nuclear VDR."],
[2,"Why does denosumab treat osteoporosis?",["It blocks RANKL, so osteoclasts are less active","It builds collagen","It's a form of vitamin D","It raises PTH"],"Anti-resorptive."],
[2,"Rickets: bones soft, ALP high. Root problem?",["Vitamin D deficiency → poor mineralisation","Too much calcium","Collagen defect","Too much calcitonin"],"Osteomalacia in adults."]
]);
Q(728, [
[0,"Why can't the brain burn fatty acids, but can use ketones in starvation?",["Fatty acids don't cross the blood–brain barrier well; ketones do","The brain lacks mitochondria","Ketones are glucose","Fatty acids are toxic to neurons"],"Ketones spare glucose."],
[0,"How do astrocytes protect neurons from ammonia?",["Glutamine synthetase traps NH₃ as glutamine","They make urea","They excrete NH₃ into CSF","They convert NH₃ to uric acid"],"Glutamate–glutamine cycle."],
[1,"How is GABA made and why does B6 matter?",["Glutamate decarboxylase (PLP) turns glutamate into GABA","From tyrosine by hydroxylase","From tryptophan by MAO","From choline by acetyltransferase"],"Low B6 → seizures."],
[1,"Organophosphate poisoning causes muscle twitching. Why?",["Acetylcholinesterase is blocked, so ACh builds up","ACh synthesis stops","GABA increases","Dopamine is destroyed"],"Excess cholinergic signal."],
[2,"What happens in a rod cell when light hits it?",["11-cis → all-trans retinal → transducin → cGMP falls → Na⁺ channels close","cGMP rises and channels open","Retinal is destroyed","Ca²⁺ floods in and depolarises the cell"],"Light hyperpolarises rods."]
]);
Q(826, [
[0,"Why are bile acids needed even though lipase does the cutting?",["They emulsify fat into droplets so lipase has surface to act on","They are the lipase cofactor","They cut ester bonds themselves","They neutralise lipase"],"Bigger surface area."],
[0,"Pancreatic lipase cuts TAG at which positions?",["1 and 3, leaving 2-monoacylglycerol","Only position 2","All three positions","Only position 1"],"→ 2-MAG + 2 FFA."],
[1,"How do fat digestion products reach the gut cell?",["In mixed micelles with bile acids","Bound to albumin","Inside chylomicrons","As free droplets"],"Micelles cross the water layer."],
[2,"What happens to fatty acids inside the gut cell?",["They're rebuilt into TAG and packed into chylomicrons with apoB-48","They go straight into portal blood","They're burned for energy","They become cholesterol"],"Re-esterification."],
[3,"Why do chylomicrons bypass the liver at first?",["They enter lymph (lacteals) and reach blood via the thoracic duct","They're too small for the portal vein","The liver rejects them","They're destroyed in the gut"],"Unlike sugars and amino acids."],
[3,"Which apoprotein switches on lipoprotein lipase?",["apoC-II","apoB-48","apoE","apoA-I"],"HDL donates it."]
]);
Q(827, [
[0,"Why is HDL the densest lipoprotein?",["It has the most protein and least lipid","It has the most TAG","It's the largest","It carries chylomicron remnants"],"More lipid = lighter."],
[1,"VLDL carries which fat, from where?",["Endogenous TAG made by the liver","Dietary TAG from the gut","Cholesterol from tissues to liver","Fatty acids on albumin"],"apoB-100."],
[2,"Why is LDL called 'bad' cholesterol?",["High LDL deposits cholesterol in artery walls","It carries cholesterol to the liver","It contains apoA-I","It removes cholesterol from cells"],"Atherogenic."],
[3,"How does HDL fill up with cholesterol?",["LCAT esterifies collected cholesterol so it moves into the core","LPL loads it","CETP adds TAG","It takes cholesterol from LDL receptors"],"Discoidal → spherical."],
[4,"Why doesn't LPL work in adult liver?",["It's expressed in muscle, fat and heart capillaries, not adult liver","The liver has no capillaries","Insulin blocks it in liver","apoC-II is absent in liver"],"Liver has hepatic lipase."],
[5,"Hepatic lipase mainly acts on…",["IDL → LDL and HDL remodelling","Fresh chylomicrons","VLDL in muscle","Fatty acids on albumin"],"Finishes remnants."],
[6,"LCAT is switched on by which apoprotein?",["apoA-I","apoB-100","apoC-II","apoE"],"HDL's main protein."],
[7,"What does CETP do?",["Swaps cholesterol esters from HDL for TAG from VLDL/LDL","Breaks TAG","Makes cholesterol","Binds the LDL receptor"],"apoD."],
[10,"Why can't apoB-48 particles be taken up by the LDL receptor?",["apoB-48 lacks the receptor-binding domain (RNA editing)","They're too small","They have no apoE","They're in the lymph"],"Remnants use apoE."],
[11,"apoE4 carriers have a higher risk of…",["Alzheimer's disease","Haemophilia","Gout","Diabetes insipidus"],"Also lipid effects."]
]);
Q(828, [
[0,"Where is stored TAG broken down?",["Inside adipocytes (lipolysis)","Only in the gut","Only in the blood","In the kidney"],"Releases FFA + glycerol."],
[1,"Which lipase is the regulated one?",["Hormone-sensitive lipase (DAG → MAG)","ATGL","Monoacylglycerol lipase","Pancreatic lipase"],"Phosphorylation switch."],
[2,"Why does insulin stop fat breakdown?",["It activates a phosphatase that inactivates HSL","It blocks ATGL synthesis","It destroys fatty acids","It binds glycerol"],"Dephosphorylated HSL is inactive."],
[3,"What happens to glycerol from lipolysis?",["Liver glycerol kinase → glucose via gluconeogenesis","It's burned in muscle","It's stored in fat cells","It's excreted"],"Adipose has little glycerol kinase."],
[4,"Activating a fatty acid costs how many high-energy bonds?",["2 (ATP → AMP + PPi)","1","3","0"],"PPi is also hydrolysed."],
[5,"Why do long fatty acids need carnitine?",["Acyl-CoA can't cross the inner mitochondrial membrane","Carnitine oxidises them","Carnitine activates them","They need it to leave the cell"],"CPT I, translocase, CPT II."],
[6,"Why don't we burn fat we've just made after a meal?",["Malonyl-CoA blocks CPT I","Insulin destroys carnitine","Fat synthesis uses all the CoA","Fatty acids leave the liver"],"Reciprocal control."],
[7,"How many ATP does one palmitate (C16) give?",["129","38","12","106 on every count"],"7 turns + 8 acetyl-CoA − 2."],
[7,"Why do fat-burning defects cause hypoglycaemia without ketones?",["No acetyl-CoA for ketones and no ATP for gluconeogenesis","Too much insulin","Glucose leaks into urine","Ketones are excreted too fast"],"Hypoketotic hypoglycaemia."],
[8,"Muscle pain and dark urine after a long run; fasting is fine. Likely defect?",["Muscle CPT II","Liver CPT I","MCAD","Glucose-6-phosphatase"],"Myoglobinuria."],
[9,"Most common β-oxidation defect, a cause of sudden infant illness on fasting?",["MCAD deficiency","LCAD excess","CPT II excess","Carnitine excess"],"Dicarboxylic acids in urine."],
[10,"Odd-chain fatty acids need which vitamin to finish?",["B12 (methylmalonyl-CoA mutase)","Vitamin C","Vitamin K","Thiamine"],"Propionyl-CoA → succinyl-CoA."]
]);
Q(829, [
[0,"Why can't the liver use the ketone bodies it makes?",["It lacks the enzyme that activates them","It has no mitochondria","Ketones are toxic to hepatocytes","It sends them all to urine"],"Made for other tissues."],
[1,"Why does acetyl-CoA become ketones in starvation instead of entering the TCA cycle?",["Oxaloacetate is used up for gluconeogenesis","Citrate synthase is missing","Acetyl-CoA can't enter mitochondria","Insulin is high"],"Overflow to ketogenesis."],
[2,"What gives the breath a fruity smell in ketosis?",["Acetone","β-Hydroxybutyrate","Acetoacetate","Urea"],"Volatile, exhaled."],
[3,"Why is diabetic ketoacidosis more severe than starvation ketosis?",["No insulin at all, so nothing limits lipolysis","Starvation makes no ketones","Diabetics can't excrete ketones","Glucose turns into ketones"],"In starvation some insulin is released."]
]);
Q(830, [
[0,"Why must acetyl-CoA be smuggled out of mitochondria?",["The inner membrane is impermeable to it, and fat synthesis is in the cytosol","It is too large for any pore","It's toxic in the matrix","It's needed in the nucleus"],"Citrate shuttle."],
[1,"How is acetyl-CoA freed in the cytosol?",["ATP-citrate lyase splits citrate","Citrate synthase runs backwards","Malic enzyme","PDH in the cytosol"],"Spends ATP."],
[2,"How many NADPH are needed per palmitate?",["14","7","16","2"],"2 per cycle × 7."],
[3,"What's the committed step of fatty acid synthesis?",["Acetyl-CoA carboxylase making malonyl-CoA (biotin)","Fatty acid synthase release","Citrate export","Malic enzyme"],"Main control point."],
[4,"Citrate activates acetyl-CoA carboxylase because…",["It signals plenty of fuel and polymerises the enzyme","It's its substrate","It removes the phosphate","It inhibits AMPK"],"Palmitoyl-CoA does the opposite."],
[5,"When energy is low, AMPK does what to ACC?",["Phosphorylates and inactivates it","Activates it","Induces more of it","Degrades it"],"Don't build fat when broke."],
[6,"Which diet represses ACC synthesis?",["Fat-rich diet or starvation","Carbohydrate-rich diet","High insulin","High thyroid hormone"],"Adaptive enzyme."],
[9,"Which vitamin forms the ACP arm of fatty acid synthase?",["Pantothenic acid (B5)","Biotin","Niacin","Riboflavin"],"4'-Phosphopantetheine."],
[10,"What releases the finished palmitate?",["Thioesterase","Ketoacyl synthase","Enoyl reductase","ACC"],"After 7 cycles."]
]);
Q(831, [
[0,"Where does arachidonic acid for eicosanoids come from?",["Membrane phospholipids, released by phospholipase A₂","Free fatty acids in blood only","Cholesterol","TAG in fat cells"],"PLA₂ is the gate."],
[1,"Why do ω3 fatty acids (fish oil) calm inflammation?",["EPA-derived eicosanoids are less inflammatory and less clotting","They block COX-2 permanently","They raise thromboxane","They destroy leukotrienes"],"Series-3 vs series-2."],
[2,"Thromboxane A₂ vs prostacyclin:",["TXA₂ makes platelets stick; PGI₂ stops them","Both cause clotting","PGI₂ is made by platelets","TXA₂ opens vessels"],"Balance between platelets and endothelium."],
[2,"Which eicosanoids tighten airways in asthma?",["LTC₄, LTD₄, LTE₄","PGI₂","PGE₂","TXB₂"],"Slow-reacting substance of anaphylaxis."],
[3,"COX-1 vs COX-2:",["COX-1 always on (protective); COX-2 induced in inflammation","COX-1 only in inflammation","COX-2 protects the stomach","Both are induced only by cytokines"],"Basis of coxibs."],
[4,"Why do NSAIDs cause stomach ulcers?",["Blocking COX-1 removes protective PGE₂","They're acids that burn","They block bicarbonate","They activate pepsin"],"Less mucus, more acid."],
[4,"Why do glucocorticoids block ALL eicosanoids?",["They inhibit phospholipase A₂, so no arachidonic acid is released","They block both COX enzymes","They destroy leukotrienes","They block lipoxygenase only"],"Upstream block."],
[5,"Which enzyme starts leukotriene synthesis?",["5-Lipoxygenase","COX-2","Thromboxane synthase","Phospholipase C"],"→ 5-HPETE → LTA₄."]
]);
Q(832, [
[0,"After a meal, TAG is built on which backbone?",["Glycerol-3-phosphate","Acetyl-CoA","Cholesterol","Sphingosine"],"→ phosphatidic acid → DAG → TAG."],
[1,"Which lipase starts fat breakdown inside the adipocyte?",["ATGL (TAG → DAG)","HSL","Lipoprotein lipase","Pancreatic lipase"],"HSL does the next step."],
[2,"Adrenaline triggers lipolysis through…",["cAMP → PKA → phosphorylated HSL","Insulin receptor","Ca²⁺–calmodulin","Nuclear receptors"],"Insulin reverses it."],
[3,"Which phospholipid is made with CDP-choline?",["Phosphatidylcholine (lecithin)","Phosphatidylinositol","Cardiolipin","Sphingomyelin"],"Kennedy pathway."],
[3,"Tay–Sachs: cherry-red spot, neurodegeneration. What accumulates?",["GM2 ganglioside (hexosaminidase A missing)","Glucocerebroside","Sphingomyelin","Glycogen"],"Lysosomal lipidosis."],
[3,"Gaucher disease is a deficiency of…",["β-Glucocerebrosidase","Sphingomyelinase","Hexosaminidase A","α-Galactosidase"],"Niemann–Pick = sphingomyelinase."]
]);
Q(833, [
[0,"What is the rate-limiting step of cholesterol synthesis?",["HMG-CoA reductase making mevalonate","Squalene cyclisation","Lanosterol formation","Acetyl-CoA carboxylase"],"Uses 2 NADPH."],
[1,"After a meal, insulin does what to HMG-CoA reductase?",["Activates it via dephosphorylation","Phosphorylates and inactivates it","Degrades it","Represses its gene"],"Glucagon does the opposite."],
[2,"When cell cholesterol is low, how does SREBP-2 respond?",["It's cut free in the Golgi and turns on reductase and LDL-receptor genes","It's degraded by proteasomes","It binds cholesterol and stays in the ER","It inhibits LDL receptors"],"SCAP escorts it."],
[3,"How do statins lower blood LDL?",["Less cell cholesterol → more LDL receptors pull LDL from blood","They destroy LDL in blood","They block cholesterol absorption only","They increase HDL only"],"Competitive HMG-CoA reductase inhibitors."],
[4,"What does the LDL receptor recognise?",["apoB-100 (and apoE)","apoA-I","apoC-II","apoB-48"],"Most in liver."],
[5,"Why does LDL release from its receptor inside the cell?",["The endosome is acidified by an H⁺ pump","Lysosomal enzymes cut the receptor","Cholesterol binds the receptor","ATP breaks the bond"],"Receptor recycles."],
[6,"What does a cholesterol-full cell do with the excess?",["Stores it as esters via ACAT","Exports it as VLDL","Burns it for ATP","Turns it into glucose"],"And makes fewer receptors."],
[7,"Why do macrophages turn into foam cells?",["Scavenger receptors take up oxidised LDL with no feedback","LDL receptors are overactive","HDL fills them with cholesterol","They make too much cholesterol"],"Atherosclerosis."],
[7,"Familial hypercholesterolaemia is a defect in…",["LDL receptors","HMG-CoA reductase","LPL","apoC-II"],"Very high LDL, early MI."]
]);
Q(834, [
[0,"Primary vs secondary bile acids:",["Primary made in liver; secondary made by gut bacteria","Primary made by bacteria; secondary by liver","Both made in the gallbladder","Secondary are conjugated with taurine"],"Cholic/chenodeoxycholic → deoxycholic/lithocholic."],
[1,"Why are bile acids the main way to get rid of cholesterol?",["Humans can't break the steroid ring, so it leaves via bile","Cholesterol is burned for ATP","The kidney excretes cholesterol","Cholesterol becomes urea"],"~1 g/day via bile."],
[2,"Rate-limiting enzyme of bile acid synthesis?",["7α-Hydroxylase (CYP7A1)","HMG-CoA reductase","12α-Hydroxylase","Desmolase"],"Needs O₂, NADPH, vitamin C."],
[3,"Returning bile acids switch off their own synthesis through…",["FXR, a nuclear receptor","LDL receptor","SREBP-2","Insulin"],"Feedback."],
[4,"What fraction of bile acids is reabsorbed in the ileum?",["About 95%","About 50%","About 10%","None"],"Enterohepatic circulation."],
[5,"Bile acid sequestrants lower LDL because…",["The liver must use more cholesterol to replace lost bile acids","They block HMG-CoA reductase","They destroy LDL in blood","They raise HDL directly"],"More LDL receptors too."],
[6,"First and slowest step of steroid hormone synthesis?",["Cholesterol side-chain cleavage to pregnenolone (P450scc)","Progesterone → cortisol","Testosterone → estradiol","Cholesterol esterification"],"In mitochondria."],
[6,"Vitamin D3 is made from which precursor in skin?",["7-Dehydrocholesterol (with UV)","Lanosterol","Pregnenolone","Bile acids"],"Then liver 25-OH, kidney 1α-OH."],
[9,"Why are glucocorticoids anti-inflammatory?",["They block phospholipase A₂ (fewer eicosanoids)","They kill bacteria","They block COX-1 only","They raise histamine"],"Also immunosuppressive."],
[12,"What causes the LH surge?",["High estradiol switching to positive feedback","Falling estradiol","Progesterone rise","Testosterone"],"→ ovulation."],
[14,"What triggers renin release?",["Low renal perfusion, low Na⁺ at macula densa, sympathetic β₁","High blood pressure","High sodium","ANP"],"Juxtaglomerular cells."],
[15,"Why do ACE inhibitors cause a dry cough?",["ACE also breaks down bradykinin, which builds up","They irritate the lungs directly","They block angiotensin receptors in airways","They raise aldosterone"],"ACE is mostly in lung endothelium."],
[16,"Aldosterone makes the kidney…",["Keep Na⁺ and water, excrete K⁺ and H⁺","Excrete Na⁺, keep K⁺","Keep water only","Excrete glucose"],"Collecting duct."],
[17,"Which drug blocks aldosterone's receptor?",["Spironolactone","Losartan","Enalapril","Aliskiren"],"Sartans block AT1; prils block ACE."]
]);
Q(835, [
[0,"What makes brown fat different from white fat?",["Many mitochondria with thermogenin to make heat","One big fat drop","No blood supply","It stores glycogen"],"Non-shivering thermogenesis."],
[1,"Insulin helps fat cells store TAG by…",["Activating LPL and GLUT4","Activating HSL","Blocking glycerol-3-P","Raising cAMP"],"Store mode."],
[2,"Which adipokine promotes insulin resistance?",["Resistin","Adiponectin","Leptin","Adipsin"],"Adiponectin does the opposite."],
[3,"How does leptin reduce appetite?",["Inhibits neuropeptide Y and stimulates α-MSH in the hypothalamus","Blocks stomach emptying","Raises insulin","Destroys fat cells"],"JAK2–STAT3."],
[4,"Obese people have high leptin but stay hungry. Why?",["Leptin resistance (e.g. SOCS3 blocks the signal)","Leptin is destroyed in blood","They lack leptin receptors genetically","Leptin increases appetite"],"Common obesity."],
[5,"Why is low adiponectin a bad sign?",["It's linked to insulin resistance, diabetes and atherosclerosis","It means too much fat burning","It causes hypoglycaemia","It raises HDL too much"],"More fat = less adiponectin."],
[6,"The liver is the main ketogenic organ but…",["It cannot use ketone bodies itself","It can't make acetyl-CoA","It lacks CPT I","It burns ketones first"],"Made for other tissues."],
[7,"How does the liver ship TAG it makes?",["In VLDL","In chylomicrons","On albumin","In HDL"],"apoB-100."],
[9,"Why does heavy drinking cause fatty liver?",["High NADH boosts fat synthesis and VLDL export is impaired","Alcohol is stored as fat directly","Alcohol blocks lipolysis in fat tissue","Alcohol makes cholesterol"],"Can progress to cirrhosis."]
]);
Q(836, [
[0,"What is the starting event of atherosclerosis?",["Endothelial injury (BP, LDL, smoking, diabetes)","Platelet rupture","Calcium deposition","HDL accumulation"],"Damaged door."],
[1,"What makes LDL in the vessel wall harmful?",["It gets oxidised and attracts monocytes","It becomes HDL","It forms clots directly","It's destroyed by macrophages harmlessly"],"oxLDL."],
[2,"Why do macrophages become foam cells?",["Scavenger receptors take up oxLDL without a stop signal","LDL receptors are upregulated","They make cholesterol","They eat HDL"],"Fatty streak."],
[3,"What turns a stable plaque into a heart attack?",["Rupture of a thin fibrous cap → platelet thrombus","Calcium in the plaque","More smooth muscle","Low LDL"],"Thrombosis on rupture."],
[3,"A child has huge chylomicron levels and pancreatitis. Which type?",["Type I (LPL or apoC-II deficiency)","Type IIa","Type IV","Type III"],"Can't unload chylomicrons."]
]);
Q(837, [
[0,"Why are digestive proteases secreted as zymogens?",["So they don't digest the organs that make them","Zymogens are more stable in acid","They need to bind bile first","They're faster as zymogens"],"Activated by partial proteolysis."],
[0,"What activates pepsinogen?",["Stomach acid, then pepsin itself (autocatalysis)","Enterokinase","Trypsin","Bile"],"HCl first."],
[1,"Why is enterokinase the key to pancreatic protein digestion?",["It activates trypsin, which activates all other zymogens","It digests proteins itself","It makes bicarbonate","It absorbs amino acids"],"Cascade starter."],
[2,"How do amino acids enter gut cells?",["Na⁺-dependent secondary active transport","Simple diffusion","Endocytosis of whole proteins","Through GLUT5"],"Na⁺ gradient from the pump."],
[4,"Why are HMG-CoA reductase and ALA synthase short-lived?",["Key regulatory enzymes are degraded fast so their levels can change quickly","They're unstable at body temperature","They're secreted","They're made in error"],"Half-life 0.5–2 h."],
[5,"How are enzymes addressed to the lysosome?",["Mannose-6-phosphate tag added in the Golgi","Ubiquitin tag","Signal peptide only","Acetylation"],"M6P receptors sort them."],
[6,"What does the E3 ligase decide?",["Which protein gets ubiquitinated","How much ATP is used","Where the proteasome is","How long ubiquitin is"],"Specificity."]
]);
Q(838, [
[0,"In transamination, where does the amino group usually go?",["To α-ketoglutarate, making glutamate","To pyruvate, making lactate","Straight to urea","To oxaloacetate, making citrate"],"PLP is the broker."],
[0,"Which vitamin is needed for all transaminases?",["B6 (PLP)","B12","Folate","B1"],"Ping-pong mechanism."],
[1,"High ALT with normal AST mostly points to…",["Liver damage","Heart attack","Muscle injury","Pancreatitis"],"'A Liver Thing'."],
[3,"Transamination alone can't remove nitrogen from the body. What else is needed?",["Glutamate dehydrogenase to release NH₃","Lactate dehydrogenase","Xanthine oxidase","Carbonic anhydrase"],"Transdeamination."],
[4,"Amino acid oxidases make H₂O₂. What removes it?",["Catalase in peroxisomes","Glutathione reductase","SOD","Carbonic anhydrase"],"Peroxisomal enzymes."],
[5,"When ATP is high, GDH is…",["Inhibited","Activated","Converted to transaminase","Destroyed"],"ADP/GDP activate."],
[6,"Run backwards, transdeamination can…",["Make non-essential amino acids","Make urea","Make glucose directly","Make essential amino acids"],"Reversible."],
[7,"Serine → pyruvate without oxidation needs which cofactor?",["PLP","NAD⁺","FAD","Biotin"],"Serine dehydratase."]
]);
Q(839, [
[0,"What happens in decarboxylation of an amino acid?",["CO₂ is removed (PLP), making a biogenic amine","An amino group is removed","A methyl is added","Oxygen is added"],"e.g. 5-HTP → serotonin."],
[0,"Why can more tryptophan in food raise brain serotonin?",["Tryptophan hydroxylase isn't saturated","Serotonin is absorbed directly","Tryptophan inhibits MAO","Tryptophan becomes dopamine"],"Substrate-limited."],
[1,"Where is most of the body's serotonin?",["Gut and platelets","Brain only","Liver","Kidney"],"Brain has a small share."],
[3,"Why is melatonin high at night?",["Darkness → sympathetic NA → pineal cAMP → N-acetyltransferase on","Light activates its synthesis","It's made only after meals","Cortisol stimulates it"],"Circadian clock."],
[4,"Rate-limiting step of catecholamine synthesis?",["Tyrosine hydroxylase (BH₄)","DOPA decarboxylase","PNMT","MAO"],"Tyr → DOPA."],
[5,"GABA is made from which amino acid?",["Glutamate","Tyrosine","Histidine","Tryptophan"],"Glutamate decarboxylase (PLP)."],
[6,"High urinary VMA suggests…",["Phaeochromocytoma (excess catecholamines)","Carcinoid","Parkinson's","Hypothyroidism"],"VMA = NA/adrenaline breakdown."],
[7,"Why is L-DOPA given with carbidopa?",["Carbidopa stops L-DOPA conversion outside the brain","Carbidopa crosses into the brain to make dopamine","Carbidopa blocks MAO in the brain","Carbidopa is dopamine"],"More reaches the brain, fewer side effects."]
]);
Q(840, [
[0,"What is the main source of free ammonia in tissues?",["Glutamate dehydrogenase (oxidative deamination)","Urea breakdown","Creatinine","Uric acid"],"Plus gut bacteria."],
[1,"Why is portal blood ammonia so much higher than systemic?",["Gut bacteria release NH₃; the liver clears it before it reaches the body","The liver makes NH₃","The kidney adds NH₃","Muscle releases NH₃ into portal blood"],"Shunts bypass this."],
[2,"Why does ammonia slow brain energy production?",["It drains α-ketoglutarate from the Krebs cycle","It blocks glycolysis","It destroys mitochondria","It inhibits insulin"],"ATP shortage."],
[4,"What is the main non-toxic transport form of ammonia in blood?",["Glutamine","Urea","Ammonium chloride","Glutamate"],"Opened by glutaminase."],
[5,"How does muscle send nitrogen to the liver?",["As alanine (glucose–alanine cycle)","As urea","As free NH₃","As uric acid"],"And glutamine."],
[6,"Where do urea's two nitrogens come from?",["NH₃ and aspartate","Two NH₃ molecules","Glutamine and glutamate","Arginine and ornithine"],"Carbon from CO₂."],
[6,"What is the rate-limiting enzyme of the urea cycle?",["Carbamoyl phosphate synthetase I","Arginase","OTC","Argininosuccinase"],"Needs N-acetylglutamate."],
[7,"How are the urea and Krebs cycles linked?",["Fumarate → oxaloacetate → aspartate back into the urea cycle","Urea enters the Krebs cycle","Citrate enters the urea cycle","Arginine becomes succinate"],"Aspartate–argininosuccinate shunt."],
[8,"Why do high-protein diets increase urea cycle enzymes?",["More amino acid breakdown means more NH₃ to dispose","Protein contains urea","Insulin induces them","They're needed to make protein"],"Induction 10–20×."]
]);
Q(841, [
[0,"Why are leucine and lysine 'purely ketogenic'?",["Their skeletons become only acetyl-CoA/acetoacetate, never glucose","They make only glucose","They're never broken down","They're essential"],"Can't make net glucose."],
[0,"What does phenylalanine hydroxylase need?",["BH₄ and O₂","PLP","Biotin","B12"],"Phe → Tyr."],
[1,"Why does PKU cause intellectual disability?",["Excess Phe disrupts brain metabolism (drains α-KG, competes for transport)","Tyrosine becomes toxic","Phe blocks insulin","Melanin builds up"],"Treated by low-Phe diet."],
[1,"PKU urine smells 'mousy' because of…",["Phenylacetate","Homogentisate","Tyrosine","Urea"],"From phenylpyruvate."],
[2,"Urine turns black on standing. Which enzyme is missing?",["Homogentisate dioxygenase (alkaptonuria)","Phenylalanine hydroxylase","Tyrosinase","Fumarylacetoacetase"],"Homogentisate oxidises."],
[2,"Albinism is a defect in…",["Tyrosinase","Tyrosine aminotransferase","Phenylalanine hydroxylase","DOPA decarboxylase"],"No melanin."]
]);
Q(842, [
[0,"Which enzyme turns noradrenaline into adrenaline?",["PNMT (methyl from SAM)","Dopamine β-hydroxylase","DOPA decarboxylase","COMT"],"Needs cortisol in the adrenal."],
[1,"Which two hormones besides catecholamines come from tyrosine?",["Thyroid hormones and melanin","Serotonin and melatonin","Cortisol and aldosterone","Histamine and GABA"],"Trp gives serotonin/melatonin."],
[2,"What breaks down dopamine and noradrenaline?",["MAO and COMT","Xanthine oxidase","Acetylcholinesterase","Catalase"],"Products HVA and VMA."],
[3,"Why can't dopamine itself treat Parkinson's?",["It doesn't cross the blood–brain barrier","It's toxic","It's destroyed in the stomach","It causes Parkinson's"],"L-DOPA does cross."],
[5,"Why can severe tryptophan loss cause pellagra?",["Tryptophan is a source of niacin (NAD⁺)","Tryptophan makes vitamin C","Serotonin protects skin","Tryptophan carries iron"],"60 mg Trp → 1 mg niacin."],
[6,"Which gland makes most melatonin?",["Pineal gland","Pituitary","Adrenal medulla","Thyroid"],"From serotonin."]
]);
Q(843, [
[0,"Why is blood creatinine used to check kidney function?",["It's made at a steady rate from creatine phosphate and cleared by the kidney","It's made by the kidney","It reflects muscle damage only","It's a liver enzyme"],"Rises when filtration falls."],
[0,"Creatine is built from which three amino acids?",["Glycine, arginine, methionine","Glutamate, cysteine, glycine","Tyrosine, tryptophan, histidine","Alanine, serine, threonine"],"Kidney then liver."],
[1,"What does SAM do?",["Donates methyl groups (adrenaline, creatine, DNA)","Carries CO₂","Carries electrons","Stores ATP"],"Becomes homocysteine."],
[1,"Why does B12 or folate deficiency raise homocysteine?",["Methionine synthase can't remethylate it","Homocysteine is made from B12","Folate destroys methionine","They block cystathionine"],"Vascular risk."],
[2,"Methotrexate kills dividing cells because…",["It blocks DHFR, so THF and DNA synthesis fail","It blocks RNA polymerase","It destroys B12","It blocks ribosomes"],"Folate antagonist."],
[3,"Nitric oxide is made from which amino acid?",["Arginine","Glutamate","Lysine","Tyrosine"],"NO synthase."]
]);
Q(844, [
[0,"After a meal, which amino acids pass the liver and go to muscle?",["Branched-chain (Leu, Ile, Val)","Alanine and glutamine","Aromatic ones","Glycine and serine"],"Muscle burns BCAAs."],
[0,"In fasting, what does the gut use glutamine for?",["Fuel","Urea","Glucose export","Antibodies"],"Kidney uses it for NH₄⁺."],
[1,"Which hormone breaks down muscle protein in stress?",["Cortisol","Insulin","Testosterone","IGF-1"],"Catabolic."],
[1,"A burn patient loses more nitrogen than he eats. This is…",["Negative nitrogen balance","Positive nitrogen balance","Nitrogen equilibrium","Normal growth"],"Also starvation, diabetes."]
]);
Q(845, [
[0,"Which metabolite is the crossroads of glycolysis, glycogen and the PPP?",["Glucose-6-phosphate","Acetyl-CoA","Oxaloacetate","Glycerol"],"Three-way junction."],
[0,"Why is pyruvate → acetyl-CoA a point of no return?",["PDH is irreversible","Acetyl-CoA is excreted","It happens in the nucleus","It needs no cofactors"],"Hence no glucose from fatty acids."],
[1,"Which part of fat CAN make glucose?",["Glycerol (and odd-chain propionyl-CoA)","Even-chain fatty acids","Cholesterol","Ketone bodies"],"Via DHAP."],
[2,"Which shuttle exports acetyl-CoA for fat synthesis?",["Citrate shuttle","Carnitine shuttle","Malate–aspartate shuttle","Glycerol-phosphate shuttle"],"Carnitine imports fatty acids."],
[2,"In fasting, glucagon and cortisol turn on…",["Gluconeogenesis, lipolysis, ketogenesis","Glycogen synthesis","Fat synthesis","Protein synthesis"],"Release mode."]
]);
Q(847, [
[0,"Heme synthesis starts by joining which two molecules?",["Glycine and succinyl-CoA","Acetyl-CoA and glycine","Glutamate and CO₂","Alanine and pyruvate"],"ALA synthase, needs PLP."],
[0,"Why does heme synthesis go back and forth between mitochondria and cytosol?",["First and last steps are mitochondrial, the middle ones cytosolic","All steps are in the cytosol","It happens in the nucleus","Iron is only in the cytosol"],"Ferrochelatase is mitochondrial."],
[1,"How does heme control its own production?",["Hemin represses and inhibits ALA synthase","Heme activates ALA synthase","Heme blocks ferrochelatase only","Heme has no effect"],"Feedback."],
[2,"Why can barbiturates trigger porphyria attacks?",["They use up liver heme (P450), so ALA synthase is induced","They block heme oxygenase","They destroy porphyrins","They activate ferrochelatase"],"More precursors pile up."],
[4,"Why do late-block porphyrias cause skin blisters in sunlight?",["Porphyrins absorb light and make ROS","ALA burns the skin","Heme is lost through skin","Iron deposits in skin"],"Photosensitivity."],
[4,"Early-block porphyrias cause attacks of…",["Abdominal pain and neuro-psychiatric symptoms","Only skin blisters","Haemolysis only","Jaundice only"],"ALA/PBG are neurotoxic."],
[5,"Acute intermittent porphyria is a deficiency of…",["PBG deaminase","Ferrochelatase","Uroporphyrinogen decarboxylase","ALA synthase"],"Hepatic, acute attacks."],
[5,"Lead poisoning inhibits which heme enzymes?",["ALA dehydratase and ferrochelatase","ALA synthase","PBG deaminase","Heme oxygenase"],"Anaemia + high ALA."]
]);
Q(848, [
[0,"In which form is iron absorbed in the duodenum?",["Fe²⁺ via DMT1 (after Dcytb reduces Fe³⁺)","Fe³⁺ via transferrin","As ferritin","As haemosiderin"],"Vitamin C helps reduce it."],
[1,"How many iron atoms does transferrin carry?",["Two Fe³⁺","Four Fe²⁺","One Fe²⁺","Hundreds"],"Ferritin stores thousands."],
[2,"Why can't the body get rid of excess iron?",["There's no excretion pathway; it's only lost by bleeding and shed cells","The kidney reabsorbs it all","Bile recycles it","It's bound to albumin"],"Control is at absorption."],
[3,"What does hepcidin do?",["Destroys ferroportin, reducing iron absorption and release","Increases absorption","Carries iron in blood","Stores iron"],"Liver hormone."],
[4,"Iron-deficiency anaemia labs:",["Low ferritin, high TIBC, small pale cells","High ferritin, low TIBC","Large cells, low B12","High bilirubin"],"Microcytic hypochromic."],
[4,"'Bronze diabetes' is caused by…",["Haemochromatosis (iron overload)","Copper overload","Vitamin D excess","Porphyria"],"Iron in liver, pancreas, skin."],
[5,"Which enzyme opens the heme ring and releases CO?",["Heme oxygenase","Biliverdin reductase","UGT","Ferrochelatase"],"Heme → biliverdin."],
[6,"Why is unconjugated bilirubin carried on albumin?",["It's fat-soluble and not water-soluble","It's too large","Albumin conjugates it","It's toxic to red cells"],"Indirect bilirubin."],
[7,"What does conjugation do to bilirubin?",["Adds glucuronic acid, making it water-soluble","Makes it fat-soluble","Destroys it","Turns it into urobilinogen"],"UGT in the liver."],
[8,"Which step is rate-limiting in bilirubin excretion?",["Secretion into bile by MRP-2","Uptake into liver","Conjugation","Transport on albumin"],"Dubin–Johnson defect."],
[9,"What gives stool its brown colour?",["Stercobilin from bacterial bilirubin breakdown","Biliverdin","Haemoglobin","Bile acids"],"Pale stool = no bile reaching gut."],
[11,"Which bilirubin can appear in urine?",["Only conjugated","Only unconjugated","Both","Neither ever"],"Unconjugated is albumin-bound."],
[12,"Haemolytic jaundice pattern:",["High unconjugated, no bilirubin in urine, high urobilinogen","High conjugated, dark urine, pale stool","Both high, urobilinogen absent","Normal bilirubin"],"Too many red cells broken."],
[14,"Dark urine, pale fatty stool, no urinary urobilinogen. Type?",["Obstructive (post-hepatic) jaundice","Haemolytic","Neonatal","Gilbert"],"Bile can't reach the gut."],
[15,"Why does blue light treat newborn jaundice?",["It converts bilirubin into water-soluble forms that can be excreted","It activates UGT","It destroys red cells","It speeds bile flow"],"Prevents kernicterus."],
[16,"Mild jaundice when fasting, otherwise healthy. Likely?",["Gilbert syndrome","Crigler–Najjar type I","Dubin–Johnson","Haemolytic anaemia"],"Mildly low UGT."]
]);
Q(849, [
[0,"What is the first complete purine nucleotide made?",["IMP","AMP","GMP","XMP"],"Built on PRPP."],
[0,"Why is the salvage pathway useful?",["It reuses bases with PRPP, saving energy","It makes uric acid","It makes new ribose","It breaks DNA"],"HGPRT and APRT."],
[1,"How are AMP and GMP kept balanced?",["Making AMP needs GTP, making GMP needs ATP","Both use the same enzyme","AMP turns into GMP","They're not regulated"],"Cross-regulation."],
[2,"Which enzyme makes uric acid?",["Xanthine oxidase","Adenosine deaminase","HGPRT","PRPP synthetase"],"Blocked by allopurinol."],
[3,"Why does chemotherapy for leukaemia cause gout attacks?",["Cell breakdown releases purines → more uric acid","Chemo blocks xanthine oxidase","Chemo makes PRPP","Chemo destroys the kidney's urate"],"Secondary gout."],
[4,"Why does Lesch–Nyhan cause massive uric acid production?",["No HGPRT → no salvage, PRPP piles up and de novo synthesis runs wild","Xanthine oxidase is overactive","Uric acid isn't excreted","Too much ADA"],"Plus self-mutilation."],
[5,"Why does ADA deficiency cause SCID?",["dATP builds up and kills lymphocytes","Antibodies are digested","Neutrophils can't kill","Platelets fall"],"Lymphocytes rely on purine handling."]
]);
Q(850, [
[0,"Where is deoxyribose made?",["At the diphosphate level by ribonucleotide reductase","On free ribose","In the nucleus by DNA polymerase","By the PPP directly"],"NADPH via thioredoxin."],
[1,"Why does dATP shut off ribonucleotide reductase?",["To stop making DNA letters when there are enough","dATP is toxic","It activates the enzyme","It's needed for RNA"],"Activity site control."],
[2,"How does 5-fluorouracil kill cancer cells?",["It blocks thymidylate synthase, so no dTMP for DNA","It blocks RNA polymerase","It destroys ribosomes","It blocks DHFR"],"Methotrexate blocks DHFR."],
[3,"How does pyrimidine synthesis differ from purine synthesis?",["The ring is built first, then attached to PRPP","It's built on PRPP from the start","It doesn't use glutamine","It happens in mitochondria only"],"Boat hull first."],
[3,"Which is the rate-limiting enzyme of pyrimidine synthesis (lecture)?",["Aspartate transcarbamoylase","CPS I","OMP decarboxylase","Ribonucleotide reductase"],"Part of CAD."],
[4,"Why is uridine an effective treatment for orotic aciduria?",["It bypasses the block via salvage to make UMP","It destroys orotic acid","It activates UMP synthase","It replaces folate"],"Salvage."],
[5,"Why can OTC deficiency cause orotic aciduria?",["Carbamoyl phosphate leaks into cytosol and feeds pyrimidine synthesis","OTC makes orotic acid","Urea blocks UMP synthase","Ammonia becomes orotate"],"Plus hyperammonaemia."]
]);
window.MCQ = {};
for (const id in window.MCQ_RAW) window.MCQ[id] = window.MCQ_RAW[id].map(([part, q, o, why]) => ({ part, q, o, a: 0, why }));


/* shorter right answers so length does not give them away */
(function(p){for(const id in p)for(const i in p[id]){const q=window.MCQ[id][i];q.why=q.o[0]+". "+q.why;q.o[0]=p[id][i];}})({"401": {"0": "Each bond is a condensation"}, "402": {"2": "They're conditionally essential", "4": "It donates hydrogens to neutralise oxidants"}, "403": {"0": "Resonance gives it partial double-bond character", "2": "Hb is made of 4 chains", "3": "Collagen is fibrous; enzymes are globular", "5": "SDS coats them evenly negative"}, "404": {"2": "Albumin holds water in vessels", "4": "Multiple myeloma"}, "405": {"2": "Every kinase needs Mg²⁺"}, "406": {"1": "All active sites are already busy", "2": "Glucokinase only works well when glucose is high"}, "407": {"1": "It competes for alcohol dehydrogenase"}, "408": {"3": "It induces more P450 gene expression", "5": "Binding at one subunit changes the others"}, "409": {"4": "MI a few days ago"}, "411": {"1": "Niacin", "3": "PLP is needed to make GABA", "4": "Avidin binds biotin", "5": "Methylmalonyl-CoA mutase also needs B12", "6": "No intrinsic factor from the stomach"}, "413": {"2": "Products are removed", "3": "ATP's energy sits in the middle"}, "414": {"1": "They load H onto NAD⁺/FAD", "2": "NADH has a lower redox potential than O₂", "4": "Cytochromes"}, "415": {"1": "Its electrons enter at complex II", "2": "Complex IV", "5": "Little ADP is available"}, "416": {"0": "It isn't coupled to ATP synthesis", "3": "Phenobarbital induces P450"}, "417": {"1": "Fe²⁺ turns H₂O₂ into hydroxyl radical", "3": "Malondialdehyde"}, "418": {"3": "It rides in with Na⁺ through SGLT1"}, "501": {"2": "It runs in two compartments", "3": "Insulin = build and store"}, "503": {"2": "It uses GLUT5, not SGLT1"}, "504": {"5": "Brain uses the glycerol-phosphate shuttle; heart uses malate–aspartate"}, "505": {"3": "Thiamine"}, "506": {"2": "Fructokinase deficiency"}, "507": {"2": "Pyruvate carboxylase"}, "508": {"2": "Debranching enzyme", "4": "Glucose-6-phosphatase", "5": "Muscle glycogen phosphorylase"}, "510": {"0": "Type 1 = β-cells destroyed"}, "701": {"1": "Polymerase builds only 5'→3'", "4": "Nucleotide excision repair", "5": "Mismatch repair"}, "703": {"5": "ADP-ribosylating eEF-2"}, "705": {"2": "Each step of the cascade activates many of the next"}, "706": {"0": "Ligand-gated ion channel", "1": "It locks Gs on", "3": "IP₃ and DAG"}, "707": {"3": "It recruits JAK"}, "709": {"4": "Acromegaly"}, "710": {"5": "Parathyroids damaged"}, "711": {"5": "PNMT is induced by cortisol"}, "712": {"0": "DHT drives external genitalia", "1": "It makes estradiol from testosterone"}, "713": {"0": "Hypothalamus", "2": "Diabetes insipidus"}, "714": {"1": "More ATP closes K-ATP channels", "2": "It drives K⁺ into cells", "5": "Gut incretins boost insulin release"}, "716": {"0": "Intracellular"}, "717": {"2": "Bone, as hydroxyapatite", "3": "Phosphate", "4": "Lysyl oxidase"}, "718": {"0": "Both parts are regulated", "1": "Lungs faster; kidneys more powerful", "5": "Respiratory alkalosis"}, "719": {"1": "Xa + Va convert prothrombin to thrombin"}, "720": {"0": "Respiratory burst: NADPH oxidase", "3": "Platelets have no nucleus"}, "722": {"0": "It switches from the tense to the relaxed state", "1": "Hb's 4 subunits cooperate", "2": "HbF binds 2,3-BPG poorly", "5": "HbS polymerises when deoxygenated", "6": "Fewer β chains"}, "723": {"2": "Add or expose a polar group", "5": "Glucuronidation"}, "725": {"3": "Red use oxygen and fat"}, "726": {"5": "Type I collagen"}, "727": {"1": "RANKL activates them", "2": "Increasing gut calcium absorption", "3": "It blocks RANKL", "4": "Vitamin D deficiency"}, "728": {"2": "Glutamate decarboxylase turns glutamate into GABA"}, "826": {"4": "They enter lymph and reach blood via the thoracic duct"}, "827": {"8": "apoB-48 lacks the receptor-binding domain"}, "828": {"0": "Inside adipocytes", "1": "Hormone-sensitive lipase", "3": "Liver glycerol kinase", "11": "B12"}, "829": {"3": "No insulin at all"}, "830": {"3": "Acetyl-CoA carboxylase making malonyl-CoA", "7": "Pantothenic acid"}, "831": {"2": "TXA₂ makes platelets stick", "4": "COX-1 always on; COX-2 induced in inflammation", "6": "They inhibit phospholipase A₂"}, "832": {"1": "ATGL", "3": "Phosphatidylcholine", "4": "GM2 ganglioside"}, "833": {"4": "apoB-100"}, "834": {"1": "Humans can't break the steroid ring", "2": "7α-Hydroxylase", "6": "Cholesterol side-chain cleavage to pregnenolone", "7": "7-Dehydrocholesterol", "8": "They block phospholipase A₂"}, "835": {"4": "Leptin resistance"}, "836": {"0": "Endothelial injury", "4": "Type I"}, "837": {"1": "Stomach acid", "2": "It activates trypsin"}, "838": {"1": "B6"}, "839": {"0": "CO₂ is removed", "4": "Tyrosine hydroxylase", "6": "Phaeochromocytoma"}, "840": {"0": "Glutamate dehydrogenase", "1": "Gut bacteria release NH₃", "4": "As alanine"}, "841": {"2": "Excess Phe disrupts brain metabolism", "4": "Homogentisate dioxygenase"}, "842": {"0": "PNMT", "4": "Tryptophan is a source of niacin"}, "843": {"2": "Donates methyl groups", "4": "It blocks DHFR"}, "844": {"0": "Branched-chain"}, "845": {"2": "Glycerol"}, "847": {"3": "They use up liver heme"}, "848": {"0": "Fe²⁺ via DMT1", "2": "There's no excretion pathway", "5": "Haemochromatosis", "8": "Adds glucuronic acid", "13": "Obstructive jaundice"}, "849": {"2": "Making AMP needs GTP", "4": "Cell breakdown releases purines"}, "850": {"2": "It blocks thymidylate synthase", "3": "The ring is built first"}});

/* pass 2: right answers trimmed to the same length as the wrong ones */
(function(p){for(const id in p)for(const i in p[id]){const q=window.MCQ[id][i];if(!q)continue;if(!q.why.startsWith(q.o[0]))q.why=q.o[0]+". "+q.why;q.o[0]=p[id][i];}})({"401": {"5": "Linoleic and α-linolenic acid"}, "403": {"4": "The peptide bonds"}, "406": {"0": "Substrate is plentiful, no product yet"}, "407": {"0": "The enzyme denatures", "3": "It blocks COX for good; no new COX made"}, "408": {"0": "Intermediates are passed on directly", "1": "The rate-limiting first step"}, "409": {"0": "It must have leaked from damaged cells", "3": "Cholestasis"}, "410": {"1": "No HGPRT, so the feedback brake is lost"}, "411": {"0": "Low thiamine (TPP) for PDH", "7": "Collagen can't be hydroxylated"}, "412": {"0": "Rods need 11-cis-retinal in rhodopsin", "1": "A is stored in liver; C is excreted", "2": "The kidney can't make calcitriol", "3": "It stops lipid peroxidation"}, "413": {"4": "By coupling to ATP hydrolysis"}, "414": {"3": "To release energy in small steps"}, "415": {"0": "Pyruvate kinase", "4": "It uncouples, so energy becomes heat"}, "416": {"1": "Thermogenin leaks protons", "4": "It makes DNA-binding epoxides"}, "417": {"2": "Phagocytes can't make the respiratory burst", "4": "Low NADPH, so glutathione runs out"}, "501": {"0": "Many fuels end as acetyl-CoA", "1": "Irreversible steps use different enzymes"}, "502": {"0": "It breaks down and also builds", "5": "It refills oxaloacetate"}, "503": {"3": "Its charged phosphate can't get out", "4": "Lactose pulls water into the gut"}, "504": {"0": "It's the first committed step", "3": "LDH regenerates NAD⁺ for glycolysis", "4": "PDH needs TPP, so lactate forms", "5": "Brain uses a FAD shuttle"}, "505": {"2": "They're recycled to glycolysis"}, "506": {"1": "Fructose-1-P traps phosphate", "4": "Galactose-1-P and galactitol are toxic"}, "507": {"0": "PDH is irreversible", "3": "Muscle lactate → liver glucose → muscle"}, "508": {"0": "Many ends for fast use"}, "509": {"2": "Gluconeogenesis", "3": "The brain switches to ketones", "4": "Contraction moves GLUT4"}, "510": {"1": "Glucose in urine drags water", "2": "Glycated haemoglobin (3 months)", "3": "Unchecked lipolysis floods the liver", "4": "Muscle and fat are broken down"}, "701": {"0": "One old and one new strand"}, "702": {"2": "Protects mRNA for the ribosome", "3": "Alternative splicing of exons"}, "703": {"1": "Aminoacyl-tRNA synthetases"}, "704": {"1": "Loosens chromatin", "3": "IRE–IRP binding on the mRNA"}, "705": {"2": "Cascade amplification"}, "707": {"2": "Ras stuck 'on'"}, "708": {"0": "The right receptor", "2": "Estradiol causing the LH surge", "3": "They diffuse out as soon as made"}, "709": {"3": "They share the same α-subunit"}, "710": {"1": "T3", "2": "T3 raises metabolic rate", "4": "Bone, kidney and calcitriol effects"}, "711": {"2": "Cortisol drives gluconeogenesis", "3": "No aldosterone to excrete K⁺"}, "712": {"2": "Positive feedback → LH surge", "3": "Progesterone", "4": "Placental lactogen"}, "713": {"1": "V2 → aquaporin-2 insertion", "3": "Hyponatraemia", "4": "Positive feedback (Ferguson reflex)"}, "715": {"2": "Emulsify fat, form micelles", "3": "Pancreatic insufficiency", "4": "The pancreas digests itself"}, "716": {"2": "RAAS", "3": "Na⁺ loss in urine, vasodilation", "4": "Low albumin, low oncotic pressure", "5": "Both disturb heart rhythm"}, "717": {"0": "Resting membrane potential", "2": "Bone"}, "718": {"2": "NH₃ traps H⁺ as NH₄⁺", "3": "Respiratory compensation"}, "719": {"2": "It activates its own producers", "3": "Heparin acts via antithrombin", "4": "Fibrin was formed and broken"}, "720": {"1": "It supplies NADPH", "2": "Toxic metabolites kill lymphocytes", "4": "ADP receptors"}, "721": {"0": "No nucleus or mitochondria", "1": "Hb releases O₂ more easily", "2": "Red cells lack ATP", "3": "High unconj. bilirubin, low haptoglobin", "4": "Spectrin/ankyrin"}, "722": {"0": "Tense to relaxed state", "4": "Histidines take up H⁺"}, "723": {"1": "Ammonia reaches the brain", "3": "It inhibits CYP3A4"}, "724": {"0": "SGLT2 carriers are saturated", "2": "Glutamine → NH₄⁺ + glucose", "4": "Low calcitriol, high PTH"}, "725": {"0": "Ca²⁺ binds troponin C", "2": "Creatine phosphate", "4": "Ca²⁺–calmodulin activates MLCK"}, "726": {"0": "Only glycine fits inside the helix", "2": "Elastin", "3": "They're very negative and hold water", "4": "GAGs, from a missing lysosomal enzyme"}, "728": {"0": "Fatty acids can't cross the BBB", "2": "Glutamate decarboxylase (PLP)", "3": "ACh builds up", "4": "cGMP falls and Na⁺ channels close"}, "826": {"0": "They give lipase more surface", "1": "1 and 3", "3": "Rebuilt into TAG in chylomicrons", "4": "They go through lymph first"}, "827": {"3": "LCAT esterifies cholesterol", "4": "It's not made in adult liver", "5": "IDL → LDL and HDL", "7": "Swaps CE from HDL for TAG", "8": "It lacks the binding domain"}, "828": {"2": "It dephosphorylates HSL", "4": "2", "5": "Acyl-CoA can't cross the membrane", "8": "No ketones and no gluconeogenesis"}, "830": {"0": "The inner membrane blocks it", "4": "It signals plenty of fuel"}, "831": {"0": "Membrane phospholipids", "1": "EPA eicosanoids are calmer"}, "833": {"2": "It goes to the nucleus, more receptors", "3": "More LDL receptors", "7": "Unregulated scavenger uptake"}, "834": {"5": "More cholesterol becomes bile acid", "6": "Side-chain cleavage (P450scc)", "9": "Positive estradiol feedback", "10": "Low renal perfusion", "12": "Keep Na⁺, excrete K⁺"}, "835": {"0": "Mitochondria with thermogenin", "3": "It inhibits neuropeptide Y", "5": "It's linked to insulin resistance", "8": "High NADH, poor VLDL export"}, "836": {"2": "Unregulated oxLDL uptake", "3": "Rupture → thrombus"}, "837": {"4": "They must change level quickly", "5": "Mannose-6-phosphate"}, "838": {"3": "Glutamate dehydrogenase"}, "839": {"3": "Darkness activates it"}, "840": {"2": "It drains α-ketoglutarate", "7": "Via fumarate and aspartate", "8": "More NH₃ to dispose of"}, "841": {"0": "They become only acetyl-CoA"}, "843": {"0": "Steady production, kidney clearance"}, "845": {"4": "Gluconeogenesis and lipolysis"}, "847": {"1": "It moves between compartments", "5": "Abdominal pain attacks", "7": "ALA dehydratase"}, "848": {"3": "It destroys ferroportin", "4": "Low ferritin, high TIBC", "10": "Stercobilin", "12": "Unconjugated up, none in urine", "14": "It makes it water-soluble"}, "849": {"1": "It reuses bases", "5": "No salvage, so PRPP piles up"}, "850": {"0": "By ribonucleotide reductase", "1": "To keep the four balanced", "5": "Salvage bypasses the block", "6": "Carbamoyl phosphate leaks out"}});
