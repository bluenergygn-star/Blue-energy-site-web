/* blue energy · comportements du site (sans dépendance) */
(function () {
  "use strict";
  var C = window.BLUE_CONFIG || {};

  function fmtGnf(n) {
    return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }
  function displayPhone(p) {
    var d = String(p || "").replace(/\D/g, "");
    if (d.indexOf("224") === 0 && d.length === 12) {
      return "+224 " + d.slice(3, 6) + " " + d.slice(6, 8) + " " + d.slice(8, 10) + " " + d.slice(10);
    }
    return p;
  }
  var values = {
    whatsapp: C.whatsapp,
    whatsappDisplay: displayPhone(C.whatsapp),
    emergencyPhone: C.emergencyPhone,
    email: C.email,
    rccm: C.rccm,
    facebook: C.facebook,
    instagram: C.instagram,
    tiktok: C.tiktok,
  };

  // --- Coordonnées : affichage conditionnel selon config.js ---------------
  document.querySelectorAll("[data-if]").forEach(function (el) {
    if (!values[el.getAttribute("data-if")]) el.hidden = true;
  });
  document.querySelectorAll("[data-ifnot]").forEach(function (el) {
    if (values[el.getAttribute("data-ifnot")]) el.hidden = true;
  });
  document.querySelectorAll("[data-fill]").forEach(function (el) {
    var v = values[el.getAttribute("data-fill")];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-href]").forEach(function (el) {
    var v = values[el.getAttribute("data-href")];
    if (v) { el.href = v; el.target = "_blank"; el.rel = "noopener"; }
  });
  document.querySelectorAll("[data-tel]").forEach(function (el) {
    var v = values[el.getAttribute("data-tel")];
    if (v) el.href = "tel:" + String(v).replace(/[^\d+]/g, "");
  });
  document.querySelectorAll("[data-mail]").forEach(function (el) {
    var v = values[el.getAttribute("data-mail")];
    if (v) el.href = "mailto:" + v;
  });
  // Colonne « Suivez-nous » masquée tant qu'aucun réseau n'est renseigné
  var social = document.querySelector(".social");
  if (social && !C.facebook && !C.instagram && !C.tiktok) social.parentElement.hidden = true;

  var waText = encodeURIComponent("Bonjour blue energy, je voudrais commander du gaz.");
  var waUrl = C.whatsapp ? "https://wa.me/" + String(C.whatsapp).replace(/\D/g, "") + "?text=" + waText : "";
  document.querySelectorAll("[data-wa-link]").forEach(function (el) {
    if (waUrl) { el.href = waUrl; el.target = "_blank"; el.rel = "noopener"; }
  });

  // Bouton « Commander » : WhatsApp si configuré, sinon l'encart de commande
  document.querySelectorAll("[data-order]").forEach(function (el) {
    if (waUrl) { el.href = waUrl; el.target = "_blank"; el.rel = "noopener"; }
  });

  // Liens des stores : vers le store si publié, sinon message « bientôt »
  var soon = document.getElementById("store-soon");
  document.querySelectorAll("[data-store]").forEach(function (el) {
    var kind = el.getAttribute("data-store");
    var ua = navigator.userAgent || "";
    var url = kind === "ios" ? C.appStoreUrl
      : kind === "android" ? C.playStoreUrl
      : (/iPhone|iPad|iPod/i.test(ua) ? C.appStoreUrl || C.playStoreUrl : C.playStoreUrl || C.appStoreUrl);
    if (url) {
      el.href = url; el.target = "_blank"; el.rel = "noopener";
    } else {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        if (soon) {
          soon.hidden = false;
          document.getElementById("commander").scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    }
  });

  // --- Navigation -----------------------------------------------------------
  var nav = document.querySelector(".nav");
  var burger = document.querySelector(".burger");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".links a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Questions : une seule réponse ouverte à la fois
  var faq = document.querySelectorAll(".faq details");
  faq.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) faq.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  // Étapes : la carte survolée prend la couleur bleue
  var steps = document.querySelectorAll(".steps li");
  steps.forEach(function (li) {
    li.addEventListener("mouseenter", function () {
      steps.forEach(function (o) { o.classList.toggle("on", o === li); });
    });
  });

  // Apparition au défilement
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".card, .steps li, .app-text, .app-phones, .depots, .price, .faq, .cta")
      .forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  // --- Données en direct depuis Supabase (lecture publique) -----------------
  if (!C.supabaseUrl || !C.supabaseKey || !window.fetch) return;
  var headers = { apikey: C.supabaseKey };
  function get(path) {
    return fetch(C.supabaseUrl + "/rest/v1/" + path, { headers: headers }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  // Prix homologués et consignes
  get("prices?select=format,refill_price,deposit").then(function (rows) {
    rows.forEach(function (p) {
      document.querySelectorAll('[data-price="' + p.format + '"]').forEach(function (el) { el.textContent = fmtGnf(p.refill_price); });
      document.querySelectorAll('[data-deposit="' + p.format + '"]').forEach(function (el) { el.textContent = fmtGnf(p.deposit); });
    });
  }).catch(function () { /* on garde les prix affichés par défaut */ });

  // Dépôts ouverts avec leur stock
  get("v_sites?select=name,kind,is_open,closes_at,full_6,full_12&order=name").then(function (rows) {
    if (!rows.length) return;
    var list = document.getElementById("depot-list");
    list.innerHTML = "";
    rows.forEach(function (s) {
      var li = document.createElement("li");
      li.className = "depot-chip";
      var name = document.createElement("span");
      name.textContent = s.name;
      li.appendChild(name);
      if (!s.is_open) {
        var c = document.createElement("span");
        c.className = "st"; c.textContent = "fermé";
        li.appendChild(c);
      } else {
        [["6 kg", s.full_6], ["12,5 kg", s.full_12]].forEach(function (f) {
          var t = document.createElement("span");
          t.className = "st " + (f[1] > 0 ? "ok" : "no");
          t.textContent = f[0];
          t.title = f[1] > 0 ? "En stock" : "Rupture";
          li.appendChild(t);
        });
      }
      list.appendChild(li);
    });
    var note = document.getElementById("depot-note");
    var now = new Date();
    note.textContent = "Stock en direct · mis à jour à " + String(now.getHours()).padStart(2, "0") + "h" + String(now.getMinutes()).padStart(2, "0") + ". Vert : en stock, rouge : rupture.";
  }).catch(function () { /* liste par défaut */ });
})();
