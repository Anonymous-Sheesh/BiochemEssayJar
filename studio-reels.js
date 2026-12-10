/* Animated "what would happen if…" reels. Each line = one voice clip + where every actor moves.
   Actors keep their identity between lines, so they glide, grow, merge and split (CSS transitions). */
window.STUDIO = [
{ id: "t1-blender", essay: 401, title: "What if you threw a human in a blender?", bg: "#fde8d7", lines: [
 { say: "What would happen if you threw a human into a giant blender? Science, obviously.", cap: "What if you blended a **human**? 🧪", a: { h: ["🧍", 50, 45, 3], bl: ["🌀", 50, 80, 0.1, 0, 0] } },
 { say: "Into the blender he goes. Whirrr.", cap: "Into the **blender**…", a: { h: ["🧍", 50, 72, 1.6, 720], bl: ["🌀", 50, 78, 3, 0, 1, "spin"] } },
 { say: "First thing you notice? The soup is mostly water. About sixty percent of an adult. A newborn? Eighty percent. Babies are basically juice boxes.", cap: "**60%** water (adult) · **80%** (newborn)", a: { h: ["🧍", 50, 72, 0, 0, 0], bl: ["🌀", 50, 85, 0.6, 0, 0.4], w: ["💧", 50, 40, 4, 0, 1, "pulse"], b: ["🍼", 78, 22, 1.4, 0, 1, "bob"] } },
 { say: "Filter out the water, and only four big families of molecules are left.", cap: "Only **4 families** left", a: { w: ["💧", 15, 12, 0.8], b: ["🍼", 85, 12, 0] } },
 { say: "Sugars. Fats. Proteins. And DNA and RNA, the nucleic acids. That's the whole cast. No bonus characters.", cap: "**carbs** · **lipids** · **proteins** · **nucleic acids**", a: { c: ["🍬", 25, 40, 2, 0, 1, "pop"], l: ["🧈", 75, 40, 2, 0, 1, "pop"], p: ["🧱", 25, 68, 2, 0, 1, "pop"], n: ["🧬", 75, 68, 2, 0, 1, "pop"] } },
 { say: "And here's the trick. Small pieces snap together like LEGO by kicking out one water molecule. That's called condensation.", cap: "click = lose a water = **condensation**", a: { c: ["🍬", 42, 50, 2], c2: ["🍬", 58, 50, 2, 0, 1], wo: ["💧", 50, 50, 1.2, 0, 1, "eject"], l: ["🧈", 85, 15, 0.8], p: ["🧱", 15, 15, 0.8], n: ["🧬", 85, 85, 0.8] } },
 { say: "Add the water back, and they snap apart. That's hydrolysis. That's literally what digestion is.", cap: "add water = break = **hydrolysis**", a: { c: ["🍬", 25, 50, 2], c2: ["🍬", 75, 50, 2], wo: ["💧", 50, 50, 1.6, 0, 1, "pulse"] } },
 { say: "So remember: mostly water, four families, and they click by losing water. Easy marks.", cap: "🧠 **water** · **4 families** · **condensation**", a: { wo: ["💧", 50, 30, 2], c: ["🍬", 30, 60, 1.4], c2: ["🍬", 70, 60, 1.4] } }
]},
{ id: "t1-paper", essay: 401, title: "Why can't you digest a piece of paper?", bg: "#e6efd9", lines: [
 { say: "Paper is made of glucose. The same glucose that's in bread. So why can't you eat a notebook for lunch?", cap: "Paper = **glucose**… so why can't we eat it? 📄", a: { pa: ["📄", 50, 40, 4, -8, 1, "bob"], br: ["🍞", 50, 78, 0] } },
 { say: "Let's zoom in on one glucose. It's a carbon chain, and in water it bites its own tail and curls into a ring.", cap: "glucose **bites its own tail** → ring", a: { pa: ["📄", 50, 15, 0.8, 0, 0.3], g: ["🐍", 50, 50, 4, 0, 1, "curl"] } },
 { say: "The carbon that did the biting is called the anomeric carbon. Remember that name.", cap: "the biting carbon = **anomeric carbon**", a: { g: ["⭕", 50, 50, 4, 0, 1, "pop"], x: ["📍", 64, 38, 1.6, 0, 1, "bob"] } },
 { say: "Its OH group can point down. That's alpha. Or it can point up. That's beta.", cap: "OH down = **α** · OH up = **β**", a: { g: ["⭕", 50, 45, 3], x: ["📍", 64, 30, 0], dn: ["⬇️", 35, 72, 2, 0, 1, "pop"], up: ["⬆️", 65, 72, 2, 0, 1, "pop"] } },
 { say: "Bread starch links its glucoses with alpha bonds. Paper's cellulose uses beta bonds.", cap: "starch = **α-bonds** · cellulose = **β-bonds**", a: { g: ["⭕", 50, 15, 1], dn: ["🍞", 28, 55, 3, 0, 1, "pop"], up: ["📄", 72, 55, 3, 0, 1, "pop"] } },
 { say: "Your digestive enzymes are scissors that only fit alpha bonds. Beta bonds? The scissors just slide off.", cap: "our enzymes cut **only α** ✂️", a: { s: ["✂️", 28, 35, 2.4, -20, 1, "snip"], dn: ["🍞", 28, 62, 2.4, 0, 0.5], up: ["📄", 72, 62, 2.4, 0, 1, "shake"] } },
 { say: "So cellulose passes straight through you as fibre. Your gut said: not my problem.", cap: "cellulose → **fibre** 💀", a: { s: ["✂️", 15, 15, 0.8], up: ["📄", 50, 90, 2, 360, 1, "fall"], dn: ["🍞", 50, 20, 0] } },
 { say: "Exam version: alpha versus beta at the anomeric carbon decides if we can digest it.", cap: "🧠 **anomeric carbon** · **α vs β** · **cellulose**", a: { up: ["📄", 70, 60, 1.6, 0, 1], g: ["⭕", 30, 60, 1.6, 0, 1] } }
]},
{ id: "t2-zwitter", essay: 402, title: "The molecule that's positive AND negative", bg: "#f3dbe0", lines: [
 { say: "Meet the amino acid. He's got a body, two hands, a hat, and an outfit.", cap: "meet the **amino acid** 🕺", a: { m: ["🕺", 50, 50, 5, 0, 1, "pop"] } },
 { say: "Left hand: an amino group. Right hand: a carboxyl group. The outfit is the R group, and it's what makes all twenty different.", cap: "**amino** 🤚 · **carboxyl** ✋ · outfit = **R group**", a: { m: ["🕺", 50, 50, 4], L: ["🅰️", 22, 45, 1.6, 0, 1, "pop"], R: ["©️", 78, 45, 1.6, 0, 1, "pop"], o: ["👕", 50, 78, 1.6, 0, 1, "pop"] } },
 { say: "Now drop him in water. The carboxyl hand throws away a hydrogen and turns negative.", cap: "carboxyl drops H⁺ → **negative**", a: { R: ["➖", 78, 45, 2, 0, 1, "pop"], hp: ["⚪", 90, 20, 1, 0, 1, "eject"] } },
 { say: "The amino hand catches a hydrogen and turns positive.", cap: "amino grabs H⁺ → **positive**", a: { L: ["➕", 22, 45, 2, 0, 1, "pop"], hp: ["⚪", 22, 45, 0.3, 0, 0] } },
 { say: "So he's positive and negative at the same time. Two-faced king. That's a zwitterion.", cap: "both at once = **zwitterion** 🎭", a: { m: ["🎭", 50, 50, 4.5, 0, 1, "pulse"] } },
 { say: "Which means he can act as an acid or a base, depending on the vibe. That's amphoteric.", cap: "acid OR base = **amphoteric**", a: { L: ["🍋", 22, 45, 2], R: ["🧼", 78, 45, 2] } },
 { say: "And at one exact pH, plus and minus cancel out. He stops moving in an electric field. That pH is the isoelectric point.", cap: "net charge 0 = **isoelectric point (pI)**", a: { m: ["🧘", 50, 50, 4.5, 0, 1, "bob"], L: ["➕", 30, 45, 1.4], R: ["➖", 70, 45, 1.4], o: ["⚡", 50, 82, 1.6, 0, 0.4] } }
]}
];
