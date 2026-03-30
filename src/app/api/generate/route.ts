import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
function getClient() { return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" }); }
export async function POST(req: NextRequest) {
  try {
    const { errorType, context, technicalDetails, userRole } = await req.json();
    const prompt = `You are a UX writer specializing in user-friendly error messages. Generate clear, empathetic error messages for the following scenario.

Error Type: ${errorType}
User Context: ${context || "General context"}
Technical Details: ${technicalDetails || "Standard technical error information"}
Target User Role: ${userRole}

Generate the following for each error scenario:
1. **Primary Error Message** - The main user-facing message (clear, not technical, empathetic)
2. **Secondary Explanation** - Why this happened (simplified, no jargon)
3. **Recovery Suggestion** - What the user can do to fix or work around it
4. **Escalation Path** - How to get help if the issue persists
5. **Technical Note** (for developers/admin only if applicable) - The actual error/log reference

Rules:
- Use plain language, never technical jargon for end users
- Be empathetic, not blaming
- Be specific about what went wrong
- Give clear next steps
- Keep messages concise (under 60 words for primary message)`;

    const client = getClient();
    const completion = await client.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 2500 });
    const result = completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result });
  } catch (error: any) { return NextResponse.json({ error: error?.message || "Failed" }, { status: 500 }); }
}
