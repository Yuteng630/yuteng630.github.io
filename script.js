// CSI205TC Q2 — Simple client-side script.
// Dynamically reports page load info, which is useful for the network analysis
// part of the coursework (e.g. measuring how long DNS + TCP + HTTP take from
// the browser's point of view via the Performance Timing API).

document.addEventListener("DOMContentLoaded", function () {
    var footer = document.querySelector("footer p");
    if (footer && window.performance && performance.getEntriesByType) {
        var navigation = performance.getEntriesByType("navigation")[0];
        if (navigation) {
            footer.textContent += " | Page loaded in " +
                Math.round(navigation.loadEventEnd) + " ms";
        }
    }

    console.log("Document served from hostname:", window.location.hostname);
});
