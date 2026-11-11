import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect GET /api/contact while allowing public POST contact submissions
  if (pathname === "/api/contact" && request.method === "GET") {
    const authenticated = await isAdminAuthenticated(request);
    if (!authenticated) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }
    return NextResponse.next();
  }

  // Protect /dashboard routes except /dashboard/login
  if (
    pathname.startsWith("/dashboard") &&
    pathname !== "/dashboard/login"
  ) {
    const authenticated = await isAdminAuthenticated(request);
    if (!authenticated) {
      return NextResponse.redirect(
        new URL("/dashboard/login", request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/contact"],
};
