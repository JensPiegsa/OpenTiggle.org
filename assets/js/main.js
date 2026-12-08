// Language: visitors whose browser is not set to German are sent to the English page once,
// unless they have chosen a language with the switch; that choice is remembered.
(function () {
    var current = document.documentElement.lang;
    var stored = null;
    try { stored = localStorage.getItem("language"); } catch (error) { stored = null; }
    var links = document.querySelectorAll(".lang a[hreflang]");
    Array.prototype.forEach.call(links, function (link) {
        link.addEventListener("click", function () {
            try { localStorage.setItem("language", link.getAttribute("hreflang")); } catch (error) { /* storage unavailable */ }
        });
    });
    if (current !== "de" || stored !== null || navigator.webdriver) return;
    var browser = (navigator.language || "").toLowerCase();
    if (browser && browser.indexOf("de") !== 0) {
        var english = document.querySelector('.lang a[hreflang="en"]');
        if (english) location.replace(english.getAttribute("href"));
    }
})();

// Contact button: the mail link opens the mail program; in addition the address is copied to the
// clipboard and confirmed on the page, so the click has a visible effect even without a mail program.
(function () {
    var note = document.querySelector(".cta-note");
    var buttons = document.querySelectorAll("[data-copy]");
    if (!note || !buttons.length) return;

    function show(text) {
        note.textContent = text;
    }

    Array.prototype.forEach.call(buttons, function (button) {
        button.addEventListener("click", function () {
            var address = button.getAttribute("data-copy");
            var copied = (button.getAttribute("data-copied-text") || "%s").replace("%s", address);
            var fallback = (button.getAttribute("data-fallback-text") || "%s").replace("%s", address);
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(address).then(function () {
                    show(copied);
                }, function () {
                    show(fallback);
                });
            } else {
                show(fallback);
            }
        });
    });
})();

// Mobile navigation: toggles the menu and closes it after a link was chosen or on Escape.
(function () {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
        toggle.setAttribute("aria-expanded", String(open));
        nav.setAttribute("data-open", String(open));
    }

    toggle.addEventListener("click", function () {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
        if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
            setOpen(false);
            toggle.focus();
        }
    });
})();
