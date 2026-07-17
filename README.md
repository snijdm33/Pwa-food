# Voeding — calorie- & eiwittracker (PWA)

Een kleine, installeerbare web-app om bij te houden wat je eet, met direct
inzicht in calorieën en eiwitten. Werkt volledig in de browser, geen server
nodig, alle data blijft op je telefoon.

## Functionaliteit

- **Tekstueel invoeren**: zoek een product (bv. "kipfilet", "appel") en kies
  uit een lokale database met ~90 veelgebruikte producten, aangevuld met
  live resultaten van [Open Food Facts](https://world.openfoodfacts.org)
  (gratis, geen API-sleutel nodig).
- **Foto-invoeren**: maak of kies een foto, de app herkent het gerecht en
  schat de portiegrootte via de Claude API (vision). Hiervoor is een eigen
  Anthropic API-sleutel nodig, zie hieronder.
- **Gram of stuks**: kies per item of je de hoeveelheid in gram opgeeft, of
  als aantal stuks (met instelbaar gewicht per stuk, bv. 1 ei = 50 g).
- Direct zichtbare kcal/eiwit-preview voordat je iets toevoegt.
- Dagoverzicht met totalen (optioneel met dagdoelen), en een dagboek dat je
  items kunt verwijderen.
- "Vaak gebruikt"-lijst voor snel opnieuw toevoegen.
- Installeerbaar als PWA (Add to Home Screen), met offline app-shell via
  een service worker.

## Foto-herkenning instellen

Foto-herkenning gebruikt de Claude API rechtstreeks vanuit je browser —
er is geen eigen server die je sleutel ziet of verwerkt.

1. Maak een API-sleutel op [console.anthropic.com](https://console.anthropic.com).
2. Open in de app **Instellingen** (tandwiel rechtsboven) en plak de sleutel.
3. De sleutel wordt alleen lokaal opgeslagen (`localStorage`) op dit
   apparaat/deze browser en nooit meegestuurd naar een andere server dan
   `api.anthropic.com`.
4. Gebruik van de Claude API kost credits op je eigen Anthropic-account.

Zonder sleutel werkt de rest van de app (tekstueel invoeren, dagboek,
doelen) gewoon.

## Lokaal draaien

Statische bestanden, dus elke simpele webserver volstaat, bijvoorbeeld:

```bash
npx serve .
# of
python3 -m http.server 8080
```

Open daarna `http://localhost:8080` op je telefoon (zelfde wifi-netwerk) of
in de browser op je computer.

## Op je telefoon installeren

1. Zet de app online (zie hieronder voor GitHub Pages) of open het lokale
   adres in de browser op je telefoon.
2. **iOS (Safari)**: Deel-knop → "Zet op beginscherm".
3. **Android (Chrome)**: menu (⋮) → "App installeren" / "Toevoegen aan
   startscherm".

PWA's vereisen HTTPS (behalve `localhost`), dus voor gebruik op je telefoon
via wifi heb je een HTTPS-hosting nodig zoals GitHub Pages.

## Publiceren via GitHub Pages

Deze repo bevat een workflow (`.github/workflows/deploy-pages.yml`) die de
app automatisch publiceert bij elke push naar `main`:

1. Zet deze branch in een pull request naar `main` en merge.
2. Ga in de GitHub-repo naar **Settings → Pages** en zet **Source** op
   "GitHub Actions".
3. Na de eerstvolgende push naar `main` krijg je een URL zoals
   `https://<gebruiker>.github.io/Pwa-food/`.

## Architectuur

- Geen build-stap: puur HTML/CSS/vanilla JS.
- `js/foodData.js` — lokale voedingsdatabase (per 100 g).
- `js/nutrition.js` — zoeklogica (lokaal + Open Food Facts).
- `js/vision.js` — foto-herkenning via de Claude API (bring-your-own-key).
- `js/store.js` — alle opslag in `localStorage` (instellingen, dagboek,
  "vaak gebruikt").
- `js/app.js` — UI-logica.
- `sw.js` — service worker die de app-shell cachet voor offline gebruik;
  API-aanroepen (Open Food Facts, Claude) worden nooit gecached.

## Beperkingen

- De lokale database dekt ~90 veelgebruikte producten; specifieke
  merkproducten komen via Open Food Facts (kwaliteit van data varieert per
  product).
- Foto-herkenning geeft een schatting van gerecht + portiegrootte — controleer
  en pas de hoeveelheid altijd aan voordat je toevoegt.
- Alle data staat lokaal in de browser; bij het wissen van browserdata of
  wisselen van apparaat gaat je dagboek verloren (er is geen sync/backend).
