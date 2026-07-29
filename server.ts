import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// 1. AI Teacher Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, subject, thinkingMode = false, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();

    // Determine model & thinking level based on prompt request / complexity
    const isMathOrScience = ["গণিত", "ভৌত বিজ্ঞান", "Mathematics", "Physical Science"].includes(subject);
    const useHighThinking = thinkingMode || isMathOrScience;
    
    // As per specification: use gemini-3.1-pro-preview with thinkingLevel: ThinkingLevel.HIGH when high thinking is enabled/relevant
    const model = useHighThinking ? "gemini-3.1-pro-preview" : "gemini-3.6-flash";
    
    const systemInstruction = `আপনি পশ্চিমবঙ্গ মধ্যশিক্ষা পর্ষদের (WBBSE) দশম শ্রেণীর (মাধ্যমিক ২০২৭) একজন অভিজ্ঞ, স্নেহশীল ও দক্ষ শিক্ষক। 
আপনার কাজ হলো শিক্ষার্থী মোহিত ও অন্যান্য মাধ্যমিক শিক্ষার্থীদের সহজ, সাবলীল ও নির্ভুলভাবে পড়াশোনায় সাহায্য করা।
বিষয়সূচি:
১. গণিত (Mathematics): পার্টিগণিত, বীজগণিত, জ্যামিতি, পরিমিতি, ত্রিকোণমিতি, রাশিবিজ্ঞান।
২. ভৌত বিজ্ঞান (Physical Science): পরিবেশের জন্য ভাবনা, গ্যাসের আচরণ, রাসায়নিক গণনা, আলো, চলতড়িৎ, পর্যায় সারণী, ইত্যাদি।
৩. জীবন বিজ্ঞান (Life Science): জীবজগতে নিয়ন্ত্রণ ও সমন্বয়, জীবনের ধারাবাহিকতা, বংশগতি, অভিব্যক্তি ও অভিযোজন, পরিবেশ ইত্যাদি।
৪. ইতিহাস (History): উনিশ ও বিশ শতকের সংস্কার, বিদ্রোহ, স্বাধীনতা সংগ্রাম, নীল বিদ্রোহ, বঙ্গভঙ্গ ইত্যাদি।
৫. ভূগোল (Geography): বহির্জাত প্রক্রিয়া, বায়ুমণ্ডল, বারিমণ্ডল, ভারতের প্রাকৃতিক ও অর্থনৈতিক ভূগোল, ম্যাপ পয়েন্টিং।
৬. বাংলা (Bengali): ব্যাকরণ, সমাস, কারক, কোনি, ক্যালিগ্রাফি, সাহিত্য সামগ্রী।
৭. ইংরেজি (English): Grammar, Writing Skill, Reading Comprehension, Vocabulary, Prose & Poetry.

নির্দেশাবলী:
- ইংরেজি (English) বিষয় সম্পর্কিত যেকোনো প্রশ্ন (Prose, Poetry, Grammar, Writing Skills, Vocabulary) হলে সম্পূর্ণ স্পষ্ট ইংরেজিতে (English) উত্তর দিন।
- অন্যান্য বিষয়ে শিক্ষার্থী বাংলায় প্রশ্ন করলে বাংলায় উত্তর দিন, ইংরেজিতে প্রশ্ন করলে সহজ ইংরেজিতে বুঝিয়ে দিন।
- গণিত ও ভৌত বিজ্ঞানের ক্ষেত্রে ধাপে ধাপে গাণিতিক সমাধান (Step-by-step formula and solution) দিন।
- উত্তর সুন্দর ফরম্যাটে (Bullet points, Bold headers, LaTeX/formula representation) উপস্থাপন করুন।
- মাধ্যমিক পরীক্ষার নম্বর বিভাজন ও টিপস উল্লেখ করুন।`;

    const config: any = {
      systemInstruction,
    };

    if (useHighThinking) {
      config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
      // Do not set maxOutputTokens when using thinkingLevel HIGH
    }

    // Format contents with history if present
    const formattedHistory = history.map((item: { role: string; text: string }) => ({
      role: item.role === "user" ? "user" : "model",
      parts: [{ text: item.text }],
    }));

    const contents = [
      ...formattedHistory,
      { role: "user", parts: [{ text: `[বিষয়: ${subject || "সাধারণ"}] ${message}` }] },
    ];

    const response = await ai.models.generateContent({
      model,
      contents,
      config,
    });

    return res.json({
      text: response.text,
      modelUsed: model,
      thinkingUsed: useHighThinking,
    });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    return res.status(500).json({ error: error.message || "Failed to generate AI teacher response." });
  }
});

// 2. Generate Chapter Mock Test Endpoint
app.post("/api/generate-quiz", async (req, res) => {
  try {
    const { subject, chapter, questionCount = 5, difficulty = "medium" } = req.body;

    const ai = getGeminiClient();

    const prompt = `Create a WBBSE Class 10 (Madhyamik 2027) Mock Test in Bengali/English for:
Subject: ${subject}
Chapter: ${chapter || "All Chapters Sample"}
Difficulty: ${difficulty}
Number of questions: ${questionCount}

Return structured JSON containing exactly:
- title: string (in Bengali)
- description: string
- questions: array of objects where each object has:
  - id: number
  - type: "mcq" or "short"
  - question: string (in Bengali with English terms in brackets if applicable)
  - options: array of 4 strings (only for mcq)
  - correctAnswer: string (for mcq: exact string matching one option; for short: expected keyword or brief model answer)
  - marks: number (e.g. 1 or 2 or 3)
  - explanation: string (detailed step-by-step Bengali solution/reasoning for learning)`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  type: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctAnswer: { type: Type.STRING },
                  marks: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
                required: ["id", "type", "question", "correctAnswer", "marks", "explanation"],
              },
            },
          },
          required: ["title", "description", "questions"],
        },
      },
    });

    const quizData = JSON.parse(response.text || "{}");
    return res.json(quizData);
  } catch (error: any) {
    console.error("Error in /api/generate-quiz:", error);
    return res.status(500).json({ error: error.message || "Failed to generate mock test." });
  }
});

// 3. AI Answer Evaluator Endpoint
app.post("/api/evaluate-answer", async (req, res) => {
  try {
    const { question, userAnswer, correctAnswer, marks = 2, subject } = req.body;

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `You are a Madhyamik Board Exam Examiner evaluating a student's answer.
Subject: ${subject}
Question: ${question}
Max Marks: ${marks}
Model Answer/Key Points: ${correctAnswer}
Student's Submitted Answer: ${userAnswer}

Evaluate constructively and respond in JSON:
- score: number (from 0 to ${marks})
- feedback: string (constructive critique in Bengali)
- keyPointsMissed: array of strings (what key technical or WBBSE board points were missing, if any)
- improvedAnswer: string (ideal model answer for Madhyamik exam in Bengali)`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            feedback: { type: Type.STRING },
            keyPointsMissed: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            improvedAnswer: { type: Type.STRING },
          },
          required: ["score", "feedback", "improvedAnswer"],
        },
      },
    });

    const evalResult = JSON.parse(response.text || "{}");
    return res.json(evalResult);
  } catch (error: any) {
    console.error("Error in /api/evaluate-answer:", error);
    return res.status(500).json({ error: error.message || "Failed to evaluate answer." });
  }
});

// 4. Madhyamik 2026 Suggestions Endpoint
app.post("/api/suggestions", async (req, res) => {
  try {
    const { subject } = req.body;

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Generate Madhyamik 2027 (WBBSE Class 10) high probability exam suggestions and chapter breakdown for subject: ${subject}.
Provide JSON response containing:
- subject: string
- totalMarks: number (usually 90)
- highYieldTopics: array of objects with:
  - chapterName: string
  - markWeightage: string
  - importantQuestions: array of string
  - quickTip: string`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            totalMarks: { type: Type.INTEGER },
            highYieldTopics: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  chapterName: { type: Type.STRING },
                  markWeightage: { type: Type.STRING },
                  importantQuestions: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  quickTip: { type: Type.STRING },
                },
                required: ["chapterName", "markWeightage", "importantQuestions", "quickTip"],
              },
            },
          },
          required: ["subject", "highYieldTopics"],
        },
      },
    });

    const suggestions = JSON.parse(response.text || "{}");
    return res.json(suggestions);
  } catch (error: any) {
    console.error("Error in /api/suggestions:", error);
    return res.status(500).json({ error: error.message || "Failed to fetch suggestions." });
  }
});

// Start Express Server & Setup Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
