/* ================= BALATON MOST – üvegdoboz a kezdőképernyőn =================
   Az adatokat a balatongo-adat tároló "postása" gyűjti negyedóránként.
   Ez a fájl csak olvassa és megjeleníti őket, változtatás nélkül.            */
(function () {
  "use strict";

  var ADAT_URL = "https://raw.githubusercontent.com/szonjakrizsan-arch/balatongo-adat/main/balaton.json";
  var TAROLO_KULCS = "balatongo_balaton_most";
  var FRISSITES_MS = 15 * 60 * 1000;

  // --- Szövegek (HU / EN / DE). A két forrásmegjelölés minden nyelven szó szerint magyar marad. ---
  var SZOVEG = {
    hu: {
      "bm.title": "Balaton most",
      "bm.off": "Viharjelzés: szezonon kívül",
      "bm.off.upd": "ápr. 1-től",
      "bm.none": "Nincs érvényben viharjelzés",
      "bm.na": "Az adatok most nem érhetők el",
      "bm.issued": "Kiadva",
      "bm.lvl1": "I. fok",
      "bm.lvl2": "II. fok",
      "bm.chip0": "nincs jelzés",
      "bm.west": "Nyugati medence",
      "bm.central": "Középső medence",
      "bm.east": "Keleti medence",
      "bm.note.off": "A balatoni viharjelző szolgálat április 1. és október 31. között működik.",
      "bm.note0": "12 m/s alatti széllökések várhatók.",
      "bm.note1": "I. fok: 12–16,9 m/s közötti széllökések várhatók.",
      "bm.note2": "II. fok: 17 m/s feletti széllökések várhatók.",
      "bm.water": "Víz",
      "bm.water.sub": "Siófoknál mérve",
      "bm.level": "Vízszint",
      "bm.st.Balaton átlag": "Balaton átlag",
      "bm.st.Siófok": "Siófok",
      "bm.src.storm": "Viharjelzés",
      "bm.attr.hm": "Adatbázis: Meteorológiai Adattár, HungaroMet Nonprofit Zrt.",
      "bm.attr.ovf": "Az adatok az Országos Vízügyi Főigazgatóságtól, mint közfeladatot ellátó szervtől származnak.",
      "bm.src.water": "Víz és vízszint",
      "bm.disclaimer": "A hivatalos jelzés a parti fényjelzés és a met.hu. Tájékoztató adat.",
      "bm.sheet.water.t": "Vízhőmérséklet",
      "bm.sheet.water.p": "A Balaton felszíni vízhőmérsékletét jelenleg egyedül Siófokon mérik, naponta reggel. A tó más részein – főleg a sekélyebb déli parton – a víz ettől eltérhet.",
      "bm.sheet.level.t": "Vízszint",
      "bm.sheet.level.p1": "Ez nem a víz mélysége, csak a tó szintjét mutató mérőszám: minél nagyobb, annál több víz van a tóban.",
      "bm.sheet.level.p2": "A nyári felső határ 120 cm.",
      "bm.sheet.src": "Forrás: Országos Vízügyi Főigazgatóság · tájékoztató adat",
      "bm.close": "Bezárás"
    },
    en: {
      "bm.title": "Lake Balaton now",
      "bm.off": "Storm warning: off season",
      "bm.off.upd": "from 1 April",
      "bm.none": "No storm warning in effect",
      "bm.na": "Data currently unavailable",
      "bm.issued": "Issued",
      "bm.lvl1": "Level 1",
      "bm.lvl2": "Level 2",
      "bm.chip0": "no warning",
      "bm.west": "Western basin",
      "bm.central": "Central basin",
      "bm.east": "Eastern basin",
      "bm.note.off": "The Lake Balaton storm warning service operates from 1 April to 31 October.",
      "bm.note0": "Wind gusts below 12 m/s expected.",
      "bm.note1": "Level 1: wind gusts of 12–16.9 m/s expected.",
      "bm.note2": "Level 2: wind gusts above 17 m/s expected.",
      "bm.water": "Water",
      "bm.water.sub": "measured at Siófok",
      "bm.level": "Water level",
      "bm.st.Balaton átlag": "lake average",
      "bm.st.Siófok": "Siófok",
      "bm.src.storm": "Storm warning",
      "bm.attr.hm": "Database: Meteorológiai Adattár (Meteorological Data Repository), HungaroMet Nonprofit Zrt.",
      "bm.attr.ovf": "The data come from the Országos Vízügyi Főigazgatóság (General Directorate of Water Management), a body performing public duties.",
      "bm.src.water": "Water and water level",
      "bm.disclaimer": "The official warning is given by the shore warning lights and met.hu. For information only.",
      "bm.sheet.water.t": "Water temperature",
      "bm.sheet.water.p": "The surface water temperature of Lake Balaton is currently measured only at Siófok, once each morning. Elsewhere on the lake – especially along the shallower southern shore – the temperature may differ.",
      "bm.sheet.level.t": "Water level",
      "bm.sheet.level.p1": "This is not the depth of the water, just a gauge reading of the lake's level: the higher it is, the more water there is in the lake.",
      "bm.sheet.level.p2": "The summer upper limit is 120 cm.",
      "bm.sheet.src": "Source: General Directorate of Water Management (OVF) · for information only",
      "bm.close": "Close"
    },
    de: {
      "bm.title": "Balaton jetzt",
      "bm.off": "Sturmwarnung: außerhalb der Saison",
      "bm.off.upd": "ab 1. April",
      "bm.none": "Keine Sturmwarnung aktiv",
      "bm.na": "Daten derzeit nicht verfügbar",
      "bm.issued": "Ausgegeben",
      "bm.lvl1": "Stufe I",
      "bm.lvl2": "Stufe II",
      "bm.chip0": "keine Warnung",
      "bm.west": "Westliches Becken",
      "bm.central": "Mittleres Becken",
      "bm.east": "Östliches Becken",
      "bm.note.off": "Der Sturmwarndienst am Balaton ist vom 1. April bis 31. Oktober in Betrieb.",
      "bm.note0": "Windböen unter 12 m/s erwartet.",
      "bm.note1": "Stufe I: Windböen von 12–16,9 m/s erwartet.",
      "bm.note2": "Stufe II: Windböen über 17 m/s erwartet.",
      "bm.water": "Wasser",
      "bm.water.sub": "gemessen in Siófok",
      "bm.level": "Wasserstand",
      "bm.st.Balaton átlag": "Seedurchschnitt",
      "bm.st.Siófok": "Siófok",
      "bm.src.storm": "Sturmwarnung",
      "bm.attr.hm": "Datenbank: Meteorológiai Adattár (Meteorologisches Datenarchiv), HungaroMet Nonprofit Zrt.",
      "bm.attr.ovf": "Die Daten stammen von der Országos Vízügyi Főigazgatóság (Generaldirektion für Wasserwirtschaft), einer Stelle, die öffentliche Aufgaben wahrnimmt.",
      "bm.src.water": "Wasser und Wasserstand",
      "bm.disclaimer": "Maßgeblich sind die Warnleuchten am Ufer und met.hu. Nur zur Information.",
      "bm.sheet.water.t": "Wassertemperatur",
      "bm.sheet.water.p": "Die Oberflächentemperatur des Balaton wird derzeit nur in Siófok gemessen, einmal täglich am Morgen. An anderen Stellen – vor allem am flacheren Südufer – kann die Wassertemperatur davon abweichen.",
      "bm.sheet.level.t": "Wasserstand",
      "bm.sheet.level.p1": "Das ist nicht die Wassertiefe, sondern ein Pegelwert für den Seespiegel: je höher, desto mehr Wasser ist im See.",
      "bm.sheet.level.p2": "Die sommerliche Obergrenze liegt bei 120 cm.",
      "bm.sheet.src": "Quelle: Generaldirektion für Wasserwirtschaft (OVF) · nur zur Information",
      "bm.close": "Schließen"
    }
  };

  function nyelv() {
    var l = (window.currentLang || "hu").toLowerCase();
    return SZOVEG[l] ? l : "hu";
  }
  function tx(k) {
    var d = SZOVEG[nyelv()];
    return d[k] != null ? d[k] : SZOVEG.hu[k] != null ? SZOVEG.hu[k] : k;
  }
  function locale() {
    return { hu: "hu-HU", en: "en-GB", de: "de-DE" }[nyelv()];
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Időpont: ha ma volt, csak az óra:perc; egyébként a dátum (Budapest szerint)
  function ido(isoStr) {
    if (!isoStr) return "";
    var d = new Date(isoStr);
    if (isNaN(d)) return "";
    var tz = "Europe/Budapest";
    var nap = function (x) { return x.toLocaleDateString("en-CA", { timeZone: tz }); };
    if (nap(d) === nap(new Date())) {
      return d.toLocaleTimeString(locale(), { timeZone: tz, hour: "2-digit", minute: "2-digit" });
    }
    return d.toLocaleDateString(locale(), { timeZone: tz, month: "short", day: "numeric" });
  }
  function szam(x, tizedes) {
    return Number(x).toLocaleString(locale(), { minimumFractionDigits: tizedes, maximumFractionDigits: tizedes });
  }

  var MEDENCE = [["nyugati", "bm.west"], ["kozepso", "bm.central"], ["keleti", "bm.east"]];

  // Több érintett medence rövid megnevezése, pl. "Középső és keleti medence"
  var MELLEKNEV = {
    hu: { nyugati: "nyugati", kozepso: "középső", keleti: "keleti", egy: "medence", tobb: "medence", mind: "Mindhárom medence", es: " és " },
    en: { nyugati: "western", kozepso: "central", keleti: "eastern", egy: "basin", tobb: "basins", mind: "All three basins", es: " and " },
    de: { nyugati: "westliches", kozepso: "mittleres", keleti: "östliches", egy: "Becken", tobb: "Becken", mind: "Alle drei Becken", es: " und " }
  };
  function medenceNevek(lista) {
    if (lista.length === 1) return tx(lista[0][1]);
    var d = MELLEKNEV[nyelv()];
    if (lista.length === 3) return d.mind;
    var s = lista.map(function (b) { return d[b[0]]; }).join(d.es) + " " + d.tobb;
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  var adat = null;
  try { adat = JSON.parse(localStorage.getItem(TAROLO_KULCS) || "null"); } catch (e) { adat = null; }

  function render() {
    var glass = document.getElementById("bmGlass");
    if (!glass) return;
    var nyitva = glass.classList.contains("bm-open");
    var v = adat && adat.viharjelzes;
    var stat, upd = "", dot = "", szint = 0, note = "", basinHtml = "";

    document.getElementById("bmTitle").textContent = tx("bm.title");

    if (!v) {
      stat = tx("bm.na");
    } else if (!v.szezonban) {
      stat = tx("bm.off");
      upd = tx("bm.off.upd");
      note = tx("bm.note.off");
    } else {
      var m = v.medencek || {};
      szint = Math.max(m.nyugati || 0, m.kozepso || 0, m.keleti || 0);
      dot = "l" + szint;
      if (szint === 0) {
        stat = tx("bm.none");
        note = tx("bm.note0");
      } else {
        var erintett = MEDENCE.filter(function (b) { return (m[b[0]] || 0) === szint; });
        stat = medenceNevek(erintett) + ": " + tx("bm.lvl" + szint);
        note = tx("bm.note" + szint);
      }
      basinHtml = MEDENCE.map(function (b) {
        var l = m[b[0]] || 0;
        var chip = l === 0 ? tx("bm.chip0") : tx("bm.lvl" + l);
        return '<div class="bm-basin"><span>' + esc(tx(b[1])) + '</span><span class="bm-chip l' + l + '">' + esc(chip) + "</span></div>";
      }).join("");
      if (v.kiadva_utc) upd = tx("bm.issued") + " " + ido(v.kiadva_utc);
    }

    glass.className = "bm-glass" + (szint ? " bm-l" + szint : "") + (nyitva ? " bm-open" : "");
    document.getElementById("bmStat").textContent = stat;
    document.getElementById("bmDot").className = "bm-dot " + dot;
    document.getElementById("bmUpd").textContent = upd;
    document.getElementById("bmBasins").innerHTML = basinHtml;
    document.getElementById("bmNote").textContent = note;

    var w = adat && adat.vizho, s = adat && adat.vizszint;
    document.getElementById("bmWaterK").textContent = tx("bm.water");
    document.getElementById("bmWaterV").textContent = w ? szam(w.ertek_c, 1) + " °C" : "–";
    document.getElementById("bmWaterS").textContent = w ? tx("bm.water.sub") + " · " + ido(w.meres_utc) : "";
    document.getElementById("bmLevelK").textContent = tx("bm.level");
    document.getElementById("bmLevelV").textContent = s ? szam(s.ertek_cm, 0) + " cm" : "–";
    document.getElementById("bmLevelS").textContent = s ? tx("bm.st." + s.allomas) + " · " + ido(s.meres_utc) : "";

    // Magyarul a postaládában lévő hivatalos szöveg, más nyelven a lefordított változat (a hivatalos nevek magyarul maradnak)
    var hm = nyelv() === "hu" ? ((v && v.forras) || tx("bm.attr.hm")) : tx("bm.attr.hm");
    var ovf = nyelv() === "hu" ? ((w && w.forras) || (s && s.forras) || tx("bm.attr.ovf")) : tx("bm.attr.ovf");
    document.getElementById("bmSrc").innerHTML =
      esc(tx("bm.src.storm")) + " – " + esc(hm) + "<br>" +
      esc(tx("bm.src.water")) + " – " + esc(ovf) + "<br>" +
      esc(tx("bm.disclaimer"));
  }

  function betolt() {
    fetch(ADAT_URL + "?t=" + Math.floor(Date.now() / 60000), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        adat = j;
        try { localStorage.setItem(TAROLO_KULCS, JSON.stringify(j)); } catch (e) {}
        render();
      })
      .catch(function () { render(); }); // marad az utolsó elmentett adat
  }

  // --- Magyarázó lap ---
  function lap(fajta) {
    var html = fajta === "water"
      ? "<h3>" + esc(tx("bm.sheet.water.t")) + "</h3><p>" + esc(tx("bm.sheet.water.p")) + "</p>"
      : "<h3>" + esc(tx("bm.sheet.level.t")) + "</h3><p>" + esc(tx("bm.sheet.level.p1")) + "</p><p>" + esc(tx("bm.sheet.level.p2")) + "</p>";
    html += '<p class="bm-sheet-src">' + esc(tx("bm.sheet.src")) + "</p>";
    document.getElementById("bmSheetC").innerHTML = html;
    document.getElementById("bmSheetX").textContent = tx("bm.close");
    document.body.classList.add("bm-sheet-on");
    document.getElementById("bmSheetX").focus();
  }
  function lapZar() { document.body.classList.remove("bm-sheet-on"); }

  function init() {
    var glass = document.getElementById("bmGlass");
    if (!glass) return;
    var bar = document.getElementById("bmBar");
    bar.addEventListener("click", function () {
      var o = glass.classList.toggle("bm-open");
      bar.setAttribute("aria-expanded", o ? "true" : "false");
    });
    document.getElementById("bmWater").addEventListener("click", function () { lap("water"); });
    document.getElementById("bmLevel").addEventListener("click", function () { lap("level"); });
    document.getElementById("bmSheetX").addEventListener("click", lapZar);
    document.getElementById("bmSheetBg").addEventListener("click", lapZar);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lapZar(); });
    // Nyelvváltáskor az app hashchange eseményt küld – ilyenkor újrarajzolunk
    window.addEventListener("hashchange", render);
    window.addEventListener("popstate", render);
    render();
    betolt();
    setInterval(betolt, FRISSITES_MS);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) betolt(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
