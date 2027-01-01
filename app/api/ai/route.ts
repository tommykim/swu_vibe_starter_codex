import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error: "API 키가 설정되지 않았습니다",
        message:
          "OPENAI_API_KEY 환경변수를 .env.local 파일에 설정해주세요.",
        code: "MISSING_API_KEY",
      },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { prompt, maxTokens = 1024 } = body;

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        {
          error: "잘못된 요청입니다",
          message: "prompt 필드가 필요합니다.",
          code: "INVALID_REQUEST",
        },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const response = await openai.responses.create({
      model: "gpt-5-codex",
      input: prompt,
      max_output_tokens: maxTokens,
    });

    return NextResponse.json({
      success: true,
      response: response.output_text,
      usage: response.usage
        ? {
            input_tokens: response.usage.input_tokens,
            output_tokens: response.usage.output_tokens,
          }
        : null,
    });
  } catch (error) {
    console.error("OpenAI API 오류:", error);

    if (error instanceof OpenAI.APIError) {
      return NextResponse.json(
        {
          error: "OpenAI API 오류",
          message: error.message,
          code: error.status?.toString() ?? "API_ERROR",
        },
        { status: error.status ?? 500 }
      );
    }

    return NextResponse.json(
      {
        error: "서버 오류가 발생했습니다",
        message: "잠시 후 다시 시도해주세요.",
        code: "INTERNAL_ERROR",
      },
      { status: 500 }
    );
  }
}
