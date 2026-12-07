/* =================================================================
   SHARED SCRIPT — petals, navbar, smooth scroll, page transitions,
   footer, magnetic buttons. Used by index.html and projects.html.
   ================================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;

function rng(seed)
{
  let s = seed >>> 0;
  return () =>
  {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* Procedural ink mountain ridge as an SVG string */
let ridgeCount = 0;
function ridgeSVG(opts)
{
  const { seed, base, amp, rough, top, bottom, w = 1600, h = 900, peaks = 7 } = opts;
  const r = rng(seed);
  let pts = [[0, base], [w, base]];
  let disp = amp;

  for (let it = 0; it < 8; it++)
  {
    const next = [];
    for (let i = 0; i < pts.length - 1; i++)
    {
      const a = pts[i];
      const b = pts[i + 1];
      next.push(a);
      next.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (r() - 0.5) * disp]);
    }
    next.push(pts[pts.length - 1]);
    pts = next;
    disp *= rough;
  }

  for (let p = 0; p < peaks; p++)
  {
    const cx = r() * w;
    const ph = amp * (0.5 + r() * 0.9);
    const spread = 90 + r() * 160;
    pts = pts.map(([x, y]) =>
    {
      const d = Math.abs(x - cx) / spread;
      return [x, y - ph * Math.max(0, 1 - d) ** 1.6];
    });
  }

  const id = "rg" + seed + "_" + (ridgeCount++);
  const d = "M0," + h + " L" + pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" L") + " L" + w + "," + h + " Z";
  return `<svg class="mtn" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/>
    </linearGradient></defs>
    <path d="${d}" fill="url(#${id})"/></svg>`;
}

/* Small painted scene used on cards */
function artHTML(colors, seed)
{
  return `<div class="art" style="--a1:${colors[0]};--a2:${colors[1]};--a3:${colors[2]}">
      <div class="orb"></div>
      ${ridgeSVG({ seed: seed, base: 700, amp: 300, rough: 0.55, top: "rgba(10,8,18,.55)", bottom: "rgba(10,8,18,.75)", peaks: 3 })}
      ${ridgeSVG({ seed: seed + 97, base: 820, amp: 160, rough: 0.6, top: "rgba(10,8,18,.9)", bottom: "#0c0a14", peaks: 2 })}
    </div>`;
}

/* =================================================================
   FALLING PETALS + CURSOR TRAIL + SCROLL WIND
   ================================================================= */
const Petals = (() =>
{
  const pc = $("#petals");
  const px = pc.getContext("2d");
  let PW = 0;
  let PH = 0;
  let wind = 0;
  let windTarget = 0;
  let spawnPoints = [];
  let visible = true;
  const list = [];
  const COLORS = ["#f8c4d2", "#f3a9bd", "#fbe0e7", "#ec92ab"];
  const LEAVES = ["#d8b46c", "#c9773d"];

  function size()
  {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    PW = innerWidth;
    PH = innerHeight;
    pc.width = Math.round(PW * dpr);
    pc.height = Math.round(PH * dpr);
    px.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function make(x, y, opts = {})
  {
    const leaf = !opts.trail && Math.random() < 0.08;
    return {
      x: x ?? Math.random() * PW,
      y: y ?? -20 - Math.random() * PH * 0.4,
      s: (leaf ? 7 : 4) + Math.random() * 5,
      vx: opts.vx ?? (Math.random() - 0.3) * 0.6,
      vy: opts.vy ?? 0.5 + Math.random() * 0.9,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.05,
      flip: Math.random() * Math.PI * 2,
      vf: 0.03 + Math.random() * 0.05,
      sway: Math.random() * Math.PI * 2,
      col: leaf ? LEAVES[Math.random() * 2 | 0] : COLORS[Math.random() * 4 | 0],
      leaf,
      life: 1,
      trail: !!opts.trail
    };
  }

  function draw(p)
  {
    px.save();
    px.translate(p.x, p.y);
    px.rotate(p.rot);
    px.scale(1, Math.cos(p.flip));
    px.globalAlpha = p.trail ? Math.max(0, p.life) * 0.95 : 0.9;
    px.fillStyle = p.col;
    px.beginPath();
    if (p.leaf)
    {
      px.moveTo(0, -p.s);
      px.quadraticCurveTo(p.s * 0.8, 0, 0, p.s);
      px.quadraticCurveTo(-p.s * 0.8, 0, 0, -p.s);
    }
    else
    {
      px.moveTo(0, p.s);
      px.bezierCurveTo(p.s * 0.9, p.s * 0.4, p.s * 0.7, -p.s * 0.8, p.s * 0.18, -p.s);
      px.lineTo(0, -p.s * 0.72);
      px.lineTo(-p.s * 0.18, -p.s);
      px.bezierCurveTo(-p.s * 0.7, -p.s * 0.8, -p.s * 0.9, p.s * 0.4, 0, p.s);
    }
    px.fill();
    px.restore();
  }

  let last = performance.now();
  function tick(now)
  {
    if (!visible && getComputedStyle(pc).opacity === "0")
    {
      last = now;
      requestAnimationFrame(tick);
      return;
    }
    const dt = Math.min(2.5, (now - last) / 16.67);
    last = now;
    wind += (windTarget - wind) * 0.04;
    windTarget *= 0.94;
    if (!Number.isFinite(wind))
    {
      wind = 0;
      windTarget = 0;
    }

    // re-check the canvas size every frame (zoom / resize / scrollbar changes)
    const dpr = Math.min(devicePixelRatio || 1, 2);
    if (pc.width !== Math.round(innerWidth * dpr) || pc.height !== Math.round(innerHeight * dpr))
    {
      size();
    }

    // wipe the whole bitmap, ignoring any transform, so nothing can smear
    px.setTransform(1, 0, 0, 1, 0, 0);
    px.globalAlpha = 1;
    px.clearRect(0, 0, pc.width, pc.height);
    px.setTransform(dpr, 0, 0, dpr, 0, 0);

    // keep the cursor trail from piling up
    while (list.length > 140)
    {
      const oldestTrail = list.findIndex(q => q.trail);
      if (oldestTrail < 0)
      {
        break;
      }
      list.splice(oldestTrail, 1);
    }

    for (let i = list.length - 1; i >= 0; i--)
    {
      const p = list[i];
      if (!Number.isFinite(p.x) || !Number.isFinite(p.y))
      {
        Object.assign(p, make());
      }
      p.sway += 0.02 * dt;
      p.x += (p.vx + Math.sin(p.sway) * 0.6 + wind) * dt;
      p.y += (p.vy + Math.abs(wind) * 0.15) * dt;
      p.rot += p.vr * dt;
      p.flip += p.vf * dt;

      if (p.trail)
      {
        p.life -= 0.012 * dt;
        p.vx *= 0.98;
        if (p.life <= 0)
        {
          list.splice(i, 1);
          continue;
        }
      }
      else if (p.y > PH + 30 || p.x > PW + 60 || p.x < -60)
      {
        const fromTree = scrollY < innerHeight * 0.8 && spawnPoints.length && Math.random() < 0.5;
        if (fromTree)
        {
          const t = spawnPoints[Math.random() * spawnPoints.length | 0];
          Object.assign(p, make(t[0], t[1] - scrollY));
        }
        else
        {
          Object.assign(p, make(wind > 1 ? -20 : undefined, wind > 1 ? Math.random() * PH * 0.6 : undefined));
        }
      }
      draw(p);
    }
    requestAnimationFrame(tick);
  }

  size();
  const count = innerWidth < 760 ? 24 : 50;
  for (let i = 0; i < count; i++)
  {
    const p = make();
    p.y = Math.random() * PH;
    list.push(p);
  }
  if (!reduced)
  {
    requestAnimationFrame(tick);
  }

  // cursor trail
  if (finePointer && !reduced)
  {
    let lx = 0;
    let ly = 0;
    let lastSpawn = 0;
    addEventListener("pointermove", e =>
    {
      const now = performance.now();
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      if (visible && now - lastSpawn > 40 && Math.hypot(dx, dy) > 14)
      {
        list.push(make(e.clientX, e.clientY, { trail: true, vx: dx * 0.04 + (Math.random() - 0.5), vy: 0.4 + Math.random() * 0.8 }));
        lastSpawn = now;
        lx = e.clientX;
        ly = e.clientY;
      }
    });
  }

  return {
    size,
    setVisible(v)
    {
      if (v === visible)
      {
        return;
      }
      visible = v;
      pc.style.opacity = v ? 1 : 0;
    },
    gust(v) { windTarget = Math.max(-6, Math.min(6, windTarget + v)); },
    setSpawn(pts) { spawnPoints = pts; }
  };
})();

/* Petals only show near the top section and the footer, so they never
   drift over text people are reading. Each page passes in where its
   top section ends. */
function petalZones(topEnd)
{
  const check = () =>
  {
    const y = scrollY;
    const maxY = document.documentElement.scrollHeight - innerHeight;
    Petals.setVisible(y < topEnd() || y > maxY - innerHeight * 0.85);
  };
  addEventListener("scroll", check, { passive: true });
  check();
  return check;
}

/* =================================================================
   NAVBAR — text roll, liquid hover bubble, glass highlight, hide on scroll
   ================================================================= */
(function nav()
{
  const navEl = $(".nav");
  $$("[data-roll]").forEach(el =>
  {
    const txt = el.textContent;
    el.setAttribute("aria-label", txt);
    el.innerHTML = `<span class="roll">${[...txt].map((c, i) => `<span data-c="${c}" style="transition-delay:${i * 16}ms">${c}</span>`).join("")}</span>`;
  });

  const ul = $("ul", navEl);

  // menu button for small screens
  const menuBtn = document.createElement("button");
  menuBtn.className = "menu-btn";
  menuBtn.type = "button";
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.textContent = "Menu";
  navEl.insertBefore(menuBtn, ul);
  menuBtn.addEventListener("click", () =>
  {
    const open = navEl.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "Close" : "Menu";
  });
  $$("a", ul).forEach(a => a.addEventListener("click", () =>
  {
    navEl.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
  }));

  const blob = document.createElement("span");
  blob.className = "blob";
  ul.prepend(blob);
  $$("a:not(.cta)", ul).forEach(a =>
  {
    a.addEventListener("pointerenter", () =>
    {
      blob.style.width = a.offsetWidth + "px";
      blob.style.transform = `translateX(${a.parentElement.offsetLeft}px)`;
      blob.style.opacity = 1;
    });
  });
  ul.addEventListener("pointerleave", () => { blob.style.opacity = 0; });

  navEl.addEventListener("pointermove", e =>
  {
    const r = navEl.getBoundingClientRect();
    navEl.style.setProperty("--mx", (e.clientX - r.left) + "px");
    navEl.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
})();

/* =================================================================
   SMOOTH SCROLL
   ================================================================= */
gsap.registerPlugin(ScrollTrigger);
let lenis = null;
if (!reduced && window.Lenis)
{
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  let lastY = 0;
  lenis.on("scroll", e =>
  {
    ScrollTrigger.update();
    Petals.gust(e.velocity * 0.06);
    // hide navbar while scrolling down, show when scrolling up
    const y = e.scroll;
    $(".nav").classList.toggle("hide", y > 300 && y > lastY + 2);
    if (y < lastY - 2 || y < 300)
    {
      $(".nav").classList.remove("hide");
    }
    lastY = y;
  });
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function scrollToTarget(target)
{
  if (lenis)
  {
    lenis.scrollTo(target, { duration: 1.6 });
  }
  else if (typeof target === "number")
  {
    scrollTo({ top: target, behavior: "smooth" });
  }
  else
  {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

/* =================================================================
   CURVED WIPE PAGE TRANSITION
   ================================================================= */
const Wipe = (() =>
{
  const el = document.createElement("div");
  el.className = "wipe";
  el.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path fill="#0c0a14" d="M0,100 L100,100 L100,100 Q50,100 0,100 Z"/></svg>`;
  document.body.appendChild(el);
  const path = $("path", el);

  const FLAT_BOTTOM = "M0,100 L100,100 L100,100 Q50,100 0,100 Z";
  const BULGE_UP = "M0,100 L100,100 L100,55 Q50,15 0,55 Z";
  const FULL = "M0,100 L100,100 L100,0 Q50,0 0,0 Z";
  const LIFT = "M0,0 L100,0 L100,45 Q50,85 0,45 Z";
  const GONE = "M0,0 L100,0 L100,0 Q50,0 0,0 Z";

  function cover(href)
  {
    el.style.pointerEvents = "auto";
    gsap.timeline({ onComplete: () => { sessionStorage.setItem("wipe", "1"); location.href = href; } })
      .set(path, { attr: { d: FLAT_BOTTOM } })
      .to(path, { attr: { d: BULGE_UP }, duration: 0.45, ease: "power2.in" })
      .to(path, { attr: { d: FULL }, duration: 0.35, ease: "power2.out" });
  }

  function reveal(onDone)
  {
    gsap.timeline({ onComplete: () => { el.style.pointerEvents = "none"; onDone && onDone(); } })
      .set(path, { attr: { d: "M0,0 L100,0 L100,100 Q50,100 0,100 Z" } })
      .to(path, { attr: { d: LIFT }, duration: 0.45, ease: "power2.in", delay: 0.1 })
      .to(path, { attr: { d: GONE }, duration: 0.4, ease: "power2.out" });
  }

  const cameByWipe = sessionStorage.getItem("wipe") === "1";
  sessionStorage.removeItem("wipe");
  if (cameByWipe)
  {
    path.setAttribute("d", "M0,0 L100,0 L100,100 Q50,100 0,100 Z");
  }

  // any link marked data-wipe goes through the transition
  document.addEventListener("click", e =>
  {
    const a = e.target.closest("a[data-wipe]");
    if (!a || e.metaKey || e.ctrlKey || reduced)
    {
      return;
    }
    e.preventDefault();
    cover(a.getAttribute("href"));
  });

  // returning with the back button can restore a covered page from cache
  addEventListener("pageshow", e =>
  {
    if (e.persisted)
    {
      path.setAttribute("d", GONE);
      el.style.pointerEvents = "none";
    }
  });

  return { cover, reveal, cameByWipe };
})();

/* =================================================================
   FOOTER + MAGNETIC BUTTONS
   ================================================================= */
function buildFooter()
{
  const f = $("footer");
  f.innerHTML = `
    <div class="moon"></div>
    <div class="fm" style="position:absolute;inset:0"></div>
    <div class="content">
      <div class="pre">Get in touch</div>
      <h2>Let's build<br>something <em>together.</em></h2>
      <div class="btns">
        <a class="btn magnetic" href="mailto:vimukthiherath123@gmail.com"><span class="lbl">Email me</span></a>
        <a class="btn ghost magnetic" href="https://github.com/VimukthiHerath" target="_blank" rel="noopener"><span class="lbl">GitHub ↗</span></a>
        <a class="btn ghost magnetic" href="https://linkedin.com/in/vimukthi-h/" target="_blank" rel="noopener"><span class="lbl">LinkedIn ↗</span></a>
      </div>
    </div>
    <div class="base"><span>© ${new Date().getFullYear()} Vimukthi Herath</span><span>Sri Lanka</span></div>`;
  const fm = $(".fm", f);
  fm.innerHTML =
    ridgeSVG({ seed: 71, base: 640, amp: 220, rough: 0.55, top: "#4b3a6d", bottom: "#2a2044", peaks: 5 }) +
    ridgeSVG({ seed: 91, base: 800, amp: 140, rough: 0.58, top: "#1a1430", bottom: "#0c0a14", peaks: 4 });
  $$("svg", fm).forEach(s => { s.style.position = "absolute"; });

  gsap.fromTo($(".content", f), { y: -120, opacity: 0.2 }, {
    y: 0, opacity: 1, ease: "none",
    scrollTrigger: { trigger: "main", start: "bottom bottom", end: "bottom top", scrub: true }
  });
}

function magnetic()
{
  if (!finePointer)
  {
    return;
  }
  $$(".magnetic").forEach(b =>
  {
    const lbl = b.querySelector(".lbl");
    b.addEventListener("pointermove", e =>
    {
      const r = b.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      gsap.to(b, { x: x * 0.35, y: y * 0.45, duration: 0.5, ease: "power3.out" });
      gsap.to(lbl, { x: x * 0.15, y: y * 0.2, duration: 0.5, ease: "power3.out" });
    });
    b.addEventListener("pointerleave", () =>
    {
      gsap.to([b, lbl], { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, .35)" });
    });
  });
}

/* contact link scrolls to the very bottom to reveal the footer */
document.addEventListener("click", e =>
{
  const a = e.target.closest('a[href="#contact"]');
  if (!a)
  {
    return;
  }
  e.preventDefault();
  scrollToTarget(document.body.scrollHeight);
});

function fadeUps()
{
  $$(".up").forEach(el =>
  {
    gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
  });
}

addEventListener("resize", () =>
{
  clearTimeout(window.__rz);
  window.__rz = setTimeout(() =>
  {
    Petals.size();
    ScrollTrigger.refresh();
  }, 200);
});
