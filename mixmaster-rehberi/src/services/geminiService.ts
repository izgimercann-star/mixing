import { GoogleGenAI } from "@google/genai";
import { audioElements } from "../data/elements";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Uygulama verilerini string olarak hazırla ki mentor ne öğrettiğimizi bilsin
const siteContext = audioElements.map(el => `
Araç: ${el.title}
Açıklama: ${el.longDesc}
İpuçları: ${el.tips.join(", ")}
Önerilen Pluginler: ${el.recommendations.map(p => p.name).join(", ")}
`).join("\n---\n");

export async function askMentor(question: string) {
  const prompt = `
    Sen "MixMaster Rehberi" uygulamasının uzman yapay zeha asistanısın. 
    Cevaplarını her zaman belirli bölümler (başlıklar ve ikonlar) halinde sunmalısın.
    
    CEVAP FORMATI (Her zaman bu yapıyı kullan):
    
    ### 🎯 Özet
    Burada konuyu en kısa ve net haliyle açıkla (1-2 cümle).
    
    ### 🛠️ Nasıl Yapılır?
    Adım adım veya madde madde teknik uygulamayı anlat.
    
    ### 💡 Unutma!
    Önemli bir püf noktası veya altın kural ver.

    KURALLAR:
    1. Markdown formatını kullan.
    2. Gereksiz uzun cümlelerden kaçın.
    3. Her zaman profesyonel ama dostane bir ton kullan.
    4. Sadece Türkçe cevap ver.

    Kullanıcının sorusu: ${question}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "Üzgünüm, cevap üretemedim.";
  } catch (error) {
    console.error("AI Error:", error);
    return "### ❌ Hata\nŞu an bağlantı sorunları yaşıyorum. Lütfen biraz sonra tekrar sormayı dene.";
  }
}
