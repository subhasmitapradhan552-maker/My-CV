(function () {
  "use strict";

  var data = window.PORTFOLIO || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }
  function esc(text) {
    var d = document.createElement("div");
    d.textContent = text;
    return d.innerHTML;
  }

  /* ---------- Icons ---------- */
  var svg = function (inner, extra) {
    return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ' + (extra || "") + ">" + inner + "</svg>";
  };
  var ICONS = {
    cap: svg('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/>'),
    book: svg('<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>'),
    school: svg('<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M10 21v-6h4v6"/>'),
    trophy: svg('<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 01-10 0z"/><path d="M7 6H4a3 3 0 003 4M17 6h3a3 3 0 01-3 4"/>'),
    team: svg('<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0112 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 015 5.5"/>'),
    cert: svg('<circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2 4 2-1-7.5"/>'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
    pin: svg('<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    external: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>', 'width="16" height="16"'),
    code: svg('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/>', 'width="16" height="16"')
  };
  // Official brand marks (Simple Icons paths)
  var LINKEDIN = '<svg viewBox="0 0 24 24" width="26" height="26" fill="#0A66C2" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>';
  var GITHUB = '<svg viewBox="0 0 24 24" width="26" height="26" fill="#181717" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.921.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>';

  /* ---------- Hero ---------- */
  if (data.cvPath) $("#cvButton").setAttribute("href", data.cvPath);
  if (data.photoPath) $("#profilePhoto").setAttribute("src", data.photoPath);

  /* ---------- Education (flexbox cards) ---------- */
  var eduList = $("#eduList");
  (data.education || []).forEach(function (item) {
    var card = el("article", "edu-card tilt reveal");
    card.innerHTML =
      '<div class="edu-icon">' + (ICONS[item.icon] || ICONS.cap) + "</div>" +
      "<h3>" + esc(item.qualification) + "</h3>" +
      '<dl class="edu-meta">' +
      "<div><dt>Institution</dt><dd>" + esc(item.institution) + "</dd></div>" +
      "<div><dt>Passing Year</dt><dd>" + esc(item.year) + "</dd></div>" +
      "</dl>";
    eduList.appendChild(card);
  });

  /* ---------- Skills (CSS grid cards) ---------- */
  var skillsGrid = $("#skillsGrid");
  var ICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";
  (data.skills || []).forEach(function (group) {
    var card = el("article", "skill-card reveal");
    card.appendChild(el("h3", "", esc(group.title)));
    var tags = el("ul", "tags");
    group.items.forEach(function (skill) {
      var li = el("li", "tag");
      if (skill.icon) {
        var img = new Image();
        img.src = ICON_BASE + skill.icon + ".svg";
        img.alt = "";
        img.width = 18;
        img.height = 18;
        img.loading = "lazy";
        img.addEventListener("error", function () { img.remove(); });
        li.appendChild(img);
      }
      li.appendChild(document.createTextNode(skill.name));
      tags.appendChild(li);
    });
    card.appendChild(tags);
    skillsGrid.appendChild(card);
  });

  /* ---------- Projects ---------- */
  var projectsGrid = $("#projectsGrid");
  (data.projects || []).forEach(function (p) {
    var card = el("article", "project-card tilt reveal");
    var links = "";
    if (p.liveUrl) links += '<a class="btn btn-small" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener noreferrer">Live Demo ' + ICONS.external + "</a>";
    if (p.githubUrl) links += '<a class="btn btn-small btn-ghost" href="' + esc(p.githubUrl) + '" target="_blank" rel="noopener noreferrer">GitHub ' + ICONS.code + "</a>";
    card.innerHTML =
      '<div class="project-media' + (p.image === "medifinder.jpeg" ? " project-media--cover" : "") + '"><img src="' + esc(p.image) + '" alt="Screenshot of ' + esc(p.title) + '" loading="lazy" width="640" height="400" /></div>' +
      '<div class="project-body">' +
      "<h3>" + esc(p.title) + "</h3>" +
      '<p class="project-desc">' + esc(p.description) + "</p>" +
      '<h4>Key Features</h4><ul class="features">' + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      '<h4>Technologies</h4><ul class="badges">' + p.tech.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      (links ? '<div class="project-links">' + links + "</div>" : "") +
      "</div>";
    projectsGrid.appendChild(card);
  });

  /* ---------- Achievements ---------- */
  var achList = $("#achList");
  (data.achievements || []).forEach(function (a) {
    var item = el("article", "ach-card reveal" + (a.featured ? " featured" : ""));
    item.innerHTML =
      '<div class="ach-icon">' + (ICONS[a.icon] || ICONS.cert) + "</div>" +
      "<div>" + (a.featured ? '<span class="ach-label">Highlight</span>' : "") + "<p>" + a.html + "</p></div>";
    achList.appendChild(item);
  });

    /* ---------- Contact ---------- */
  var c = data.contact || {};

  if (c.email) {
    $("#emailLink").textContent = c.email;
    $("#emailLink").setAttribute("href", "mailto:" + c.email);
    $("#rowEmail").hidden = false;
  }
  if (c.phone) {
    $("#phoneLink").textContent = c.phone;
    $("#phoneLink").setAttribute("href", "tel:" + c.phone.replace(/[^\d+]/g, ""));
    $("#rowPhone").hidden = false;
  }
  if (c.location) {
    $("#locationText").textContent = c.location;
    $("#rowLocation").hidden = false;
  }
  [
    ["#githubLink", c.githubUrl],
    ["#linkedinLink", c.linkedinUrl],
    ["#instagramLink", c.instagramUrl]
  ].forEach(function (pair) {
    if (pair[1]) {
      var a = $(pair[0]);
      a.setAttribute("href", pair[1]);
      a.hidden = false;
    }
  });

  var contactForm = $("#contactForm");
  var formStatus = $("#formStatus");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameInput = $("#cfName");
      var emailInput = $("#cfEmail");
      var msgInput = $("#cfMessage");
      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var msg = msgInput.value.trim();

      if (!name || !email || !msg || !emailInput.checkValidity()) {
        formStatus.textContent = "Please fill in all fields with a valid email.";
        return;
      }
      var emailjsConfig = data.emailjs || {};
      if (!emailjsConfig.publicKey || !emailjsConfig.serviceId || !emailjsConfig.templateId) {
        formStatus.textContent = "The contact form is not configured yet. Please try again later.";
        return;
      }
      if (!window.emailjs) {
        formStatus.textContent = "The message service is unavailable. Please try again later.";
        return;
      }

      var submitButton = $('button[type="submit"]', contactForm);
      submitButton.disabled = true;
      formStatus.textContent = "Sending your message...";

      window.emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        contactForm,
        { publicKey: emailjsConfig.publicKey }
      ).then(function () {
        contactForm.reset();
        formStatus.textContent = "Your message has been sent. Thank you!";
      }, function (error) {
        console.error("EmailJS send failed:", error);
        var errorMessage = error && (error.text || error.message);
        formStatus.textContent = errorMessage
          ? "Your message could not be sent: " + errorMessage
          : "Your message could not be sent. Please try again later.";
      }).then(function () {
        submitButton.disabled = false;
      });
    });
  }
  
  /* ---------- Mobile menu ---------- */
  var toggle = $("#menuToggle");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }
  toggle.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- Smooth scroll + active link ---------- */
  var navLinks = $$(".nav-link");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var target = document.getElementById(link.dataset.section);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", "#" + link.dataset.section);
      setMenu(false);
    });
  });

  function setActive(id, syncHash) {
    navLinks.forEach(function (l) {
      var on = l.dataset.section === id;
      l.classList.toggle("active", on);
      if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
    });
    if (syncHash && window.location.hash !== "#" + id) {
      history.replaceState(null, "", "#" + id);
    }
  }
  var initialSection = window.location.hash.slice(1);
  var initialSectionElement = document.getElementById(initialSection);
  setActive(initialSectionElement ? initialSection : "home");
  if (initialSectionElement) {
    var previousScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    initialSectionElement.scrollIntoView({ block: "start" });
    document.documentElement.style.scrollBehavior = previousScrollBehavior;
  }

  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id, true);
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    $$("main section[id]").forEach(function (s) { sectionObserver.observe(s); });

    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          setTimeout(function (t) { t.style.transitionDelay = ""; }, 1000, entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    /* Staggered reveal: delay by position among the reveal siblings of the same parent */
    var staggerCount = new Map();
    $$(".reveal").forEach(function (n) {
      var index = staggerCount.get(n.parentNode) || 0;
      staggerCount.set(n.parentNode, index + 1);
      n.style.transitionDelay = Math.min(index, 5) * 90 + "ms";
      revealObserver.observe(n);
    });
  } else {
    $$(".reveal").forEach(function (n) { n.classList.add("in"); });
  }

  /* ---------- Subtle tilt on cards ---------- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!reduceMotion && finePointer) {
    $$(".tilt").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", (x * 6).toFixed(2) + "deg");
        card.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
      });
    });
  }

  /* ---------- Cursor spotlight on cards ---------- */
  if (!reduceMotion && finePointer) {
    $$(".edu-card, .skill-card, .project-card, .ach-card, .contact-info, .contact-form").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
        card.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
      });
    });
  }

  /* ---------- Scroll progress bar ---------- */
  var progressBar = $("#scrollProgress");
  var progressTicking = false;
  function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    progressTicking = false;
  }
  window.addEventListener("scroll", function () {
    if (!progressTicking) {
      progressTicking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();
})();
