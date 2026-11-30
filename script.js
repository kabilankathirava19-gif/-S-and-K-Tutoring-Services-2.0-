const LOGO = "https://i.postimg.cc/dtW3NT4b/SK-LOGO-jpeg.jpg";
const WA = "27638452735", EMAIL = "sktutoring28@gmail.com", IG = "sk_tutoring123", RATE = 60;
const waLink = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

const subjects = [
  ["Mathematics", "Core Concepts & Algebra", "Grades 4 - 9", "Building strong numeric reasoning, step-by-step problem-solving methods, and algebraic confidence.", ["Numbers & Operations", "Patterns & Algebra", "Geometry", "Measurement & Data Handling"]],
  ["English", "Grammar & Comprehension", "Grades 4 - 9", "Developing fluency in reading comprehension, formal writing structures, and language mechanics.", ["Reading Comprehension", "Grammar & Editing", "Creative Writing", "Vocabulary"]],
  ["Afrikaans (FAL)", "Language & Vocabulary", "Grades 4 - 9", "Mastering foundational rules, sentence structures, and oral/written comprehension.", ["STOMPI Rules", "Taal Rules", "Comprehension Passages", "Paragraph Writing"]],
  ["EMS", "Accounting & Economy Basics", "Grades 7 - 9", "Introducing double-entry accounting principles and basic macroeconomic concepts.", ["Accounting Equations", "Cash Receipts/Payments Journals", "General Ledger", "Entrepreneurship"]],
  ["Geography", "Mapwork", "Grades 4 - 9", "Mastering practical map skills, grid references, scale, and natural geography concepts.", ["Mapwork Skills", "Latitudes & Time Zones", "Climate & Weathering", "Settlement Studies"]],
  ["Biology", "Life Systems & Ecosystems", "Grades 4 - 9", "Exploring living systems, human biology, ecology, and biological processes.", ["Photosynthesis & Respiration", "Human Systems", "Ecosystems", "Cells & Life Processes"]],
  ["Physics", "Matter, Energy & Forces", "Grades 4 - 9", "Understanding how matter, energy and forces shape the world around us.", ["Matter & Materials", "Energy & Change", "Forces & Motion", "Electric Circuits"]],
  ["History", "Source Analysis", "Grades 4 - 9", "Learning to analyse sources, build arguments and write structured historical essays.", ["Source Analysis", "Essay Writing", "South African History", "World History"]],
  ["Technology", "Practical & Theory Study", "Grades 7 - 9", "Combining design thinking with technical theory and practical projects.", ["Design Process", "Structures", "Mechanical Systems", "Electrical Systems"]],
  ["Homework Support", "Daily Task Guidance", "Grades 4 - 9", "Guided support to complete daily tasks and projects with understanding.", ["Daily Homework", "Projects & Assignments", "Study Habits", "Time Management"]],
  ["Exam Preparation", "Revision Techniques", "Grades 4 - 9", "Structured revision and practice to walk into exams prepared and confident.", ["Past Papers", "Revision Plans", "Exam Technique", "Weak Area Drills"]],
].map(([title, tag, grade, description, focus]) => ({ title, tag, grade, description, focus }));

const tutors = [
  { name: "Kabilan Kathiravan", role: "Science & Mathematics Tutor", subjects: ["Mathematics", "Physics", "Technology", "History", "Geography", "Afrikaans"], photo: "https://i.postimg.cc/nhKQMQmk/Whats-App-Image-2026-07-03-at-2-30-30-PM-(3).jpg" },
  { name: "Shriyans Sharma", role: "Business & Mathematics Tutor", subjects: ["English", "Afrikaans", "EMS", "History", "Geography", "Mathematics"], photo: "https://i.postimg.cc/c4LBGHkV/Whats-App-Image-2026-07-03-at-2-02-40-PM-(1).jpg" },
  { name: "Achuma Nomana", role: "Mathematics & Science Tutor", subjects: ["Physics", "Biology", "Geography", "History", "Mathematics", "English"], photo: "https://i.postimg.cc/L5HwppG3/Whats-App-Image-2026-07-03-at-11-54-09-AM.jpg" },
  { name: "Luke", role: "Afrikaans & Mathematics Tutor", subjects: ["Mathematics", "English", "Afrikaans", "Physics", "Biology", "History", "Geography"], photo: "luke.png" },
];

const staticReviews = [
  { name: "Jaiden", rating: 5, comment: "My marks improved by 30% thanks to S&K!" },
  { name: "Leyla", rating: 5, comment: "Achuma is an incredible tutor, highly recommend." },
  { name: "Sarah M. (Parent)", rating: 5, comment: "S&K Tutoring helped my Grade 7 son improve his Math marks from 55% to 78% in just one term! Highly recommended." },
  { name: "Jason K. (Grade 9 Student)", rating: 5, comment: "The tutors are patient and explain complex Science topics in a way that actually makes sense." },
];

const faqs = [
  ["How much does tutoring cost?", "A flat rate of R60 per hour across all subjects and grades."],
  ["How do payments work?", "Invoices are sent at the end of every month. Your monthly total is calculated dynamically based strictly on the number of lessons your child attended."],
  ["How do online lessons work?", "Online lessons are conducted via interactive video calls where we share screens, work through digital whiteboards, and provide real-time feedback on exercises."],
  ["Where do in-person sessions take place?", "Please contact us directly via WhatsApp to coordinate specific arrangements, locations, and travel spaces."],
  ["What learning materials are included?", "We provide curated worksheets, practice questions, and specific exam-preparation reviews targeting identified areas of weakness."],
  ["Which grades do you tutor?", "We specialise in personalised academic support for learners in Grades 4 through 9."],
];

/* ---------- Splash, header, footer ---------- */
document.body.insertAdjacentHTML("afterbegin", `<div class="splash" role="status" aria-label="Loading S&K Tutoring"><div class="center"><img src="${LOGO}" alt=""><h1 class="chrome">S&amp;K Tutoring</h1><p class="muted small">Empowering learners to succeed</p><div class="sbar"><div></div></div></div></div>`);
if (sessionStorage.getItem("sk-splash")) $(".splash").remove();
else { sessionStorage.setItem("sk-splash", "1"); setTimeout(() => $(".splash").classList.add("out"), 650); setTimeout(() => $(".splash")?.remove(), 1050); }

const page = location.pathname.split("/").pop() || "index.html";
const links = [["index.html", "Home"], ["subjects.html", "Subjects"], ["tutors.html", "Tutors"], ["pricing.html", "Pricing & Enquire"], ["reviews.html", "Reviews"], ["faq.html", "FAQ & Payments"]];
const navLinks = links.map(([h, l]) => `<a href="${h}" class="${page === h || page === h.replace(".html", "") ? "active" : ""}">${esc(l)}</a>`).join("");
$("#header").outerHTML = `<header class="site"><div class="bar"><a href="index.html" class="brand"><img src="${LOGO}" alt="S&K Tutoring logo">S&amp;K Tutoring</a>
<nav class="nav">${navLinks}<a href="pricing.html#enquire" class="btn-primary">Enquire Now</a></nav>
<button class="burger" aria-label="Menu">☰</button></div><nav class="mnav">${navLinks}</nav></header>`;
$(".burger").onclick = () => { const o = $(".mnav").classList.toggle("open"); $(".burger").textContent = o ? "✕" : "☰"; };

const hi = "Hi S&K Tutoring, I'd like to enquire about lessons.";
$("#footer").outerHTML = `<footer><div class="fgrid"><div><p class="display fg" style="font-size:1.1rem;margin:0"><b>S&amp;K Tutoring Services</b></p><p>Empowering learners in Grades 4–9 to succeed.</p></div>
<div><b class="fg">Contact Us</b><a target="_blank" rel="noopener" href="${waLink(hi)}">💬 063 845 2735</a><a href="mailto:${EMAIL}">✉️ ${EMAIL}</a><a target="_blank" rel="noopener" href="https://instagram.com/${IG}">📷 @${IG}</a></div>
<p class="r">"Let's achieve your goals together! ❤️"<br>© ${new Date().getFullYear()} S&amp;K Tutoring</p></div></footer>
<a class="fab btn-primary" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" href="${waLink(hi)}">💬</a>`;

/* ---------- Tilt ---------- */
function bindTilt(root = document) {
  $$(".tilt > *", root).forEach((el) => {
    el.onmousemove = (e) => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(10px)`; };
    el.onmouseleave = () => (el.style.transform = "");
  });
}

/* ---------- 3D scene ---------- */
const scene = $("#scene");
if (scene) {
  const cubes = [[110, 0, "right:8%;top:14%", 0], [60, 1, "left:6%;top:22%", -2], [80, 0, "bottom:14%;left:14%", -4], [44, 1, "bottom:22%;right:18%", -1], [34, 0, "right:38%;top:8%", -3]];
  scene.innerHTML = `<div class="scene-in">${cubes.map(([s, silver, pos, d]) => {
    const h = s / 2, faces = [`translateZ(${h}px)`, `rotateY(180deg) translateZ(${h}px)`, `rotateY(90deg) translateZ(${h}px)`, `rotateY(-90deg) translateZ(${h}px)`, `rotateX(90deg) translateZ(${h}px)`, `rotateX(-90deg) translateZ(${h}px)`];
    return `<div class="cube" style="width:${s}px;height:${s}px;${pos};animation-delay:${d}s"><div class="cube-in">${faces.map((t) => `<div class="face ${silver ? "silver" : ""}" style="transform:${t}"></div>`).join("")}</div></div>`;
  }).join("")}</div>`;
  window.addEventListener("mousemove", (e) => { const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; $(".scene-in").style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 20}deg)`; });
}

/* ---------- Chips ---------- */
$$("[data-chips]").forEach((el) => (el.innerHTML = el.dataset.chips.split("|").map((c) => `<span class="glass chip">${c}</span>`).join("")));

/* ---------- Subjects ---------- */
$$(".subject-grid").forEach((g) => {
  g.innerHTML = subjects.map((s, i) => `<div class="tilt"><div><button class="glass subj" data-i="${i}"><p class="t">${esc(s.title)}</p><p class="s">${esc(s.tag)}</p><p class="c">Click for more info →</p></button></div></div>`).join("");
  $$(".subj", g).forEach((b) => (b.onclick = () => openSubject(subjects[b.dataset.i])));
});
function openSubject(s) {
  const m = document.createElement("div");
  m.className = "modal";
  m.innerHTML = `<div class="glass glow box"><button class="close" aria-label="Close">✕</button><p class="eyebrow">${esc(s.grade)}</p><h3 style="font-size:1.5rem;margin-top:.5rem">${esc(s.title)}</h3><p class="muted">${esc(s.description)}</p><ul class="focus">${s.focus.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>`;
  m.onclick = (e) => { if (e.target === m || e.target.closest(".close")) m.remove(); };
  document.body.append(m);
}

/* ---------- Calculator ---------- */
$$(".calculator").forEach((c) => {
  c.className = "glass glow panel calculator";
  c.innerHTML = `<h3>Lesson Cost Calculator</h3><p class="muted small" style="margin:.25rem 0 0">1 hour session = R${RATE}</p>
<label>Hours per session: <b class="glowtxt h">1</b><input type="range" class="hr" min="0.5" max="3" step="0.5" value="1"></label>
<label>Sessions per week: <b class="glowtxt w">2</b><input type="range" class="wk" min="1" max="7" value="2"></label>
<div class="boxes"><div><p class="muted small">Per session</p><p class="v ps"></p></div><div class="hl"><p class="muted small">Est. per month</p><p class="v glowtxt pm"></p></div></div>
<p class="muted" style="font-size:.75rem">Estimate based on 4 weeks. You're only billed for lessons attended.</p>`;
  const upd = () => { const h = +$(".hr", c).value, w = +$(".wk", c).value; $(".h", c).textContent = h; $(".w", c).textContent = w; $(".ps", c).textContent = "R" + h * RATE; $(".pm", c).textContent = "R" + h * RATE * w * 4; };
  $(".hr", c).oninput = $(".wk", c).oninput = upd; upd();
});

/* ---------- Enquiry form (sends via WhatsApp) ---------- */
$$(".enquiry").forEach((root) => {
  const d = { parent_name: "", contact_number: "", child_grade: "", subject: "", preferred_tutor: "No preference" };
  let step = 0, err = "";
  const render = () => {
    const steps = ["Parent", "Learner", "Tutor"].map((s, i) => `<div class="${i <= step ? "on" : ""}"><div class="b"></div><p>${i + 1}. ${s}</p></div>`).join("");
    let body = "";
    if (step === 0) body = `<input class="field" name="parent_name" placeholder="Parent name" maxlength="100" value="${esc(d.parent_name)}"><input class="field" name="contact_number" type="tel" placeholder="Contact number" maxlength="20" value="${esc(d.contact_number)}">`;
    if (step === 1) body = `<select class="field" name="child_grade"><option value="">Child's grade</option>${[4, 5, 6, 7, 8, 9].map((g) => `<option ${d.child_grade === "Grade " + g ? "selected" : ""}>Grade ${g}</option>`).join("")}</select>
<select class="field" name="subject"><option value="">Subject needed</option>${subjects.map((s) => `<option ${d.subject === s.title ? "selected" : ""}>${esc(s.title)}</option>`).join("")}</select>`;
    if (step === 2) body = `<div class="tgrid">${["No preference", ...tutors.map((t) => t.name)].map((n) => `<button type="button" class="tbtn ${d.preferred_tutor === n ? "sel" : ""}" data-t="${esc(n)}">${esc(n)}</button>`).join("")}</div>`;
    root.className = "glass glow panel enquiry";
    root.innerHTML = `<div class="steps">${steps}</div>${body}${err ? `<p class="err">${esc(err)}</p>` : ""}
<div class="between"><button class="btn btn-ghost back" ${step === 0 ? "disabled" : ""}>Back</button><button class="btn btn-primary next">${step < 2 ? "Next" : "Send Enquiry"}</button></div>`;
    $$(".field", root).forEach((f) => (f.oninput = f.onchange = () => (d[f.name] = f.value)));
    $$(".tbtn", root).forEach((b) => (b.onclick = () => { d.preferred_tutor = b.dataset.t; render(); }));
    $(".back", root).onclick = () => { step--; err = ""; render(); };
    $(".next", root).onclick = next;
  };
  const next = () => {
    err = "";
    if (step === 0) {
      if (!d.parent_name.trim()) err = "Please enter your name";
      else if (!/^[+\d\s()-]{6,20}$/.test(d.contact_number.trim())) err = "Enter a valid contact number";
    }
    if (step === 1) { if (!d.child_grade) err = "Choose a grade"; else if (!d.subject) err = "Choose a subject"; }
    if (err) return render();
    if (step < 2) { step++; return render(); }
    const msg = `Hi S&K Tutoring! New enquiry:\nParent: ${d.parent_name.trim()}\nContact: ${d.contact_number.trim()}\nGrade: ${d.child_grade}\nSubject: ${d.subject}\nPreferred tutor: ${d.preferred_tutor}`;
    window.open(waLink(msg), "_blank");
    root.innerHTML = `<div class="center"><div class="tick">✓</div><h3 style="margin-top:1rem">Enquiry ready!</h3><p class="muted">Just press send in WhatsApp. We'll contact you shortly on ${esc(d.contact_number)}.</p></div>`;
  };
  render();
});

/* ---------- Reviews (new reviews saved in this browser) ---------- */
$$(".reviews").forEach((root) => {
  const saved = () => JSON.parse(localStorage.getItem("sk-reviews") || "[]");
  let rating = 5;
  const card = (r) => `<figure class="glass rev"><div class="stars">${"★".repeat(r.rating)}</div><blockquote>"${esc(r.comment)}"</blockquote><figcaption>— ${esc(r.name)}</figcaption></figure>`;
  const drawTrack = () => { const list = [...saved(), ...staticReviews]; $(".track", root).innerHTML = [...list, ...list].map(card).join(""); };
  root.innerHTML = `<div class="marquee"><div class="track"></div></div>
<form class="glass rform"><h3 style="font-size:1.25rem">Leave a Review</h3><div style="margin-top:1rem"><span class="muted small">Your Rating: </span>${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="star" data-n="${n}" aria-label="${n} stars">★</button>`).join("")}</div>
<input class="field" maxlength="60" name="name" placeholder="Your name"><textarea class="field" maxlength="500" rows="3" name="comment" placeholder="Your review"></textarea>
<button class="btn btn-primary" style="margin-top:1rem;padding:.75rem 1.5rem">Submit Review</button><p class="muted small msg"></p></form>`;
  const stars = () => $$(".star", root).forEach((s) => s.classList.toggle("on", +s.dataset.n <= rating));
  $$(".star", root).forEach((s) => (s.onclick = () => { rating = +s.dataset.n; stars(); }));
  $("form", root).onsubmit = (e) => {
    e.preventDefault();
    const f = e.target, name = f.name.value.trim(), comment = f.comment.value.trim();
    if (!name || !comment) return ($(".msg", root).textContent = "Please add your name and a review (max 500 characters).");
    localStorage.setItem("sk-reviews", JSON.stringify([{ name, comment, rating }, ...saved()]));
    f.reset(); rating = 5; stars(); drawTrack();
    $(".msg", root).textContent = "Thank you! Your review has been added.";
  };
  stars(); drawTrack();
});

/* ---------- Tutors ---------- */
const tg = $("#tutors");
if (tg) {
  const filters = ["All", "Mathematics", "Physics", "English", "Afrikaans", "EMS", "Biology"];
  let cur = "All";
  const draw = () => {
    $("#filters").innerHTML = filters.map((x) => `<button class="btn ${x === cur ? "btn-primary" : "btn-ghost"}" data-f="${x}">${x === "All" ? "Show All Specialties" : x}</button>`).join("");
    $$("#filters button").forEach((b) => (b.onclick = () => { cur = b.dataset.f; draw(); }));
    tg.innerHTML = tutors.filter((t) => cur === "All" || t.subjects.includes(cur)).map((t) => `<div class="tilt"><article class="glass tutor"><img src="${t.photo}" alt="${esc(t.name)}"><h2>${esc(t.name)}</h2><p class="role">${esc(t.role)}</p><div class="tags">${t.subjects.map((s) => `<span>${esc(s)}</span>`).join("")}</div></article></div>`).join("");
    bindTilt(tg);
  };
  draw();
}

/* ---------- FAQ ---------- */
const fq = $("#faqs");
if (fq) {
  let open = 0;
  const draw = () => {
    fq.innerHTML = faqs.map(([q, a], i) => `<div class="glass faq ${open === i ? "open" : ""}"><button data-i="${i}">${esc(q)}<span class="chev">⌄</span></button>${open === i ? `<p>${esc(a)}</p>` : ""}</div>`).join("");
    $$("button", fq).forEach((b) => (b.onclick = () => { open = open === +b.dataset.i ? null : +b.dataset.i; draw(); }));
  };
  draw();
}

bindTilt();
