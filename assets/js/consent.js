// =====================================================
// EINWILLIGUNG (Cookie-Banner) + Google Analytics
// -----------------------------------------------------
// Google Analytics wird NUR geladen, wenn der Besucher
// aktiv auf "Akzeptieren" klickt (§ 25 Abs. 1 TDDDG,
// Art. 6 Abs. 1 lit. a DSGVO). Ohne Zustimmung werden
// keine Analyse-Cookies gesetzt und keine Daten an Google
// übertragen. Die Entscheidung kann über den Link
// "Cookie-Einstellungen" im Footer jederzeit geändert werden.
// =====================================================

(function () {

    const GA_ID = "G-KKTXLCEM3Z";
    const KEY = "ay-consent";          // Wert: "granted" | "denied"
    const VERSION = "2";               // bei Änderungen erhöhen → Banner erscheint erneut

    function readChoice() {
        try {
            const raw = localStorage.getItem(KEY);
            if (!raw) return null;
            const data = JSON.parse(raw);
            return data && data.v === VERSION ? data.choice : null;
        } catch (e) { return null; }
    }

    function saveChoice(choice) {
        try {
            localStorage.setItem(KEY, JSON.stringify({ v: VERSION, choice: choice, date: new Date().toISOString() }));
            localStorage.removeItem("cookiesAccepted"); // alter Eintrag der vorherigen Version
        } catch (e) { /* Speicher nicht verfügbar – Banner erscheint dann erneut */ }
    }

    let gaLoaded = false;

    function loadAnalytics() {
        if (gaLoaded) return;
        gaLoaded = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag("js", new Date());
        window.gtag("config", GA_ID, { anonymize_ip: true });
        const s = document.createElement("script");
        s.async = true;
        s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
        document.head.appendChild(s);
    }

    function removeAnalyticsCookies() {
        // Löscht vorhandene Google-Analytics-Cookies nach Widerruf
        const host = location.hostname.replace(/^www\./, "");
        document.cookie.split(";").forEach(function (c) {
            const name = c.split("=")[0].trim();
            if (name === "_ga" || name.indexOf("_ga_") === 0 || name === "_gid") {
                ["", "; domain=" + host, "; domain=." + host, "; domain=" + location.hostname].forEach(function (d) {
                    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
                });
            }
        });
    }

    function buildBanner() {
        const el = document.createElement("div");
        el.className = "cookie-banner";
        el.id = "cookieBanner";
        el.setAttribute("role", "dialog");
        el.setAttribute("aria-live", "polite");
        el.setAttribute("aria-label", "Datenschutz-Einstellungen");
        el.innerHTML =
            '<div class="cookie-content">' +
            '<h3>Datenschutz-Einstellungen</h3>' +
            '<p>Wir möchten mit Google Analytics auswerten, wie unsere Website genutzt wird, um sie zu verbessern. ' +
            'Dafür setzen wir Cookies und übertragen Daten an Google – aber nur, wenn du zustimmst. ' +
            'Du kannst deine Entscheidung jederzeit unter „Cookie-Einstellungen“ ändern. ' +
            'Mehr dazu in der <a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
            '<div class="cookie-buttons">' +
            '<button type="button" class="button-primary" data-consent="granted">Akzeptieren</button>' +
            '<button type="button" class="button-secondary" data-consent="denied">Ablehnen</button>' +
            '</div></div>';
        el.querySelectorAll("[data-consent]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const choice = btn.getAttribute("data-consent");
                saveChoice(choice);
                if (choice === "granted") {
                    loadAnalytics();
                } else {
                    removeAnalyticsCookies();
                    if (gaLoaded) { location.reload(); return; }
                }
                el.remove();
            });
        });
        return el;
    }

    function showBanner() {
        if (document.getElementById("cookieBanner")) return;
        document.body.appendChild(buildBanner());
    }

    function init() {
        const choice = readChoice();
        if (choice === "granted") {
            loadAnalytics();
        } else if (choice === null) {
            showBanner();
        }
        document.querySelectorAll("[data-cookie-settings]").forEach(function (link) {
            link.addEventListener("click", function (e) {
                e.preventDefault();
                showBanner();
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();
