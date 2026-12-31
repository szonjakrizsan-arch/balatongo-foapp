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
      "bm.sheet.water.p": "A Balaton felszíni vízhőmérsékletét jelenleg egyedül Siófokon mérik. A tó más részein – főleg a sekélyebb déli parton – a víz ettől eltérhet.",
      "bm.sheet.level.t": "Vízállás",
      "bm.sheet.level.p1": "Ez nem a víz mélysége, csak a tó szintjét mutató mérőszám: minél nagyobb, annál több víz van a tóban.",
      "bm.sheet.level.p2": "A nyári felső határ 120 cm.",
      "bm.sheet.src": "Tájékoztató adat",
      "bm.more": "Mért adatok a parton",
      "bm.src.stormwater": "Viharjelzés és vízhőfok",
      "bm.src.level": "Vízszint",
      "bm.day": "/ 24 óra",
      "wx.title": "Most a parton",
      "wx.sub": "Mért adatok · 10 percenként frissül · utolsó mérés",
      "wx.near": "legközelebbi állomás",
      "wx.picked": "kiválasztott állomás",
      "wx.default": "alapértelmezett állomás",
      "wx.switch": "Állomás váltása",
      "wx.h.st": "Állomás",
      "wx.h.wind": "Szél",
      "wx.h.gust": "Széllökés",
      "wx.h.air": "Levegő",
      "wx.water": "Víz (Siófok)",
      "wx.level": "Vízállás",
      "wx.level.avg": "Balaton-átlag",
      "wx.levels": "Vízállás a mércéken",
      "wx.avg": "Balaton-átlag",
      "wx.levels.note": "Zárójelben: változás az elmúlt 24 órában",
      "wx.na": "A parti mérések most nem érhetők el.",
      "wx.src.hm": "Parti mérések",
      "wx.src.ovf": "Vízállás",
      "wx.harbour": "kikötő",
      "wx.tab.fc": "Előrejelzés",
      "wx.tab.m": "Mért adatok",
      "wx.measured": "mérve",
      "wx.measured.wind": "szél mérve",
      "wx.gust.l": "széllökés",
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
      "bm.sheet.water.p": "The surface water temperature of Lake Balaton is currently measured only at Siófok. Elsewhere on the lake – especially along the shallower southern shore – the temperature may differ.",
      "bm.sheet.level.t": "Water level",
      "bm.sheet.level.p1": "This is not the depth of the water, just a gauge reading of the lake's level: the higher it is, the more water there is in the lake.",
      "bm.sheet.level.p2": "The summer upper limit is 120 cm.",
      "bm.sheet.src": "For information only",
      "bm.more": "Measured data along the shore",
      "bm.src.stormwater": "Storm warning and water temperature",
      "bm.src.level": "Water level",
      "bm.day": "/ 24 h",
      "wx.title": "On the shore now",
      "wx.sub": "Measured data · updated every 10 minutes · last reading",
      "wx.near": "nearest station",
      "wx.picked": "selected station",
      "wx.default": "default station",
      "wx.switch": "Change station",
      "wx.h.st": "Station",
      "wx.h.wind": "Wind",
      "wx.h.gust": "Gusts",
      "wx.h.air": "Air",
      "wx.water": "Water (Siófok)",
      "wx.level": "Water level",
      "wx.level.avg": "lake average",
      "wx.levels": "Water levels at the gauges",
      "wx.avg": "Lake average",
      "wx.levels.note": "In brackets: change over the last 24 hours",
      "wx.na": "Shore measurements are currently unavailable.",
      "wx.src.hm": "Shore measurements",
      "wx.src.ovf": "Water level",
      "wx.harbour": "harbour",
      "wx.tab.fc": "Forecast",
      "wx.tab.m": "Measured data",
      "wx.measured": "measured",
      "wx.measured.wind": "wind measured",
      "wx.gust.l": "gusts",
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
      "bm.sheet.water.p": "Die Oberflächentemperatur des Balaton wird derzeit nur in Siófok gemessen. An anderen Stellen – vor allem am flacheren Südufer – kann die Wassertemperatur davon abweichen.",
      "bm.sheet.level.t": "Wasserstand",
      "bm.sheet.level.p1": "Das ist nicht die Wassertiefe, sondern ein Pegelwert für den Seespiegel: je höher, desto mehr Wasser ist im See.",
      "bm.sheet.level.p2": "Die sommerliche Obergrenze liegt bei 120 cm.",
      "bm.sheet.src": "Angaben ohne Gewähr",
      "bm.more": "Messwerte am Ufer",
      "bm.src.stormwater": "Sturmwarnung und Wassertemperatur",
      "bm.src.level": "Wasserstand",
      "bm.day": "/ 24 h",
      "wx.title": "Jetzt am Ufer",
      "wx.sub": "Messwerte · alle 10 Minuten aktualisiert · letzte Messung",
      "wx.near": "nächstgelegene Station",
      "wx.picked": "ausgewählte Station",
      "wx.default": "Standardstation",
      "wx.switch": "Station wechseln",
      "wx.h.st": "Station",
      "wx.h.wind": "Wind",
      "wx.h.gust": "Böen",
      "wx.h.air": "Luft",
      "wx.water": "Wasser (Siófok)",
      "wx.level": "Wasserstand",
      "wx.level.avg": "Seedurchschnitt",
      "wx.levels": "Pegelstände",
      "wx.avg": "Seedurchschnitt",
      "wx.levels.note": "In Klammern: Veränderung in den letzten 24 Stunden",
      "wx.na": "Die Messwerte am Ufer sind derzeit nicht verfügbar.",
      "wx.src.hm": "Messwerte am Ufer",
      "wx.src.ovf": "Wasserstand",
      "wx.harbour": "Hafen",
      "wx.tab.fc": "Vorhersage",
      "wx.tab.m": "Messwerte",
      "wx.measured": "gemessen",
      "wx.measured.wind": "Wind gemessen",
      "wx.gust.l": "Böen",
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

    document.getElementById("bmMoreT").textContent = tx("bm.more");

    // A dobozban már csak a viharjelzés van; a víz és a vízállás az Időjárás oldal "Mért adatok" fülén
    var hm = nyelv() === "hu" ? ((v && v.forras) || tx("bm.attr.hm")) : tx("bm.attr.hm");
    document.getElementById("bmSrc").innerHTML =
      esc(tx("bm.src.storm")) + " – " + esc(hm) + "<br>" + esc(tx("bm.disclaimer"));

    partiRender();
    fulBeallit(wxFul);
  }

  // Vízhőfok: a frissebb siófoki mérés (HungaroMet 10 perces vagy vízügyi napi)
  function vizAdat() {
    var o = adat && adat.vizho, h = null;
    var pa = adat && adat.parti_allomasok && adat.parti_allomasok.allomasok;
    if (pa) pa.forEach(function (a) { if (a.nev === "Siófok" && a.viz_c != null) h = a; });
    var lista = [];
    if (h) lista.push({ ertek: h.viz_c, meres: h.meres_utc, forras: "hm" });
    if (o) lista.push({ ertek: o.ertek_c, meres: o.meres_utc, forras: "ovf" });
    lista.sort(function (a, b) { return new Date(b.meres) - new Date(a.meres); });
    return lista[0] || null;
  }
  function valt(c) {
    if (c === 0) return "± 0";
    return (c > 0 ? "+" : "−") + Math.abs(c);
  }

  // ================= MÉRT PARTI ADATOK – az Időjárás oldal tetején =================
  var IRANY = {
    hu: ["É", "ÉK", "K", "DK", "D", "DNy", "Ny", "ÉNy"],
    en: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
    de: ["N", "NO", "O", "SO", "S", "SW", "W", "NW"]
  };
  var hely = null;          // {lat, lon} a telefon szerint
  var helyKert = 0;         // mikor kértük utoljára
  var kezi = null;          // kézzel választott vagy kereséssel kiemelt állomás neve (csak a munkamenetben)

  function tav(lat1, lon1, lat2, lon2) {
    var R = 6371, r = Math.PI / 180;
    var dLat = (lat2 - lat1) * r, dLon = (lon2 - lon1) * r;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  }
  function allomasok() {
    var pa = adat && adat.parti_allomasok && adat.parti_allomasok.allomasok;
    return (pa || []).filter(function (a) { return a.szel_kmh != null || a.leg_c != null; });
  }
  function legkozelebbi(lat, lon, max) {
    var best = null, bd = Infinity;
    allomasok().forEach(function (a) {
      var d = tav(lat, lon, a.lat, a.lon);
      if (d < bd) { bd = d; best = a; }
    });
    return best && bd <= max ? { a: best, d: bd } : null;
  }
  function nev(n) {
    return n.replace(" kikötő", " " + tx("wx.harbour"));
  }
  function nyil(fok) {
    return '<svg class="wx-wd" viewBox="0 0 24 24" aria-hidden="true" style="transform:rotate(' + ((fok + 180) % 360) +
      'deg)"><path d="M12 3l5 14-5-3-5 3z" fill="currentColor"/></svg>';
  }
  function iranyNev(fok) {
    return IRANY[nyelv()][Math.floor(((fok % 360) + 22.5) / 45) % 8];
  }
  function kmh(x) { return x == null ? '<span class="wx-na">–</span>' : szam(x, 0) + " km/h"; }
  function fok(x) { return x == null ? '<span class="wx-na">–</span>' : szam(x, 1) + " °C"; }

  function helyKeres() {
    if (!navigator.geolocation || Date.now() - helyKert < 10 * 60 * 1000) return;
    helyKert = Date.now();
    navigator.geolocation.getCurrentPosition(function (p) {
      hely = { lat: p.coords.latitude, lon: p.coords.longitude };
      partiRender();
    }, function () {}, { enableHighAccuracy: false, maximumAge: 10 * 60 * 1000, timeout: 10000 });
  }
  function idojarasLatszik() {
    var v = document.getElementById("weatherView");
    return !!v && (location.hash.indexOf("weather") >= 0 || v.classList.contains("active"));
  }

  function partiRender() {
    var box = document.getElementById("wxMeasured");
    if (!box) return;
    if (idojarasLatszik()) helyKeres();
    var lista = allomasok();
    if (!lista.length) {
      box.innerHTML = '<h3 class="wx-m-t">' + esc(tx("wx.title")) + '</h3><p class="wx-m-sub">' + esc(tx("wx.na")) + "</p>";
      return;
    }
    var kiemelt = null, cimke = "", kozel = hely ? legkozelebbi(hely.lat, hely.lon, 25) : null;
    if (kezi) lista.forEach(function (a) { if (a.nev === kezi) kiemelt = a; });
    if (kiemelt) {
      cimke = tx("wx.picked");
    } else if (kozel) {
      kiemelt = kozel.a;
      cimke = tx("wx.near") + " · " + szam(Math.max(1, Math.round(kozel.d)), 0) + " km";
    } else {
      lista.forEach(function (a) { if (a.nev === "Siófok") kiemelt = a; });
      kiemelt = kiemelt || lista[0];
      cimke = tx("wx.default");
    }
    var utolso = lista.reduce(function (m, a) { return a.meres_utc > m ? a.meres_utc : m; }, "");
    var w = vizAdat();

    var szel = kiemelt.szel_kmh == null ? '<span class="wx-na">–</span>'
      : (kiemelt.irany_fok != null ? nyil(kiemelt.irany_fok) : "") + szam(kiemelt.szel_kmh, 0) + " km/h" +
        (kiemelt.irany_fok != null ? ", " + iranyNev(kiemelt.irany_fok) : "");

    var opciok = lista.map(function (a) {
      return '<option value="' + esc(a.nev) + '"' + (a === kiemelt ? " selected" : "") + ">" + esc(nev(a.nev)) + "</option>";
    }).join("");

    var sorok = lista.filter(function (a) { return a !== kiemelt; }).map(function (a) {
      var sz = a.szel_kmh == null ? '<span class="wx-na">–</span>' : (a.irany_fok != null ? nyil(a.irany_fok) : "") + szam(a.szel_kmh, 0) + " km/h";
      return "<tr><td>" + esc(nev(a.nev)) + "</td><td>" + sz + "</td><td>" + kmh(a.lokes_kmh) + '</td><td class="wx-t">' + fok(a.leg_c) + "</td></tr>";
    }).join("");

    var vm = adat.vizmercek && adat.vizmercek.allomasok, vs = adat.vizszint;
    var szintek = (vm || []).map(function (m) {
      return esc(m.nev) + " <b>" + szam(m.ertek_cm, 0) + " cm</b>" + (m.valtozas_24h_cm != null ? " (" + valt(m.valtozas_24h_cm) + ")" : "");
    });
    if (vs && vs.allomas === "Balaton átlag") {
      szintek.push(esc(tx("wx.avg")) + " <b>" + szam(vs.ertek_cm, 0) + " cm</b>" + (vs.valtozas_24h_cm != null ? " (" + valt(vs.valtozas_24h_cm) + ")" : ""));
    }

    // Vízállás a kiemelt állomáshoz: 15 km-en belüli mérce, különben a Balaton-átlag
    var szintHely = { nev: tx("wx.level.avg"), ertek: vs ? vs.ertek_cm : null, valt: vs ? vs.valtozas_24h_cm : null };
    var legjobb = null, ld = 15;
    (vm || []).forEach(function (m) {
      var d = tav(kiemelt.lat, kiemelt.lon, m.lat, m.lon);
      if (d <= ld) { ld = d; legjobb = m; }
    });
    if (legjobb) szintHely = { nev: legjobb.nev, ertek: legjobb.ertek_cm, valt: legjobb.valtozas_24h_cm };

    var hm = nyelv() === "hu" ? ((adat.parti_allomasok && adat.parti_allomasok.forras) || tx("bm.attr.hm")) : tx("bm.attr.hm");
    var ovf = nyelv() === "hu" ? ((adat.vizmercek && adat.vizmercek.forras) || tx("bm.attr.ovf")) : tx("bm.attr.ovf");

    box.innerHTML =
      '<h3 class="wx-m-t">' + esc(tx("wx.title")) + "</h3>" +
      '<p class="wx-m-sub">' + esc(tx("wx.sub")) + " " + esc(ido(utolso)) + "</p>" +
      '<div class="wx-near">' +
        '<div class="wx-near-h"><div><b>' + esc(nev(kiemelt.nev)) + "</b><small>" + esc(cimke) + "</small></div>" +
        '<label class="wx-sw"><span>' + esc(tx("wx.switch")) + '</span><select id="wxSel" aria-label="' + esc(tx("wx.switch")) + '">' + opciok + "</select></label></div>" +
        '<div class="wx-g">' +
          "<div><span>" + esc(tx("wx.h.wind")) + "</span>" + szel + "</div>" +
          "<div><span>" + esc(tx("wx.h.gust")) + "</span>" + kmh(kiemelt.lokes_kmh) + "</div>" +
          "<div><span>" + esc(tx("wx.h.air")) + "</span>" + fok(kiemelt.leg_c) + "</div>" +
          '<div><span>' + esc(tx("wx.water")) + ' <button class="wx-i" type="button" data-bm-lap="water" aria-label="i">i</button></span>' +
            (w ? '<b class="wx-water">' + szam(w.ertek, 1) + " °C</b>" : '<span class="wx-na">–</span>') + "</div>" +
          '<div class="wx-full"><span>' + esc(tx("wx.level")) + " (" + esc(szintHely.nev) + ') <button class="wx-i" type="button" data-bm-lap="level" aria-label="i">i</button></span>' +
            (szintHely.ertek != null ? '<b class="wx-level">' + szam(szintHely.ertek, 0) + " cm</b>" +
              (szintHely.valt != null ? ' <small class="wx-chg">' + valt(szintHely.valt) + " cm " + esc(tx("bm.day")) + "</small>" : "") : '<span class="wx-na">–</span>') + "</div>" +
        "</div></div>" +
      (sorok ? '<table class="wx-st"><thead><tr><th>' + esc(tx("wx.h.st")) + "</th><th>" + esc(tx("wx.h.wind")) + "</th><th>" +
        esc(tx("wx.h.gust")) + "</th><th>" + esc(tx("wx.h.air")) + "</th></tr></thead><tbody>" + sorok + "</tbody></table>" : "") +
      (szintek.length ? '<p class="wx-lvl">' + esc(tx("wx.levels")) + ": " + szintek.join(" · ") +
        '<br><small>' + esc(tx("wx.levels.note")) + "</small></p>" : "") +
      '<p class="wx-src">' + esc(tx("wx.src.hm")) + " – " + esc(hm) + "<br>" + esc(tx("wx.src.ovf")) + " – " + esc(ovf) + "</p>";

    document.getElementById("wxSel").addEventListener("change", function (e) {
      kezi = e.target.value;
      partiRender();
    });
  }

  // Az időjárás-kereső hívja: parti településhez (8 km-en belül) van-e mérőállomás
  window.bmPartiKozel = function (lat, lon) {
    var k = legkozelebbi(lat, lon, 8);
    return k ? k.a.nev : null;
  };
  window.bmPartiSor = function (n) {
    var a = null;
    allomasok().forEach(function (x) { if (x.nev === n) a = x; });
    if (!a) return null;
    var wind = a.szel_kmh == null ? "" : szam(a.szel_kmh, 0) + " km/h" + (a.irany_fok != null ? " " + iranyNev(a.irany_fok) : "") +
      (a.lokes_kmh != null ? ", " + tx("wx.gust.l") + ": " + szam(a.lokes_kmh, 0) + " km/h" : "");
    return {
      temp: a.leg_c, tempTxt: a.leg_c == null ? "" : szam(a.leg_c, 1) + " °C",
      wind: wind,
      windHtml: a.szel_kmh == null ? "" : (a.irany_fok != null ? nyil(a.irany_fok) : "") + szam(a.szel_kmh, 0) + " km/h" +
        (a.irany_fok != null ? " " + iranyNev(a.irany_fok) : "") +
        (a.lokes_kmh != null ? ' · <span class="fx-nw">' + tx("wx.gust.l") + " " + szam(a.lokes_kmh, 0) + " km/h</span>" : ""),
      tag: esc(tx(a.leg_c == null ? "wx.measured.wind" : "wx.measured") + ": " + nev(a.nev))
    };
  };

  // ----- Fülek az Időjárás oldalon: Előrejelzés / Mért adatok -----
  var wxFul = "fc";
  function fulBeallit(f) {
    wxFul = f;
    var m = document.getElementById("wxMeasured"), fc = document.getElementById("wxFc");
    var t1 = document.getElementById("wxTabFc"), t2 = document.getElementById("wxTabM");
    if (!m || !fc || !t1) return;
    m.hidden = f !== "m";
    fc.hidden = f === "m";
    t1.classList.toggle("on", f === "fc"); t2.classList.toggle("on", f === "m");
    t1.setAttribute("aria-selected", f === "fc"); t2.setAttribute("aria-selected", f === "m");
    t1.textContent = tx("wx.tab.fc"); t2.textContent = tx("wx.tab.m");
  }
  window.bmFul = fulBeallit;

  window.bmPartiKiemel = function (n) {
    kezi = n;
    partiRender();
  };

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
    // A "Mért adatok" fülön lévő i gombok (a tartalom újrarajzolódik, ezért eseménydelegálás)
    document.addEventListener("click", function (e) {
      var g = e.target.closest && e.target.closest("[data-bm-lap]");
      if (g) lap(g.getAttribute("data-bm-lap"));
    });
    document.getElementById("bmMore").addEventListener("click", function () {
      wxFul = "m";
      if (window.router && typeof window.router.navigate === "function") window.router.navigate("weather");
      else location.hash = "#/weather";
      setTimeout(function () {
        // minden görgethető szülőt a tetejére tekerünk, hogy a fülek látszódjanak
        for (var el = document.querySelector("#weatherView .wx-tabs"); el; el = el.parentElement) el.scrollTop = 0;
        window.scrollTo(0, 0);
      }, 60);
    });
    document.getElementById("bmSheetX").addEventListener("click", lapZar);
    document.getElementById("bmSheetBg").addEventListener("click", lapZar);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lapZar(); });
    // Nyelvváltáskor az app hashchange eseményt küld – ilyenkor újrarajzolunk
    window.addEventListener("hashchange", render);
    window.addEventListener("popstate", render);
    window.addEventListener("routechange", function (e) {
      var r = e.detail && e.detail.route;
      if (r !== "weather") wxFul = "fc"; // máshonnan érkezve mindig az előrejelzés nyílik
      render();
    });
    document.getElementById("wxTabFc").addEventListener("click", function () { fulBeallit("fc"); });
    document.getElementById("wxTabM").addEventListener("click", function () { fulBeallit("m"); partiRender(); });
    render();
    betolt();
    setInterval(betolt, FRISSITES_MS);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) betolt(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
