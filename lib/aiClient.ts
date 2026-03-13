import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

export async function explainTopic(topic: string): Promise<string> {
  const prompt = `You are a friendly and knowledgeable teacher helping students understand complex topics easily.

Explain the topic "${topic}" in simple, clear terms suitable for a student.

Very important: your answer MUST be clearly pointwise and numbered, NOT a single long paragraph.

Structure your explanation EXACTLY like this:
1. Simple definition in one or two short sentences.
2. Why this topic is important (2–3 short bullet-style points written as numbered lines).
3. How it works / key ideas (3–5 numbered points that break the concept into steps or sub-parts).
4. One real-world example (1–3 sentences).
5. A short tip on how a student should remember or study this topic (1–2 sentences).

Rules:
- Keep the total explanation under 350 words.
- Use very clear, student-friendly language and short sentences.
- Always use normal text, not markdown headings. Use the plain numbered format "1., 2., 3." etc.`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 800,
  });

  return completion.choices[0]?.message?.content ?? "";
}
