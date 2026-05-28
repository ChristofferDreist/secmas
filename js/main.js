/* =====================================================================
   SecMAS site — render everything from data/content.js.
   No build step. Edit content.js, refresh the page.
   ===================================================================== */

(function () {
  "use strict";

  const C = window.SITE_CONTENT;
  if (!C) { console.error("content.js failed to load"); return; }

  // --- helpers -----------------------------------------------------
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null) continue;
      if (k === "class")      node.className = v;
      else if (k === "html")  node.innerHTML = v;
      else if (k === "text")  node.textContent = v;
      else if (k === "on")    Object.entries(v).forEach(([ev, fn]) => node.addEventListener(ev, fn));
      else                    node.setAttribute(k, v);
    }
    (Array.isArray(children) ? children : [children]).filter(Boolean).forEach(c => {
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  };
  const dig = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), C);

  document.title = C.meta.siteTitle;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", C.meta.description);

  // --- bind [data-content] text & link nodes -----------------------
  $$("[data-content]").forEach(node => {
    const val = dig(node.dataset.content);
    if (typeof val === "string") node.textContent = val;
  });
  $$("[data-content-href]").forEach(node => {
    const v = dig(node.dataset.contentHref);
    if (v && v.href) node.setAttribute("href", v.href);
  });
  $$("[data-content-label]").forEach(node => {
    const v = dig(node.dataset.contentLabel);
    if (v && v.label) node.textContent = v.label;
  });

  // --- nav links ----------------------------------------------------
  const navLinks = $("#nav-links");
  C.nav.links.forEach(link => {
    navLinks.appendChild(el("a", { href: link.href, text: link.label }));
  });

  // --- mobile nav toggle -------------------------------------------
  const navEl  = $("#nav");
  const toggle = $("#nav-toggle");
  toggle.addEventListener("click", () => {
    const open = navEl.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.addEventListener("click", e => {
    if (e.target.tagName === "A") navEl.classList.remove("open");
  });

  // --- pillars ------------------------------------------------------
  const pillars = $("#pillars");
  C.pillars.forEach(p => {
    pillars.appendChild(el("div", { class: "pillar" }, [
      el("div", { class: "pillar-icon", text: p.icon }),
      el("h3",  { text: p.title }),
      el("p",   { text: p.body })
    ]));
  });

  // --- secmas body paragraphs --------------------------------------
  const secBody = $("#secmas-body");
  C.secmas.body.forEach(p => secBody.appendChild(el("p", { text: p })));

  // --- secmas deliverables -----------------------------------------
  const deliv = $("#secmas-deliverables");
  C.secmas.deliverables.forEach(d => deliv.appendChild(el("li", { text: d })));

  // --- partners (clickable logo strip) -----------------------------
  const partnerGrid = $("#partner-grid");
  if (partnerGrid && C.partners && C.partners.items) {
    C.partners.items.forEach(p => {
      partnerGrid.appendChild(
        el("a", {
          class: "partner",
          href: p.href,
          target: "_blank",
          rel: "noopener",
          "aria-label": p.name
        }, [
          el("img", { src: p.logo, alt: p.name })
        ])
      );
    });
  }

  // --- master thesis projects (deep sections) ----------------------
  const renderBullets = (items) =>
    el("ul", { class: "bullets" }, items.map(i => el("li", { text: i })));

  const renderProject = (p) => {
    const head = el("header", { class: "project-head" }, [
      el("span", { class: "project-code", text: p.id }),
      p.eyebrow ? el("p", { class: "project-eyebrow", text: p.eyebrow }) : null,
      el("h3",   { class: "project-title", text: p.title }),
      el("div",  { class: "project-meta" }, [
        el("span", { class: "meta-pill",            text: "30 ECTS · Master Thesis" }),
        p.focus ? el("span", { class: "meta-pill meta-pill-faint", text: p.focus }) : null
      ])
    ]);

    const main = el("div", { class: "project-main" }, [
      p.problem  ? el("p",   { class: "project-problem", text: p.problem }) : null,
      el("div", { class: "project-section" }, [
        el("h4", { text: "What You'll Work On" }),
        el("p",  { text: p.workOn })
      ]),
      el("div", { class: "project-section" }, [
        el("h4", { text: "Possible Thesis Directions" }),
        renderBullets(p.directions)
      ]),
      p.extension ? el("div", { class: "project-section project-extension" }, [
        el("h4", { text: "Optional AgentSOC Extension" }),
        el("p",  { text: p.extension })
      ]) : null
    ]);

    const side = el("aside", { class: "project-side" }, [
      el("div", { class: "side-block" }, [
        el("h4", { text: "What You'll Learn" }),
        renderBullets(p.learn)
      ]),
      el("div", { class: "side-block" }, [
        el("h4", { text: "Expected Background" }),
        el("p",  { text: p.background })
      ]),
      el("div", { class: "side-block" }, [
        el("h4", { text: "Relevant Literature" }),
        renderBullets(p.literature)
      ])
    ]);

    return el("article", { class: "project" }, [
      head,
      el("div", { class: "project-body" }, [main, side])
    ]);
  };

  const projectsList = $("#projects-list");
  C.projects.items.forEach(p => projectsList.appendChild(renderProject(p)));

  // --- team groups -------------------------------------------------
  const teamHost = $("#team-groups");
  C.team.groups.forEach(g => {
    const grp = el("div", { class: "team-group" }, [
      el("p", { class: "team-org", text: g.org }),
      el("div", { class: "team-grid" },
        g.members.map(m => {
          const card = el("div", { class: "member" }, [
            el("div", { class: "member-name", text: m.name }),
            el("div", { class: "member-role", text: m.role }),
            m.note ? el("div", { class: "member-note", text: m.note }) : null
          ]);
          if (m.link) {
            const wrap = el("a", { href: m.link, target: "_blank", rel: "noopener" });
            wrap.appendChild(card);
            return wrap;
          }
          return card;
        })
      )
    ]);
    teamHost.appendChild(grp);
  });

  // --- involve steps -----------------------------------------------
  const steps = $("#involve-steps");
  C.involve.steps.forEach(s => {
    steps.appendChild(el("li", {}, [
      el("span", { class: "step-n", text: s.n }),
      el("h3",   { class: "step-title", text: s.title }),
      el("p",    { class: "step-body", text: s.body })
    ]));
  });

  // --- contact -----------------------------------------------------
  const em = $("#contact-email");
  em.textContent = C.contact.email;
  em.setAttribute("href", "mailto:" + C.contact.email);

  const st = $("#contact-site");
  st.textContent = C.contact.site;
  st.setAttribute("href", "https://" + C.contact.site);

  $("#contact-phone").textContent = C.contact.phone;

  // --- footer funders ----------------------------------------------
  $("#foot-funders").textContent = C.footer.funders.join("  ·  ");

  // --- network canvas animation ------------------------------------
  setupNetwork();

  function setupNetwork() {
    const canvas = document.getElementById("network-canvas");
    if (!canvas) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext("2d");
    let w, h, nodes, dpr;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth  = window.innerWidth;
      h = canvas.clientHeight = window.innerHeight;
      canvas.width  = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const initNodes = () => {
      const target = Math.min(90, Math.floor((w * h) / 22000));
      nodes = Array.from({ length: target }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.4
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // links
      ctx.lineWidth = 0.6;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d  = Math.hypot(dx, dy);
          if (d < 140) {
            const alpha = 0.18 * (1 - d / 140);
            ctx.strokeStyle = "rgba(106, 217, 255, " + alpha + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(176, 230, 255, 0.85)";
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize, { passive: true });
    resize();
    draw();
  }
})();
