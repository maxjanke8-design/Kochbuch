// Gemeinsame Logik für Rezeptseite und Wochenliste.
// Gespeichert wird nur auf dem jeweiligen Gerät (localStorage).
const $ = id => document.getElementById(id);

function laden(key, sonst) {
  try { return JSON.parse(localStorage.getItem("kochbuch:" + key)) ?? sonst; } catch { return sonst; }
}
function sichern(key, wert) {
  try { localStorage.setItem("kochbuch:" + key, JSON.stringify(wert)); return true; } catch { return false; }
}

// Zustand eines Rezepts: Personenzahl und "habe ich schon" je Zutat.
// Ohne eigene Auswahl gelten Vorratszutaten (4. Feld "vorrat") als vorhanden.
function zustand(r) {
  const s = laden("rezept:" + r.id, {});
  return {
    n: s.n >= 1 ? s.n : r.personen,
    haken: s.haken || {},
    hat(z) { return this.haken[z[2]] ?? z[3] === "vorrat"; }
  };
}

// Stückzahlen aufrunden (halbe Zwiebeln gibt es nicht zu kaufen), g und ml auf 5er.
function runden(menge, einheit) {
  if (!einheit) return Math.ceil(menge - 1e-9);
  if ((einheit === "g" || einheit === "ml") && menge >= 20) return Math.round(menge / 5) * 5;
  return Math.round(menge * 10) / 10;
}

// Name "Einzahl|Mehrzahl", z. B. "Zwiebel|Zwiebeln"
function text(menge, einheit, name) {
  const m = runden(menge, einheit), [eins, viele] = name.split("|");
  return [m.toLocaleString("de-DE"), einheit, m === 1 || !viele ? eins : viele].filter(Boolean).join(" ");
}

// Knöpfe zum Weitergeben einer Liste
function ausgeben(liste) {
  const melden = t => $("status").textContent = t;
  const kopieren = async () => {
    if (!liste()) return melden("Die Liste ist leer.");
    try { await navigator.clipboard.writeText(liste()); melden("Kopiert. In Erinnerungen einfügen."); }
    catch { melden("Kopieren hat nicht geklappt."); }
  };
  $("kopieren").onclick = kopieren;
  // Startet den Kurzbefehl "Einkaufsliste" auf dem iPhone: ein Eintrag pro Zeile
  $("erinnern").onclick = () => {
    if (!liste()) return melden("Die Liste ist leer.");
    location.href = "shortcuts://run-shortcut?name=Einkaufsliste&input=text&text=" + encodeURIComponent(liste());
  };
  $("teilen").onclick = () => {
    if (!liste()) return melden("Die Liste ist leer.");
    navigator.share ? navigator.share({text: liste()}).catch(() => {}) : kopieren();
  };
}

function zeileMitHaken(beschriftung, an, beiAenderung) {
  const li = document.createElement("li"), l = document.createElement("label"),
        c = document.createElement("input"), s = document.createElement("span");
  c.type = "checkbox"; c.checked = an; s.textContent = beschriftung;
  c.onchange = () => beiAenderung(c.checked);
  l.append(c, s); li.append(l); return li;
}

// Anzahl der gesammelten Rezepte auf dem Wochenlisten-Knopf anzeigen
function wochenzahl() {
  const woche = laden("woche", {}), n = REZEPTE.filter(r => r.id in woche).length;
  for (const a of document.querySelectorAll(".wochenlink")) a.textContent = "Wochenliste ansehen" + (n ? " (" + n + ")" : "");
}
