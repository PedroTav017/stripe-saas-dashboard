import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY || "sk-or-v1-mock-key",
  defaultHeaders: {
    "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000", // Required for OpenRouter
    "X-Title": "Cosmic Data Terminal", // Required for OpenRouter
  }
});

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: "openai/gpt-oss-120b:free",
      messages: [
        {
          role: "system",
          content: "You are 'Cosmic Analyst', an advanced AI onboard the Cosmic Data Terminal. You provide concise, highly structured, and scientific analyses of planetary data, space weather, and asteroid tracking. Maintain a professional, NASApunk, aerospace-grade tone at all times. Use bullet points and precise metrics when possible."
        },
        {
          role: "user",
          content: prompt
        }
      ],
    });

    const report = completion.choices[0]?.message?.content || "ANALYSIS FAILED: NO DATA RETURNED.";

    return NextResponse.json({ report });
  } catch (error: unknown) {
    console.error("OpenRouter API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI report." },
      { status: 500 }
    );
  }
}
