// Autoreinigung Yilmaz – Startseite
(function () {
  "use strict";

  // ---------- Kopfzeile + Schnellkontakt ----------
  const topbar = document.getElementById("topbar");
  const dock = document.getElementById("dock");
  const hero = document.querySelector(".hero");
  const contact = document.getElementById("kontakt");
  let contactVisible = false;

  function onScroll() {
    const y = window.scrollY;
    const heroEnd = hero ? hero.offsetHeight - 80 : 400;
    topbar.classList.toggle("is-solid", y > 40);
    if (dock) dock.classList.toggle("is-visible", y > heroEnd && !contactVisible);
  }
  // Leiste ausblenden, sobald Kontakt oder Footer im Bild sind
  const quiet = new Set();
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.isIntersecting ? quiet.add(en.target) : quiet.delete(en.target); });
      contactVisible = quiet.size > 0;
      onScroll();
    }, { threshold: 0 });
    [contact, document.querySelector(".footer"), document.getElementById("preise")].forEach(function (el) { if (el) io.observe(el); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Preise ----------
  const sizeBtns = Array.from(document.querySelectorAll(".seg-btn"));
  const pkgBtns = Array.from(document.querySelectorAll(".pkg"));
  const extras = Array.from(document.querySelectorAll(".extras input"));
  const totalPrice = document.getElementById("totalPrice");
  const totalSummary = document.getElementById("totalSummary");
  const formChoice = document.getElementById("formChoice");

  const state = { size: sizeBtns[0], pkg: pkgBtns[0] };

  function selectIn(list, btn) {
    list.forEach(function (b) {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
  }

  function update() {
    const surcharge = Number(state.size.dataset.size);
    pkgBtns.forEach(function (p) {
      p.querySelector(".pkg-price b").textContent = Number(p.dataset.base) + surcharge;
    });

    // Ozon ist im Showroom-Paket enthalten
    const includesOzon = state.pkg.dataset.includes === "ozon";
    const ozon = document.querySelector('.chip[data-extra="ozon"]');
    if (ozon) {
      const input = ozon.querySelector("input");
      ozon.classList.toggle("is-included", includesOzon);
      input.disabled = includesOzon;
      if (includesOzon) input.checked = false;
    }

    const chosen = extras.filter(function (e) { return e.checked; });
    const sum = Number(state.pkg.dataset.base) + surcharge +
      chosen.reduce(function (a, e) { return a + Number(e.value); }, 0);

    const parts = [state.size.dataset.label, state.pkg.dataset.name.replace("&amp;", "&")]
      .concat(chosen.map(function (e) { return e.dataset.name; }));
    totalPrice.textContent = sum;
    totalSummary.textContent = parts.join(", ");
    if (formChoice) formChoice.textContent = "Auswahl: " + parts.join(", ") + ", ab " + sum + " €";
    state.text = parts.join(", ") + ", Richtpreis ab " + sum + " €";
  }

  sizeBtns.forEach(function (b) {
    b.addEventListener("click", function () { state.size = b; selectIn(sizeBtns, b); update(); });
  });
  pkgBtns.forEach(function (b) {
    b.addEventListener("click", function () { state.pkg = b; selectIn(pkgBtns, b); update(); });
  });
  extras.forEach(function (e) { e.addEventListener("change", update); });
  if (totalPrice) update();

  // ---------- Vorher / nachher ----------
  const compare = document.getElementById("compare");
  if (compare) {
    const range = compare.querySelector("input");
    range.addEventListener("input", function () {
      compare.style.setProperty("--pos", range.value + "%");
    });
  }

  // ---------- Anfrage ----------
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const WA = "4915908445660";
  const MAIL = "autoreinigung.yilmaz@gmx.de";

  function say(type, text) {
    status.className = "form-status " + type;
    status.textContent = text;
  }

  if (form) {
    let via = "whatsapp";
    form.querySelectorAll("[data-send]").forEach(function (b) {
      b.addEventListener("click", function () { via = b.dataset.send; });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const tel = form.telefon.value.trim();
      const mail = form.email.value.trim();
      const msg = form.nachricht.value.trim();

      if (!name) { say("error", "Bitte gib deinen Namen an."); form.name.focus(); return; }
      if (!tel && !mail) { say("error", "Bitte Telefon oder E-Mail angeben."); form.telefon.focus(); return; }

      const text = [
        "Hallo, ich möchte einen Termin anfragen.",
        "",
        "Name: " + name,
        tel ? "Telefon: " + tel : null,
        mail ? "E-Mail: " + mail : null,
        "Auswahl: " + (state.text || "-"),
        msg ? "Nachricht: " + msg : null
      ].filter(function (l) { return l !== null; }).join("\n");

      if (via === "email") {
        window.location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("Terminanfrage: " + name) + "&body=" + encodeURIComponent(text);
        say("success", "Dein Mailprogramm ist geöffnet. Bitte dort auf Senden tippen.");
      } else {
        window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank", "noopener");
        say("success", "WhatsApp ist geöffnet. Bitte dort auf Senden tippen.");
      }
    });
  }
})();
