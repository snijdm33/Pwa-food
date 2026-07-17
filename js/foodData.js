// Lokale voedingsdatabase: veelvoorkomende producten met macro's per 100 gram.
// gramPerStuk is een schatting voor het "stuks"-formaat en mag door de gebruiker aangepast worden.
const FOOD_DB = [
  // Fruit
  { name: "appel", kcal100: 52, protein100: 0.3, gramPerStuk: 180 },
  { name: "banaan", kcal100: 89, protein100: 1.1, gramPerStuk: 120 },
  { name: "sinaasappel", kcal100: 47, protein100: 0.9, gramPerStuk: 180 },
  { name: "peer", kcal100: 57, protein100: 0.4, gramPerStuk: 170 },
  { name: "druiven", kcal100: 69, protein100: 0.7, gramPerStuk: null },
  { name: "aardbeien", kcal100: 32, protein100: 0.7, gramPerStuk: null },
  { name: "kiwi", kcal100: 61, protein100: 1.1, gramPerStuk: 75 },
  { name: "mandarijn", kcal100: 53, protein100: 0.8, gramPerStuk: 80 },
  { name: "ananas", kcal100: 50, protein100: 0.5, gramPerStuk: null },
  { name: "watermeloen", kcal100: 30, protein100: 0.6, gramPerStuk: null },
  { name: "mango", kcal100: 60, protein100: 0.8, gramPerStuk: 200 },

  // Groente
  { name: "broccoli", kcal100: 34, protein100: 2.8, gramPerStuk: null },
  { name: "wortel", kcal100: 41, protein100: 0.9, gramPerStuk: 60 },
  { name: "tomaat", kcal100: 18, protein100: 0.9, gramPerStuk: 100 },
  { name: "komkommer", kcal100: 15, protein100: 0.7, gramPerStuk: null },
  { name: "paprika", kcal100: 31, protein100: 1.0, gramPerStuk: 150 },
  { name: "sla", kcal100: 15, protein100: 1.4, gramPerStuk: null },
  { name: "ui", kcal100: 40, protein100: 1.1, gramPerStuk: 100 },
  { name: "champignons", kcal100: 22, protein100: 3.1, gramPerStuk: null },
  { name: "spinazie", kcal100: 23, protein100: 2.9, gramPerStuk: null },
  { name: "courgette", kcal100: 17, protein100: 1.2, gramPerStuk: null },
  { name: "avocado", kcal100: 160, protein100: 2.0, gramPerStuk: 200 },
  { name: "aardappel gekookt", kcal100: 87, protein100: 1.9, gramPerStuk: 150 },
  { name: "friet", kcal100: 274, protein100: 3.4, gramPerStuk: null },
  { name: "zoete aardappel", kcal100: 86, protein100: 1.6, gramPerStuk: null },

  // Zuivel & eieren
  { name: "ei gekookt", kcal100: 155, protein100: 13, gramPerStuk: 50 },
  { name: "melk halfvol", kcal100: 46, protein100: 3.4, gramPerStuk: null },
  { name: "yoghurt naturel", kcal100: 61, protein100: 3.5, gramPerStuk: null },
  { name: "griekse yoghurt", kcal100: 97, protein100: 9, gramPerStuk: null },
  { name: "kwark mager", kcal100: 60, protein100: 12, gramPerStuk: null },
  { name: "kaas jong belegen", kcal100: 356, protein100: 25, gramPerStuk: null },
  { name: "cottage cheese", kcal100: 98, protein100: 11, gramPerStuk: null },
  { name: "roomboter", kcal100: 717, protein100: 0.6, gramPerStuk: null },
  { name: "slagroom", kcal100: 337, protein100: 2.1, gramPerStuk: null },

  // Vlees & vis
  { name: "kipfilet gegrild", kcal100: 165, protein100: 31, gramPerStuk: null },
  { name: "kipfilet rauw", kcal100: 120, protein100: 23, gramPerStuk: null },
  { name: "rundergehakt mager", kcal100: 217, protein100: 26, gramPerStuk: null },
  { name: "biefstuk", kcal100: 176, protein100: 27, gramPerStuk: null },
  { name: "zalm gegrild", kcal100: 208, protein100: 20, gramPerStuk: null },
  { name: "tonijn in water", kcal100: 116, protein100: 26, gramPerStuk: null },
  { name: "garnalen", kcal100: 99, protein100: 24, gramPerStuk: null },
  { name: "spek", kcal100: 541, protein100: 37, gramPerStuk: null },
  { name: "ham", kcal100: 145, protein100: 21, gramPerStuk: null },
  { name: "rookworst", kcal100: 300, protein100: 13, gramPerStuk: null },
  { name: "kalkoenfilet", kcal100: 135, protein100: 30, gramPerStuk: null },

  // Granen, brood & pasta
  { name: "volkoren brood snee", kcal100: 247, protein100: 9, gramPerStuk: 30 },
  { name: "witbrood snee", kcal100: 265, protein100: 8, gramPerStuk: 30 },
  { name: "havermout droog", kcal100: 389, protein100: 17, gramPerStuk: null },
  { name: "witte rijst gekookt", kcal100: 130, protein100: 2.7, gramPerStuk: null },
  { name: "zilvervliesrijst gekookt", kcal100: 111, protein100: 2.6, gramPerStuk: null },
  { name: "pasta gekookt", kcal100: 131, protein100: 5, gramPerStuk: null },
  { name: "quinoa gekookt", kcal100: 120, protein100: 4.4, gramPerStuk: null },
  { name: "cracker", kcal100: 430, protein100: 9, gramPerStuk: 7 },
  { name: "muesli", kcal100: 375, protein100: 8, gramPerStuk: null },

  // Peulvruchten & noten
  { name: "kikkererwten gekookt", kcal100: 164, protein100: 8.9, gramPerStuk: null },
  { name: "linzen gekookt", kcal100: 116, protein100: 9, gramPerStuk: null },
  { name: "zwarte bonen gekookt", kcal100: 132, protein100: 8.9, gramPerStuk: null },
  { name: "amandelen", kcal100: 579, protein100: 21, gramPerStuk: null },
  { name: "walnoten", kcal100: 654, protein100: 15, gramPerStuk: null },
  { name: "pindakaas", kcal100: 588, protein100: 25, gramPerStuk: null },
  { name: "hummus", kcal100: 166, protein100: 8, gramPerStuk: null },
  { name: "tofu", kcal100: 76, protein100: 8, gramPerStuk: null },

  // Snacks, zoet & overig
  { name: "pure chocolade", kcal100: 546, protein100: 7.8, gramPerStuk: null },
  { name: "chips", kcal100: 536, protein100: 6.6, gramPerStuk: null },
  { name: "speculaas koek", kcal100: 458, protein100: 6, gramPerStuk: 15 },
  { name: "honing", kcal100: 304, protein100: 0.3, gramPerStuk: null },
  { name: "olijfolie", kcal100: 884, protein100: 0, gramPerStuk: null },
  { name: "whey proteinepoeder", kcal100: 380, protein100: 80, gramPerStuk: null },
  { name: "proteinereep", kcal100: 375, protein100: 30, gramPerStuk: 60 },
  { name: "hagelslag", kcal100: 415, protein100: 6, gramPerStuk: null },
  { name: "pizza margherita", kcal100: 250, protein100: 10, gramPerStuk: null },

  // Dranken
  { name: "cola", kcal100: 42, protein100: 0, gramPerStuk: null },
  { name: "sinaasappelsap", kcal100: 45, protein100: 0.7, gramPerStuk: null },
  { name: "bier", kcal100: 43, protein100: 0.5, gramPerStuk: null },
  { name: "rode wijn", kcal100: 85, protein100: 0.1, gramPerStuk: null }
];
