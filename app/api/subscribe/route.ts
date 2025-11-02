import { NextResponse } from "next/server";

interface SubscribePayload {
  name?: string;
  email?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SubscribePayload;
    const name = body?.name?.toString().trim();
    const email = body?.email?.toString().trim();

    if (!name || !email) {
      return NextResponse.json(
        { message: "Name and email are required." },
        { status: 400 },
      );
    }

    console.log("[subscribe]", { name, email, timestamp: new Date().toISOString() });

    return NextResponse.json({ message: "Subscribed successfully." }, { status: 200 });
  } catch (error) {
    console.error("[subscribe:error]", error);
    return NextResponse.json({ message: "Unable to subscribe right now." }, { status: 500 });
  }
}
