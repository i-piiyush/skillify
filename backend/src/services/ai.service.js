const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

const generateRoadmap = async (domain, level = "beginner") => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      temperature: 0.4,
      responseMimeType: "application/json",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `
You are an expert computer science mentor.
Generate a structured learning roadmap for the domain: "${domain}".
The roadmap should be tailored for the "${level}" level learner.

Output requirements:
- Format: Valid JSON only (no extra text).
- Structure: An array of objects.
- Each object must include:
  - "title": A concise title for that phase.
  - "topics": An array of strings.
    - Each topic must be 1–2 words max (so they can be used as frontend tags).
- Roadmap should be progressive according to the "${level}" level.
- Limit to 8-12 phases for clarity.

Do not include explanations, comments, or any text outside of the JSON.
              `,
            },
          ],
        },
      ],
    });

    // Extract raw text safely
    let rawText = response.text

    if (!rawText) {
      throw new Error("No text returned from Gemini");
    }



    // Clean markdown fences
    rawText = rawText.replace(/```json/gi, "").replace(/```/g, "").trim();

    // Parse JSON
    let json;
    try {
      json = JSON.parse(rawText);
    } catch (err) {
      console.error("Invalid JSON after cleaning:", rawText);
      throw new Error("Model did not return valid JSON");
    }

    // 🧩 Add position for each topic (starting from 1)
    json = json.map((phase,index) => {
     phase.position = index+1
     console.log(phase);
     
      return phase;
    });

    return json;
  } catch (error) {
    console.error("Gemini error:", error);
    return { error: "gemini error" };
  }
};


module.exports = generateRoadmap;
