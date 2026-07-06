import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.fullName || !body.email || !body.passportNumber || !body.travelDate) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  // MVP placeholder: no database yet, just returns a reference number.
  // Add a database (e.g. Neon/Supabase Postgres) here before real use,
  // so applications actually persist and can be looked up later.
  const reference = `TR-${new Date().getFullYear()}-${Math.random()
    .toString(36)
    .slice(2, 7)
    .toUpperCase()}`;

  return NextResponse.json({ reference }, { status: 201 });
}
