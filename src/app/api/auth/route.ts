import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  adminCookieOptions,
  clearFailedLogins,
  createAdminSessionToken,
  isAdminRequest,
  isLoginRateLimited,
  recordFailedLogin,
  verifyAdminCredential,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

const ADMIN_USER = {
  name: "Tazul Shahin",
  email: "tajulshahin96@gmail.com",
  role: "Administrator",
};

/** Session check: lets the admin page restore login state from the cookie. */
export async function GET(req: NextRequest) {
  if (isAdminRequest(req)) {
    return NextResponse.json({
      success: true,
      authenticated: true,
      user: ADMIN_USER,
    });
  }
  return NextResponse.json(
    { success: false, authenticated: false },
    { status: 401 }
  );
}

/** Login: verifies the PIN/password server-side and sets the session cookie. */
export async function POST(req: NextRequest) {
  try {
    if (isLoginRateLimited(req)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many failed attempts. Please try again later.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const candidate = body?.pin ?? body?.password;
    const result = verifyAdminCredential(candidate);

    if (result === "unconfigured") {
      console.error(
        "Admin auth is not configured: ADMIN_PIN and ADMIN_PASSWORD environment variables must be set."
      );
      return NextResponse.json(
        {
          success: false,
          message:
            "Admin authentication is not configured on the server. Set the ADMIN_PIN and ADMIN_PASSWORD environment variables and redeploy.",
        },
        { status: 500 }
      );
    }

    if (!result) {
      recordFailedLogin(req);
      return NextResponse.json(
        { success: false, message: "Invalid credentials." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken();
    if (!token) {
      return NextResponse.json(
        { success: false, message: "Authentication error" },
        { status: 500 }
      );
    }

    clearFailedLogins(req);
    const response = NextResponse.json({
      success: true,
      authenticated: true,
      user: ADMIN_USER,
    });
    response.cookies.set(
      ADMIN_COOKIE_NAME,
      token,
      adminCookieOptions(ADMIN_SESSION_MAX_AGE_SECONDS)
    );
    return response;
  } catch (err) {
    console.error("Auth API error:", err);
    return NextResponse.json(
      { success: false, message: "Authentication error" },
      { status: 500 }
    );
  }
}

/** Logout: clears the session cookie. */
export async function DELETE() {
  const response = NextResponse.json({ success: true, authenticated: false });
  response.cookies.set(ADMIN_COOKIE_NAME, "", adminCookieOptions(0));
  return response;
}
