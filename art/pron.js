/* Pronunciation helper for On call: hold any word to see how to say it and hear it. */
(function () {
  const D = {
    glycolysis: "gly-KOL-uh-sis", gluconeogenesis: "gloo-koh-nee-oh-JEN-uh-sis", glycogen: "GLY-koh-jen", glycogenolysis: "gly-koh-juh-NOL-uh-sis", glycogenesis: "gly-koh-JEN-uh-sis",
    hexokinase: "hex-oh-KY-nayz", glucokinase: "gloo-koh-KY-nayz", phosphofructokinase: "fos-foh-fruk-toh-KY-nayz", aldolase: "AL-doh-layz", isomerase: "eye-SOM-er-ayz",
    dehydrogenase: "dee-hy-DROJ-uh-nayz", phosphoglycerate: "fos-foh-GLIS-er-ayt", enolase: "EE-noh-layz", pyruvate: "py-ROO-vayt", lactate: "LAK-tayt", kinase: "KY-nayz",
    phosphatase: "FOS-fuh-tayz", carboxylase: "kar-BOK-sih-layz", carboxykinase: "kar-bok-see-KY-nayz", oxaloacetate: "ok-suh-loh-ASS-uh-tayt", citrate: "SIT-rayt", isocitrate: "eye-soh-SIT-rayt",
    ketoglutarate: "kee-toh-GLOO-tuh-rayt", succinate: "SUK-sih-nayt", succinyl: "SUK-sih-nil", fumarate: "FYOO-muh-rayt", malate: "MAL-ayt", acetyl: "uh-SEE-til", coenzyme: "koh-EN-zyme",
    mitochondria: "my-toh-KON-dree-uh", mitochondrion: "my-toh-KON-dree-on", cytosol: "SY-toh-sol", cytoplasm: "SY-toh-plaz-um", cytochrome: "SY-toh-krohm", ubiquinone: "yoo-BIK-wih-nohn",
    oxidation: "ok-sih-DAY-shun", phosphorylation: "fos-for-ih-LAY-shun", decarboxylation: "dee-kar-bok-sih-LAY-shun", hydrolysis: "hy-DROL-uh-sis", catabolism: "kuh-TAB-uh-liz-um", anabolism: "uh-NAB-uh-liz-um",
    metabolism: "meh-TAB-uh-liz-um", enzyme: "EN-zyme", substrate: "SUB-strayt", allosteric: "al-oh-STEER-ik", isozyme: "EYE-soh-zyme", isoenzyme: "eye-soh-EN-zyme", apoenzyme: "ap-oh-EN-zyme", holoenzyme: "hol-oh-EN-zyme",
    cofactor: "KOH-fak-ter", michaelis: "mih-KAY-lis", menten: "MEN-ten", zwitterion: "TSVIT-er-eye-on", peptide: "PEP-tyde", denaturation: "dee-nay-chur-AY-shun", albumin: "al-BYOO-min",
    globulin: "GLOB-yoo-lin", hemoglobin: "HEE-moh-gloh-bin", myoglobin: "MY-oh-gloh-bin", porphyrin: "POR-fuh-rin", bilirubin: "bil-ih-ROO-bin", biliverdin: "bil-ih-VER-din", heme: "heem",
    thiamine: "THY-uh-min", riboflavin: "RY-boh-flay-vin", niacin: "NY-uh-sin", pyridoxine: "pir-ih-DOK-seen", cobalamin: "koh-BAL-uh-min", biotin: "BY-oh-tin", folate: "FOH-layt", ascorbic: "uh-SKOR-bik",
    pantothenic: "pan-toh-THEN-ik", tocopherol: "toh-KOF-er-ol", retinol: "RET-ih-nol", calciferol: "kal-SIF-er-ol", phylloquinone: "fil-oh-KWIN-ohn", carboxyglutamate: "kar-bok-see-GLOO-tuh-mayt",
    scurvy: "SKUR-vee", beriberi: "BER-ee-BER-ee", wernicke: "VER-nih-kuh", korsakoff: "KOR-suh-kof", pellagra: "puh-LAG-ruh", galactosemia: "guh-lak-toh-SEE-mee-uh", galactose: "guh-LAK-tohs",
    fructose: "FRUK-tohs", fructosuria: "fruk-toh-SYOOR-ee-uh", glucose: "GLOO-kohs", sucrose: "SOO-krohs", maltose: "MAWL-tohs", lactose: "LAK-tohs", lactase: "LAK-tayz", amylase: "AM-ih-layz",
    galactitol: "guh-LAK-tih-tol", transketolase: "trans-KEE-toh-layz", transaldolase: "trans-AL-doh-layz", ribulose: "RY-byoo-lohs", ribose: "RY-bohs", gluconolactone: "gloo-koh-noh-LAK-tohn",
    gluconate: "GLOO-koh-nayt", glutathione: "gloo-tuh-THY-ohn", hemolysis: "hee-MOL-uh-sis", thermogenin: "thur-MOJ-uh-nin", thermogenesis: "thur-moh-JEN-uh-sis", noradrenaline: "nor-uh-DREN-uh-lin",
    adipose: "AD-ih-pohs", triacylglycerol: "try-ay-sil-GLIS-er-ol", triglyceride: "try-GLIS-er-ide", glycerol: "GLIS-er-ol", lipoprotein: "lip-oh-PROH-teen", chylomicron: "ky-loh-MY-kron",
    cholesterol: "kuh-LES-ter-ol", phospholipid: "fos-foh-LIP-id", sphingolipid: "sfing-goh-LIP-id", ceramide: "SER-uh-mide", eicosanoid: "eye-KOH-suh-noyd", prostaglandin: "pros-tuh-GLAN-din",
    thromboxane: "throm-BOK-sayn", leukotriene: "loo-koh-TRY-een", arachidonic: "uh-rak-ih-DON-ik", ketone: "KEE-tohn", ketoacidosis: "kee-toh-ass-ih-DOH-sis", acetoacetate: "uh-see-toh-ASS-uh-tayt",
    hydroxybutyrate: "hy-drok-see-BYOO-tih-rayt", carnitine: "KAR-nih-teen", malonyl: "MAL-uh-nil", reductase: "rih-DUK-tayz", mevalonate: "meh-VAL-uh-nayt", statin: "STAT-in",
    transaminase: "trans-AM-ih-nayz", aminotransferase: "uh-mee-noh-TRANS-fer-ayz", deamination: "dee-am-ih-NAY-shun", ornithine: "OR-nih-theen", citrulline: "SIT-ruh-leen", arginine: "AR-jih-neen",
    argininosuccinate: "ar-jih-nee-noh-SUK-sih-nayt", glutamate: "GLOO-tuh-mayt", glutamine: "GLOO-tuh-meen", aspartate: "uh-SPAR-tayt", alanine: "AL-uh-neen", phenylalanine: "fen-il-AL-uh-neen",
    tyrosine: "TY-roh-seen", tryptophan: "TRIP-toh-fan", methionine: "meh-THY-oh-neen", homocysteine: "hoh-moh-SIS-teen", cysteine: "SIS-teen", histidine: "HIS-tih-deen", purine: "PYOOR-een",
    pyrimidine: "pih-RIM-ih-deen", xanthine: "ZAN-theen", allopurinol: "al-oh-PYOOR-ih-nol", phenylketonuria: "fen-il-kee-toh-NYOOR-ee-uh", alkaptonuria: "al-kap-toh-NYOOR-ee-uh",
    nucleotide: "NOO-klee-oh-tyde", nucleoside: "NOO-klee-oh-syde", polymerase: "puh-LIM-er-ayz", ligase: "LY-gayz", helicase: "HEE-lih-kayz", topoisomerase: "toh-poh-eye-SOM-er-ayz",
    transcription: "trans-KRIP-shun", translation: "trans-LAY-shun", ribosome: "RY-boh-sohm", codon: "KOH-don", anticodon: "an-tee-KOH-don", intron: "IN-tron", exon: "EK-son",
    receptor: "rih-SEP-ter", adenylate: "uh-DEN-ih-layt", cyclase: "SY-klayz", calmodulin: "kal-MOJ-uh-lin", inositol: "in-OH-sih-tol", diacylglycerol: "dy-ay-sil-GLIS-er-ol", sphingosine: "SFING-goh-seen",
    hypothalamus: "hy-poh-THAL-uh-mus", pituitary: "pih-TOO-ih-ter-ee", vasopressin: "vay-zoh-PRES-in", oxytocin: "ok-see-TOH-sin", aldosterone: "al-DOS-ter-ohn", cortisol: "KOR-tih-sol",
    calcitriol: "kal-sih-TRY-ol", calcitonin: "kal-sih-TOH-nin", parathyroid: "pair-uh-THY-royd", glucagon: "GLOO-kuh-gon", insulin: "IN-suh-lin", erythrocyte: "eh-RITH-roh-syte",
    thalassemia: "thal-uh-SEE-mee-uh", collagen: "KOL-uh-jen", elastin: "ih-LAS-tin", fibronectin: "fy-broh-NEK-tin", fibrillin: "fy-BRIL-in", glycosaminoglycan: "gly-kohs-uh-mee-noh-GLY-kan",
    proteoglycan: "proh-tee-oh-GLY-kan", mucopolysaccharidosis: "myoo-koh-pol-ee-sak-uh-rye-DOH-sis", biotransformation: "by-oh-trans-for-MAY-shun", xenobiotic: "zen-oh-by-OT-ik",
    acidosis: "ass-ih-DOH-sis", alkalosis: "al-kuh-LOH-sis", bicarbonate: "by-KAR-buh-nayt", natriuretic: "nay-tree-yoo-RET-ik", angiotensin: "an-jee-oh-TEN-sin", renin: "REE-nin",
    neurotransmitter: "noor-oh-TRANS-mit-er", acetylcholine: "uh-see-til-KOH-leen", dopamine: "DOH-puh-meen", serotonin: "ser-uh-TOH-nin", rhodopsin: "roh-DOP-sin", ammonia: "uh-MOH-nee-uh",
    urea: "yoo-REE-uh", creatinine: "kree-AT-ih-neen", superoxide: "soo-per-OK-syde", peroxide: "per-OK-syde", catalase: "KAT-uh-layz", peroxidase: "per-OK-sih-dayz", malondialdehyde: "mal-on-dy-AL-duh-hyde",
    homopolymer: "hoh-moh-POL-ih-mer", heteropolymer: "het-er-oh-POL-ih-mer", amphoteric: "am-foh-TER-ik", polyelectrolyte: "pol-ee-ih-LEK-troh-lyte", conjugate: "KON-juh-gayt", endergonic: "en-der-GON-ik", exergonic: "ek-ser-GON-ik"
  };
  // fallback: split into rough syllables so at least the chunks are clear
  const auto = (w) => { const s = w.toLowerCase().replace(/[^a-z]/g, ""); const parts = s.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?=[^aeiouy]))?/g) || [s]; const rest = s.slice(parts.join("").length); if (rest) parts[parts.length - 1] += rest; return parts.join("-"); };
  const say = (w, rate) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = "en-GB"; u.rate = rate; speechSynthesis.speak(u); } catch (e) {} };
  const show = (word, x, y) => { const key = word.toLowerCase().replace(/[^a-z0-9-]/g, ""); if (!key) return;
    const base = key.replace(/(es|s)$/, ""); const sp = D[key] || D[base] || auto(word); let el = document.getElementById("prPop"); if (!el) { el = document.createElement("div"); el.id = "prPop"; document.body.appendChild(el); }
    el.innerHTML = `<b>${word}</b><span class="pr-sp">${sp.replace(/([A-Z]{2,})/g, "<u>$1</u>")}</span><span class="pr-hint">say the <u>CAPITAL</u> part louder</span><div><button data-r="0.8">🔊 Say it</button><button data-r="0.5">🐢 Slower</button><button data-x>✕</button></div>`;
    el.style.left = Math.max(8, Math.min(innerWidth - 268, x - 130)) + "px"; el.style.top = Math.max(8, y - 150) + "px"; el.hidden = false;
    el.onclick = (ev) => { const b = ev.target.closest("button"); if (!b) return; if (b.dataset.x != null) { el.hidden = true; return; } say(word, +b.dataset.r); };
    say(word, 0.8); };
  const wordAt = (x, y) => { let node, off; if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (!r) return ""; node = r.startContainer; off = r.startOffset; } else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (!p) return ""; node = p.offsetNode; off = p.offset; } if (!node || node.nodeType !== 3) return "";
    const t = node.textContent; let a = off, b = off; const ok = (c) => /[A-Za-z0-9\-']/.test(c || ""); while (a > 0 && ok(t[a - 1])) a--; while (b < t.length && ok(t[b])) b++; return t.slice(a, b).replace(/^[-']+|[-']+$/g, ""); };
  let tm = null, sx = 0, sy = 0;
  const ZONE = ".call-room, .call-setup .lf-story";
  document.addEventListener("pointerdown", (ev) => { if (!ev.target.closest(ZONE) || ev.target.closest("button,a,input,#prPop")) return; sx = ev.clientX; sy = ev.clientY; clearTimeout(tm);
    tm = setTimeout(() => { const w = wordAt(sx, sy); if (w && w.length > 1) { try { getSelection().removeAllRanges(); } catch (e) {} show(w, sx, sy); } }, 450); }, true);
  ["pointerup", "pointercancel"].forEach((t) => document.addEventListener(t, () => clearTimeout(tm), true));
  document.addEventListener("pointermove", (ev) => { if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 12) clearTimeout(tm); }, true);
  document.addEventListener("contextmenu", (ev) => { if (ev.target.closest(ZONE)) ev.preventDefault(); }, true);
  document.addEventListener("pointerdown", (ev) => { const el = document.getElementById("prPop"); if (el && !el.hidden && !ev.target.closest("#prPop")) el.hidden = true; });
  // dotted underline on the hard words, so she knows she can hold them
  const HARD = (w) => { const k = w.toLowerCase(); return !!(D[k] || D[k.replace(/(es|s)$/, "")]) || (w.length >= 11 && /^[a-z]+$/i.test(w)); };
  const mark = (root) => { const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const nodes = []; while (tw.nextNode()) { const n = tw.currentNode; if (n.parentElement && !n.parentElement.closest(".pr-w,button,script,style")) nodes.push(n); }
    nodes.forEach((n) => { if (!/[A-Za-z]{6,}/.test(n.textContent)) return; const parts = n.textContent.split(/([A-Za-z][A-Za-z\-']+)/); if (!parts.some((p) => /^[A-Za-z]/.test(p) && HARD(p))) return; const f = document.createDocumentFragment();
      parts.forEach((p) => { if (/^[A-Za-z]/.test(p) && HARD(p)) { const s = document.createElement("span"); s.className = "pr-w"; s.textContent = p; f.appendChild(s); } else f.appendChild(document.createTextNode(p)); }); n.replaceWith(f); }); };
  new MutationObserver(() => { document.querySelectorAll(".call-room .lf-story:not([data-pr]), .call-room .call-q:not([data-pr])").forEach((el) => { el.dataset.pr = 1; mark(el); }); }).observe(document.documentElement, { childList: true, subtree: true });
})();
