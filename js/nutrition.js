// Zoekt voedingswaarden op: eerst in de lokale database, aangevuld met Open Food Facts (online, geen API-sleutel nodig).
const Nutrition = (() => {
  function normalize(s) {
    return s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .trim();
  }

  function localSearch(query) {
    const q = normalize(query);
    if (!q) return [];
    const scored = [];
    for (const item of FOOD_DB) {
      const n = normalize(item.name);
      let score = -1;
      if (n === q) score = 100;
      else if (n.startsWith(q)) score = 80;
      else if (n.includes(q)) score = 60;
      else if (q.split(" ").every((w) => n.includes(w))) score = 40;
      if (score > 0) scored.push({ ...item, source: "lokaal", score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 8);
  }

  async function offSearch(query) {
    const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
      query
    )}&search_simple=1&action=process&json=1&page_size=8`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Open Food Facts request mislukt");
    const data = await res.json();
    const products = data.products || [];
    return products
      .map((p) => {
        const n = p.nutriments || {};
        const kcal100 = n["energy-kcal_100g"];
        const protein100 = n["proteins_100g"];
        const name = p.product_name || p.generic_name;
        if (!name || kcal100 == null || protein100 == null) return null;
        return {
          name,
          kcal100: Number(kcal100),
          protein100: Number(protein100),
          gramPerStuk: null,
          source: "Open Food Facts"
        };
      })
      .filter(Boolean);
  }

  async function searchFood(query) {
    const local = localSearch(query);
    let combined = [...local];
    if (local.length < 5 && navigator.onLine) {
      try {
        const off = await offSearch(query);
        const existingNames = new Set(combined.map((c) => normalize(c.name)));
        for (const o of off) {
          if (!existingNames.has(normalize(o.name))) {
            combined.push(o);
            existingNames.add(normalize(o.name));
          }
        }
      } catch (err) {
        console.warn("Open Food Facts zoekopdracht mislukt:", err);
      }
    }
    return combined.slice(0, 10);
  }

  return { searchFood, localSearch, normalize };
})();
