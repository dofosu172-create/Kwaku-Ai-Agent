import OpenAI from "openai";

export async function POST(request) {
  try {
    const { task } = await request.json();

    if (typeof task !== "string" || !task.trim()) {
      return Response.json(
        { error: "Please enter a task." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: "AI engine not configured." },
        { status: 503 }
      );
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions:
        "You are Kwaku, a personal AI assistant. " +
        "Never invent customer information. " +
        "Ask when important details are missing. " +
        "Do not claim to have completed browser tasks. " +
        "Browser control is not connected yet.",
      input: task,
      max_output_tokens: 1500
    });

    return Response.json({
      result: response.output_text
    });

  } catch (error) {
    return Response.json(
      { error: "Unable to complete the task." },
      { status: 500 }
    );
  }
}
