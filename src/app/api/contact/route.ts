import { NextResponse } from "next/server";
import {
  CONTACT_API_CODE,
  CONTACT_DELIVERY_NOT_CONFIGURED_RESPONSE,
} from "@atlasfront/core/features/contact/lib/contact-api";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: CONTACT_API_CODE.INVALID_JSON,
        message: "Request body must be valid JSON.",
      },
      { status: 400 },
    );
  }

  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      {
        ok: false,
        code: CONTACT_API_CODE.INVALID_BODY,
        message: "Request body must be a JSON object.",
      },
      { status: 400 },
    );
  }

  const record = body as Record<string, unknown>;
  const name = record.name;
  const email = record.email;
  const message = record.message;

  if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(message)) {
    return NextResponse.json(
      {
        ok: false,
        code: CONTACT_API_CODE.VALIDATION_ERROR,
        message: "Name, email, and message are required.",
      },
      { status: 400 },
    );
  }

  // Stub only: delivery is never configured in AtlasFront main (Outcome 1).
  return NextResponse.json(CONTACT_DELIVERY_NOT_CONFIGURED_RESPONSE, {
    status: 501,
  });
}
