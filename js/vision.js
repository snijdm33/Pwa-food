// Foto-herkenning via de Claude API. Vereist een eigen Anthropic API-sleutel (Instellingen),
// die alleen lokaal in de browser wordt bewaard en rechtstreeks vanuit de telefoon naar
// api.anthropic.com wordt gestuurd. Er is geen eigen server die de sleutel ziet.
const Vision = (() => {
  const MODEL = "claude-sonnet-5";

  function resizeToBase64(file, maxDim = 768) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Kon foto niet lezen"));
      reader.onload = () => {
        img.onerror = () => reject(new Error("Kon foto niet decoderen"));
        img.onload = () => {
          let { width, height } = img;
          if (width > height && width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          canvas.getContext("2d").drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
          resolve(dataUrl.split(",")[1]);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function extractJson(text) {
    const cleaned = text.replace(/```json|```/g, "").trim();
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Geen JSON gevonden in antwoord");
    return JSON.parse(match[0]);
  }

  async function identifyFood(file, apiKey) {
    const base64 = await resizeToBase64(file);
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 300,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "image",
                source: { type: "base64", media_type: "image/jpeg", data: base64 }
              },
              {
                type: "text",
                text:
                  'Identificeer het voedsel op deze foto. Antwoord ALLEEN met geldige JSON, ' +
                  'zonder uitleg of opmaak, in dit exacte formaat: ' +
                  '{"naam": "korte Nederlandse naam van het gerecht/product", "gram_schatting": geheel getal}. ' +
                  "Schat het totale gewicht van de zichtbare portie in gram in."
              }
            ]
          }
        ]
      })
    });

    if (!res.ok) {
      let detail = "";
      try {
        const errBody = await res.json();
        detail = errBody?.error?.message || "";
      } catch {
        /* negeer parse-fouten van foutmelding */
      }
      if (res.status === 401) {
        throw new Error("API-sleutel ongeldig. Controleer je sleutel bij Instellingen.");
      }
      throw new Error(`Foto-herkenning mislukt (${res.status}). ${detail}`);
    }

    const data = await res.json();
    const text = data?.content?.[0]?.text || "";
    const parsed = extractJson(text);
    const naam = String(parsed.naam || "").trim();
    const gram = Number(parsed.gram_schatting);
    if (!naam) throw new Error("Kon geen voedsel herkennen op de foto.");
    return { naam, gram: Number.isFinite(gram) && gram > 0 ? Math.round(gram) : 150 };
  }

  return { identifyFood };
})();
