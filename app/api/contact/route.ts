import { NextResponse } from "next/server";

type Interest = "consulting" | "speaking" | "partnership";

interface ContactPayload {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  interest?: Interest;
  message?: string;
}

const allowedInterests: Interest[] = ["consulting", "speaking", "partnership"];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body?.name?.toString().trim();
    const email = body?.email?.toString().trim();
    const message = body?.message?.toString().trim();
    const company = body?.company?.toString().trim() ?? "";
    const phone = body?.phone?.toString().trim() ?? "";
    const interest = allowedInterests.includes(body?.interest as Interest)
      ? (body?.interest as Interest)
      : "consulting";

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    console.log("[contact]", {
      name,
      email,
      company,
      phone,
      interest,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { message: "Thanks for reaching out. I'll reply within two business days." },
      { status: 200 },
    );
  } catch (error) {
    console.error("[contact:error]", error);
    return NextResponse.json(
      { message: "Unable to send your message right now." },
      { status: 500 },
    );
  }
}
