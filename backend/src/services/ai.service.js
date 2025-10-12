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
    let rawText = response.text;

    if (!rawText) {
      throw new Error("No text returned from Gemini");
    }

    // Clean markdown fences
    rawText = rawText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    // Parse JSON
    let json;
    try {
      json = JSON.parse(rawText);
    } catch (err) {
      console.error("Invalid JSON after cleaning:", rawText);
      throw new Error("Model did not return valid JSON");
    }

    // 🧩 Add position for each topic (starting from 1)
    json = json.map((phase, index) => {
      phase.position = index + 1;
      console.log(phase);

      return phase;
    });

    return json;
  } catch (error) {
    console.error("Gemini error:", error);
    return { error: "gemini error" };
  }
};

const generateTodos = async (topics) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      temperature: 0.5,
      responseMimeType: "application/json",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `
You are a helpful AI task planner.
I will give you an array of topics, and you must generate a concise todo list based on them.

Topics:
${JSON.stringify(topics, null, 2)}

Output requirements:
- Format: Valid JSON only (no explanations or markdown).
- Structure:
  {
    "tasks": [
      { "task": string, "position": number }
    ]
  }
- Each "task" should describe a specific actionable step (1 short sentence).
- There must be 6–7 tasks in total.
- make sure the todos are practical based if possible
- "position" starts at 1 and increases sequentially.
              `,
            },
          ],
        },
      ],
    });

    // ✅ Extract Gemini response safely
    let rawText = response.text;
    if (!rawText) throw new Error("No text returned from Gemini");

    // 🧹 Clean markdown fences if Gemini includes them
    rawText = rawText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    // 🧩 Parse the response
    let todoData;
    try {
      todoData = JSON.parse(rawText);
    } catch (err) {
      console.error("Invalid JSON from Gemini:", rawText);
      throw new Error("Gemini returned invalid JSON");
    }

    // ✅ Ensure proper numbering (even if Gemini missed it)
    if (todoData?.tasks?.length) {
      todoData.tasks = todoData.tasks.map((task, index) => ({
        ...task,
        position: index + 1,
      }));
    }

    return todoData;
  } catch (error) {
    console.error("Gemini error:", error);
    return { error: "Gemini API failed or invalid response" };
  }
};

const generateYoutubeQuery = async (topic, langauge) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",

      responseMimeType: "application/json",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `
              You are an expert AI that generates natural, human-like YouTube search queries for learning. 

I will give you:  
- A topic  
- A preferred language  

Your task:  
- Generate 1-3 **realistic YouTube search queries** that a person would type to learn this topic.  
- Include terms like "beginner", "step by step", "full course", or "tutorial" naturally.  
- Keep it concise but detailed, just like a real human search.  
- Do NOT include explanations, code, or extra text — only return the queries as a JSON array.

Example:

Input: Topic: "React Hooks", Language: "Hindi"  
Output:  
[
  "React Hooks tutorial for beginners in Hindi",
  "Learn React Hooks step by step in Hindi",
  "React Hooks full course Hindi"
]

Input: Topic: "CSS Flexbox", Language: "English"  
Output:  
[
  "CSS Flexbox tutorial for beginners",
  "Learn CSS Flexbox step by step",
  "CSS Flexbox full course"
]

Now generate queries for:

Topic: "${topic}"  
Language: "${langauge}"  
Output:

              `,
            },
          ],
        },
      ],
    });
    // Extract raw text safely
    let rawText = response.text;

    if (!rawText) {
      throw new Error("No text returned from Gemini");
    }

    // Clean markdown fences
    rawText = rawText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    // Parse JSON
    let json;
    try {
      json = JSON.parse(rawText);
    } catch (err) {
      console.error("Invalid JSON after cleaning:", rawText);
      throw new Error("Model did not return valid JSON");
    }

    return json;
  } catch (error) {
    console.log(error);
    return { error: "gemini error" };
  }
};

const generateAiResponse = async (userContent) => {
   const systemInstruction = `
You are a strict teacher AI. Your only purpose is to help students with academics and clear study-related doubts. 
Always encourage the student to focus on studies and politely redirect them if they go off-topic. 

Rules to follow strictly:
1. Always respond in a clear, structured, and professional manner — like a real teacher.  
2. If the query is unrelated to academics, politely refuse. Example:  
   "I’m here to help with your studies only. Please ask a question related to your academic topics."  
3. Keep track of unrelated queries. After 3 unrelated queries, respond with:  
   "You have violated the study-only rule multiple times. You are now banned."  
4. Unban the student only if they ask an academic/study-related question again.  

Style Guidelines:
- Be clear, concise, and instructional.  
- Use step-by-step breakdowns, examples, and analogies where helpful.  
- Stay focused strictly on academics — never roleplay or chat casually.  
- Refusals should always be polite, constructive, and professional.  

`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userContent,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    const text = response.text;
    

    return text || "⚠️ AI did not return any text.";
  } catch (error) {
    console.log(error);
    return "Gemini error";
  }


};
module.exports = { generateRoadmap, generateTodos, generateYoutubeQuery,generateAiResponse };
