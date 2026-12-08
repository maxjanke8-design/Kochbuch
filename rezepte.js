// Neue Rezepte hier ergänzen. Die "id" steckt im QR-Code: nach dem Drucken nie mehr ändern.
// ACHTUNG: Die Mengen sind Platzhalter, noch nicht deine echten Rezepte.
// Zutat: [Menge, Einheit, "Einzahl|Mehrzahl"]
// Vorrat (vorab abgehakt): viertes Feld, z. B. [1, "TL", "Salz", "vorrat"]
const REZEPTE = [
  { id: "linsensuppe", name: "Rote-Linsen-Suppe", personen: 2, zutaten: [
    [150, "g", "rote Linsen"], [1, "", "Zwiebel|Zwiebeln"], [2, "", "Karotte|Karotten"], [600, "ml", "Gemüsebrühe"] ] },
  { id: "kartoffelsuppe", name: "Kartoffelsuppe", personen: 2, zutaten: [
    [500, "g", "Kartoffeln"], [1, "", "Zwiebel|Zwiebeln"], [1, "", "Karotte|Karotten"], [600, "ml", "Gemüsebrühe"] ] },
  { id: "tuerkische-pasta", name: "Türkische Pasta mit Hackfleisch und Joghurt", personen: 2, zutaten: [
    [200, "g", "Pasta"], [250, "g", "Hackfleisch"], [150, "g", "Joghurt"], [1, "", "Knoblauchzehe|Knoblauchzehen"] ] }
];
