// Oxford Master Painters — classic edition.

const ENQUIRY_EMAIL = "info@oxfordmasterpainters.co.uk";
const WHATSAPP = "447577846896";
// Paste your Formspree form address here (e.g. "https://formspree.io/f/abcdwxyz") so enquiries arrive
// straight in your inbox. While it's empty, "Send enquiry" opens the visitor's own email app instead.
const FORM_ENDPOINT = "";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const NS = "http://www.w3.org/2000/svg";

const GOLD = "#C8AD72", NAVY = "#16392D", IVORY = "#F3EDE0";

/* ── The swatch fan ─────────────────────────────────────────────── */
// Blades are annular sectors around a pivot; each sits in its own group so it can fold shut and open.
function drawFan(svg, { cx, cy, r0, r1, spread, blades, stroke, sw, hub = true, labels = false }) {
  const n = blades.length, step = spread / n;
  const p = (r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const groups = [];
  blades.forEach((b, i) => {
    const fill = typeof b === "string" ? b : b.hex;
    const a0 = ((-spread / 2 + i * step) * Math.PI) / 180;
    const a1 = ((-spread / 2 + (i + 1) * step) * Math.PI) / 180;
    const mid = (-spread / 2 + (i + 0.5) * step);
    const [x0, y0] = p(r0, a0), [x1, y1] = p(r1, a0), [x2, y2] = p(r1, a1), [x3, y3] = p(r0, a1);
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "blade");
    g.style.setProperty("--close", `${-mid}deg`);
    g.style.transformOrigin = `${cx}px ${cy}px`;
    g.style.transitionDelay = `${(n - i) * 70}ms`;
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", `M${x0} ${y0} L${x1} ${y1} A${r1} ${r1} 0 0 1 ${x2} ${y2} L${x3} ${y3} A${r0} ${r0} 0 0 0 ${x0} ${y0}Z`);
    path.setAttribute("fill", fill);
    path.setAttribute("stroke", stroke);
    path.setAttribute("stroke-width", sw);
    path.setAttribute("stroke-linejoin", "round");
    g.appendChild(path);
    // fine "printed card" line near the outer edge of each swatch
    const rl = r1 - (r1 - r0) * 0.15;
    const [lx0, ly0] = p(rl, a0 + 0.035), [lx1, ly1] = p(rl, a1 - 0.035);
    const line = document.createElementNS(NS, "path");
    line.setAttribute("d", `M${lx0} ${ly0} A${rl} ${rl} 0 0 1 ${lx1} ${ly1}`);
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", stroke);
    line.setAttribute("stroke-width", sw * 0.45);
    line.setAttribute("opacity", ".75");
    g.appendChild(line);
    if (labels && b.name) {
      const rad = (mid * Math.PI) / 180;
      const [tx, ty] = p(r0 + (r1 - r0) * 0.55, rad);
      const t = document.createElementNS(NS, "text");
      t.setAttribute("class", "blade-label");
      t.setAttribute("text-anchor", "middle");
      t.setAttribute("dominant-baseline", "middle");
      // labels read outward from the pivot on both sides of the fan
      t.setAttribute("transform", `translate(${tx} ${ty}) rotate(${mid < 0 ? mid + 90 : mid - 90})`);
      t.setAttribute("fill", b.dark ? IVORY : NAVY);
      t.textContent = b.name.toUpperCase();
      g.appendChild(t);
      g.style.setProperty("--dx", `${Math.sin(rad) * 12}px`);
      g.style.setProperty("--dy", `${-Math.cos(rad) * 12}px`);
      g.dataset.name = b.name;
      g.dataset.hex = fill;
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "img");
      g.setAttribute("aria-label", b.name);
    }
    svg.appendChild(g);
    groups.push(g);
  });
  if (hub) {
    const c1 = document.createElementNS(NS, "circle");
    c1.setAttribute("cx", cx); c1.setAttribute("cy", cy); c1.setAttribute("r", r0 * 0.95); c1.setAttribute("fill", stroke);
    const c2 = document.createElementNS(NS, "circle");
    c2.setAttribute("cx", cx); c2.setAttribute("cy", cy); c2.setAttribute("r", r0 * 0.32); c2.setAttribute("fill", NAVY);
    svg.append(c1, c2);
  }
  return groups;
}

const DECK = [
  { name: "Summertown White", hex: "#EEE8DC" },
  { name: "Bodleian Stone",   hex: "#D8CCB4" },
  { name: "Headington Clay",  hex: "#B9A38D" },
  { name: "Magdalen Rose",    hex: "#C9AFA5" },
  { name: "Jericho Sage",     hex: "#A9AE9A" },
  { name: "Port Meadow",      hex: "#8C957C" },
  { name: "Isis Mist",        hex: "#B4BDB9" },
  { name: "Cowley Slate",     hex: "#6E777C", dark: true },
  { name: "Radcliffe Ink",    hex: "#27354B", dark: true },
  { name: "Christ Church Green", hex: "#0F2A21", dark: true },
];
const deck = $('[data-fan="deck"]');
const deckBlades = drawFan(deck, { cx: 260, cy: 318, r0: 26, r1: 300, spread: 150, blades: DECK, stroke: GOLD, sw: 1.2, labels: true });

/* ── Hero entrance ─────────────────────────────────────────────── */
const sky = $(".skyline__line");
if (sky) sky.style.setProperty("--len", Math.ceil(sky.getTotalLength()));
if (!reduceMotion) deck.setAttribute("data-closed", "");
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("is-loaded")));

/* ── A faint gold light that follows the pointer (mouse only) ──── */
if (matchMedia("(pointer: fine)").matches && !reduceMotion) {
  const glow = $(".glow");
  let x = innerWidth / 2, y = innerHeight / 3, gx = x, gy = y;
  addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; glow.classList.add("is-on"); }, { passive: true });
  (function follow() {
    gx += (x - gx) * 0.08; gy += (y - gy) * 0.08;
    glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
    requestAnimationFrame(follow);
  })();
}

/* ── Header, menu ──────────────────────────────────────────────── */
const hdr = $(".hdr");
addEventListener("scroll", () => hdr.classList.toggle("is-scrolled", scrollY > 30), { passive: true });

(() => {
  const btn = $(".hdr__menu"), menu = $("#menu");
  const close = () => {
    menu.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "Menu";
    setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 500);
  };
  btn.addEventListener("click", () => {
    if (btn.getAttribute("aria-expanded") === "true") return close();
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add("is-open"));
    btn.setAttribute("aria-expanded", "true");
    btn.textContent = "Close";
  });
  $$("a", menu).forEach((a) => a.addEventListener("click", close));
  addEventListener("keydown", (e) => e.key === "Escape" && close());
})();

/* ── Scroll reveals ────────────────────────────────────────────── */
(() => {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach((e) => e.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  els.forEach((e) => io.observe(e));
})();

/* ── Colour fan deck ───────────────────────────────────────────── */
// The fan folds shut when it leaves the screen and opens again every time it scrolls back into view.
if (!reduceMotion && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) setTimeout(() => deck.removeAttribute("data-closed"), 250);
    else { deck.setAttribute("data-closed", ""); deckBlades.forEach((b) => b.classList.remove("is-active")); }
  }, { threshold: 0.3 }).observe(deck);
}
(() => {
  const chip = $(".colours__chip"), name = $(".colours__name");
  const pick = (g) => {
    deckBlades.forEach((b) => b.classList.toggle("is-active", b === g));
    chip.style.background = g.dataset.hex;
    name.textContent = g.dataset.name;
  };
  deckBlades.forEach((g) => {
    g.addEventListener("mouseenter", () => pick(g));
    g.addEventListener("focus", () => pick(g));
    g.addEventListener("click", () => pick(g));
  });
})();

/* ── Reviews: gently alternate ─────────────────────────────────── */
(() => {
  const quotes = $$(".quote");
  if (quotes.length < 2 || reduceMotion) return;
  let i = 0;
  setInterval(() => {
    quotes[i].classList.remove("is-on");
    i = (i + 1) % quotes.length;
    quotes[i].classList.add("is-on");
  }, 6500);
})();

/* ── FAQ ───────────────────────────────────────────────────────── */
const FAQS = [
  ["How much will my job cost?", "Every job is different — the size of the rooms, the state of the surfaces and how much preparation is needed all change the price. That's why we don't guess from photos: we visit for free, look at the job properly, and give you an accurate written quote."],
  ["Is the visit and quote really free?", "Yes. The visit and the written quote are free, with no obligation to go ahead."],
  ["Can you use a specific paint brand or colour?", "Yes. Tell us the brand and colour name — Farrow & Ball, Little Greene, Dulux or any other — and we'll use it. Not sure yet? We're happy to talk colours and finishes at your home visit."],
  ["Do I need to move furniture or empty the room?", "No. We move and cover furniture, put dust sheets down and mask edges, then put everything back where it was. We'd just ask you to put away anything small, valuable or fragile before we start."],
  ["How long will it take?", "It depends on the size of the job and how much preparation it needs. You'll get a clear timeframe with your written quote, so you know when we'll start and finish."],
  ["Will there be a mess?", "We keep things tidy as we go and clean up before we leave. At the end we walk round the work with you, touch up anything you spot, and leave the place tidier than we found it."],
  ["Can you paint fresh plaster?", "Yes — once it's completely dry, which can take a few weeks depending on the thickness and the time of year. We then apply a thinned mist coat so the paint grips properly, followed by the finish coats."],
  ["Can you paint outside in winter?", "Exterior paint needs dry weather and mild temperatures to cure properly, so we plan outside work for the right conditions. Indoor painting can be done at any time of year."],
  ["Do you hang wallpaper?", "No — we specialise in paint. We're happy to paint walls after wallpaper has been removed, and to paint lining paper."],
  ["Which areas do you cover?", "Oxford and the surrounding towns and villages across Oxfordshire. If you're not sure whether we cover you, just ask."],
  ["How do I know you're reliable?", "We've passed up to 12 Checkatrade vetting checks and are rated 9.8 out of 10 from over 36 verified reviews. You can read every review on our Checkatrade page."],
];
(() => {
  const list = $("[data-faq]");
  FAQS.forEach(([q, a]) => {
    const d = document.createElement("details");
    d.className = "faq__item";
    const s = document.createElement("summary");
    s.textContent = q;
    s.appendChild(document.createElement("i"));
    const p = document.createElement("p");
    p.textContent = a;
    d.append(s, p);
    list.appendChild(d);
  });
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  });
  document.head.appendChild(ld);
})();

/* ── Enquiry form ──────────────────────────────────────────────── */
(() => {
  const form = $("#enquiry"), msg = $("#form-msg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    let ok = true;
    for (const f of ["name", "phone"]) {
      const bad = !String(data.get(f) || "").trim();
      form.elements[f].setAttribute("aria-invalid", String(bad));
      if (bad) ok = false;
    }
    if (!ok) { msg.textContent = "Just your name and a telephone number, please."; return; }

    const jobs = data.getAll("job").join(", ") || "Not specified";
    const text = [
      "Hello Oxford Master Painters, I'd like to arrange a free home visit.",
      "",
      `Job: ${jobs}`,
      `Name: ${data.get("name")}`,
      `Telephone: ${data.get("phone")}`,
      `Email: ${data.get("email") || "-"}`,
      `Postcode: ${data.get("postcode") || "-"}`,
      "",
      String(data.get("details") || ""),
    ].join("\n");

    if (e.submitter && e.submitter.dataset.via === "whatsapp") {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      msg.textContent = "Opening WhatsApp…";
      return;
    }
    const subject = `Home visit request — ${jobs}`;
    if (!FORM_ENDPOINT) {
      location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      msg.textContent = "Opening your email app… if nothing happens, please call 07577 846896.";
      return;
    }
    if (String(data.get("_gotcha") || "")) return;
    data.set("_subject", subject);
    data.set("job", jobs);
    const btn = form.querySelector('[data-via="send"]');
    btn.disabled = true;
    msg.textContent = "Sending…";
    fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        const first = String(data.get("name")).trim().split(/\s+/)[0].replace(/[<>&"]/g, "");
        form.innerHTML = `<div class="form__done"><p class="eyebrow">Thank you</p><h3>Thank you, ${first}.</h3>
          <p>We've received your enquiry and will call you to arrange a free home visit, then give you an accurate written quote.</p></div>`;
      })
      .catch(() => {
        btn.disabled = false;
        msg.innerHTML = 'Sorry, that didn\'t send. Please call <a href="tel:+447577846896">07577 846896</a> or <a href="mailto:' + ENQUIRY_EMAIL + '">email us</a>.';
      });
  });
})();


/* ── Hero seal: the father's and son's brushes paint the ring, stand in the middle, and the two strokes
   beneath them are painted in — long, then short. Then the seal becomes a clock showing the visitor's time:
   the father's brush is the minute hand, the son's the hour hand, a gold dot runs round for the seconds ──
   Plays when the page opens, again whenever the logo comes back into view, and on hover. */
(() => {
  const seal = $(".seal"), svg = $(".seal__emblem");
  if (!svg || reduceMotion) return;          // without motion the finished logo simply shows
  const C = 300, R = 181, PAINT_SCALE = 0.7;
  const brushes = [
    // father: bolder stroke up the left (bottom → top, clockwise); the son starts once his father has
    // moved off, so the two brushes never cross, and paints up the right
    { g: $(".seal-brush--f", svg), reveal: $(".seal-reveal--f", svg), a0: 188, a1: 352, dir: 1, end: [272, 194], t0: 0.35, paint: 1.8, lift: 0.95, L: 190, hand: "minute", handScale: 0.8 },
    { g: $(".seal-brush--s", svg), reveal: $(".seal-reveal--s", svg), a0: 172, a1: 8, dir: -1, end: [328, 232], t0: 1.05, paint: 1.6, lift: 0.95, L: 152, hand: "hour", handScale: 0.66 },
  ];
  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const clamp01 = (t) => Math.min(1, Math.max(0, t));
  const lerp = (a, b, t) => a + (b - a) * t;

  // while painting: bristles on the circle, handle trailing behind and leaning inwards
  function paintingPose(b, t) {
    const a = ((b.a0 + (b.a1 - b.a0) * t) * Math.PI) / 180;
    const x = C + R * Math.sin(a), y = C - R * Math.cos(a);
    const tx = Math.cos(a) * b.dir, ty = Math.sin(a) * b.dir;
    let hx = -tx + 0.55 * (C - x) / R, hy = -ty + 0.55 * (C - y) / R;
    const m = Math.hypot(hx, hy); hx /= m; hy /= m;
    return { x, y, rot: (Math.atan2(-hx, hy) * 180) / Math.PI, s: PAINT_SCALE };
  }
  const place = (g, p) => g.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.rot.toFixed(2)}) scale(${p.s.toFixed(3)})`);

  const lines = [
    { reveal: $(".seal-reveal--l1", svg), t0: 3.75, dur: 0.6 },   // the father's long stroke
    { reveal: $(".seal-reveal--l2", svg), t0: 4.15, dur: 0.45 },  // then the son's short one
  ];
  // after painting, the logo becomes a clock: the father's brush is the minute hand, the son's the hour hand
  const lineEls = $$(".seal-line", svg), clockFace = $(".seal-clock", svg), hubDot = $(".seal-hubdot", svg), secDot = $(".seal-sec", svg);
  const CLOCK_AT = 5.8, CLOCK_MORPH = 1.3;
  function clockPose(b, d) {
    const sec = d.getSeconds() + d.getMilliseconds() / 1000, min = d.getMinutes() + sec / 60;
    const deg = b.hand === "minute" ? min * 6 : ((d.getHours() % 12) + min / 60) * 30;
    const a = (deg * Math.PI) / 180, r = b.L * b.handScale;
    return { x: C + r * Math.sin(a), y: C - r * Math.cos(a), rot: deg, s: b.handScale };
  }
  let playing = false, start = 0, onScreen = true;
  function reset() {
    lines.forEach((l) => { l.reveal.style.strokeDasharray = "1"; l.reveal.style.strokeDashoffset = "1"; });
    lineEls.forEach((el) => { el.style.opacity = ""; });
    clockFace.setAttribute("opacity", "0"); hubDot.setAttribute("opacity", "0");
    brushes.forEach((b) => {
      b.reveal.style.strokeDasharray = "1";
      b.reveal.style.strokeDashoffset = "1";
      b.g.style.opacity = "0";
      place(b.g, paintingPose(b, 0));
    });
  }
  let token = 0;   // each replay gets a new token; an older loop sees the change and stops
  function frame(now, tok = token) {
    if (tok !== token) return;
    const t = (now - start) / 1000;
    let done = true;
    for (const b of brushes) {
      const pt = clamp01((t - b.t0) / b.paint);
      const lt = clamp01((t - b.t0 - b.paint - 0.12) / b.lift);
      b.g.style.opacity = String(clamp01((t - b.t0 + 0.25) / 0.3));
      const e = easeInOut(pt);
      b.reveal.style.strokeDashoffset = String(1 - e);
      if (lt <= 0) {
        place(b.g, paintingPose(b, e));
      } else {
        const from = paintingPose(b, 1), k = easeInOut(lt);
        let dr = (0 - from.rot) % 360; if (dr > 180) dr -= 360; if (dr < -180) dr += 360;
        place(b.g, { x: lerp(from.x, b.end[0], k), y: lerp(from.y, b.end[1], k), rot: from.rot + dr * k, s: lerp(PAINT_SCALE, 1, k) });
      }
      if (lt < 1) done = false;
    }
    for (const l of lines) {
      const k = easeInOut(clamp01((t - l.t0) / l.dur));
      l.reveal.style.strokeDashoffset = String(1 - k);
      if (k < 1) done = false;
    }
    if (done) {
      // hold the finished logo for a moment, then swing the brushes round into clock hands and keep time
      const k = easeInOut(clamp01((t - CLOCK_AT) / CLOCK_MORPH));
      if (k > 0) {
        const d = new Date();
        for (const b of brushes) {
          const to = clockPose(b, d);
          const rot = to.rot > 180 && k < 1 ? to.rot - 360 : to.rot;   // swing the short way round
          place(b.g, { x: lerp(b.end[0], to.x, k), y: lerp(b.end[1], to.y, k), rot: rot * k, s: lerp(1, to.s, k) });
        }
        lineEls.forEach((el) => { el.style.opacity = String(1 - k); });
        clockFace.setAttribute("opacity", String(k)); hubDot.setAttribute("opacity", String(k));
        secDot.setAttribute("transform", `rotate(${((d.getSeconds() + d.getMilliseconds() / 1000) * 6).toFixed(2)} ${C} ${C})`);
      }
      if (!onScreen) { playing = false; return; }   // paused off-screen; it replays when seen again
    }
    requestAnimationFrame((n) => frame(n, tok));
  }
  const clockRunning = () => playing && (performance.now() - start) / 1000 > CLOCK_AT;
  function play() {
    if (playing && !clockRunning()) return;
    playing = true;
    token++;
    reset();
    requestAnimationFrame((now) => { start = now; requestAnimationFrame(frame); });
  }

  // replay each time the logo comes back into view (after it has left the screen)
  let away = true;
  new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (e.isIntersecting && away) { away = false; setTimeout(play, 150); }
    if (!e.isIntersecting) away = true;
  }, { threshold: 0.6 }).observe(seal);
  // …and when returning to the tab, and on hover
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && seal.getBoundingClientRect().bottom > 0) play();
  });
  reset();
})();

$("#year").textContent = new Date().getFullYear();
