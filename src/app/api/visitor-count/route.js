import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

const COOKIE_NAME = "layerbites_visitor_id";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function GET() {
  try {
    const cookieStore = await cookies();
    let visitorId = cookieStore.get(COOKIE_NAME)?.value;
    const validCookie = typeof visitorId === "string" && UUID_PATTERN.test(visitorId);

    if (!validCookie) {
      visitorId = randomUUID();
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.rpc(
      "record_layerbites_visit",
      {
        p_visitor_id: visitorId,
      }
    );

    if (error) {
      console.error("Supabase error:", error);

      return NextResponse.json(
        { error: "Supabase visitor update failed" },
        { status: 500 }
      );
    }

    const response = NextResponse.json({
      success: true,
      count: Number(data),
    });

    response.headers.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate"
    );

    // Save cookie for new browsers
    if (!validCookie) {
      response.cookies.set(COOKIE_NAME, visitorId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: COOKIE_MAX_AGE,
      });
    }
    return response;
  } catch (error) {
    console.error("Visitor counter error:", error);
    return NextResponse.json(
      { error: "Visitor counter unavailable" },
      { status: 500 }
    );
  }
}