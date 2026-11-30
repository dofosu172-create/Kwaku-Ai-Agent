import { NextResponse } from "next/server";

export function middleware(request) {
  const password = process.env.KWAKU_PASSWORD;

  if (!password) {
    return new NextResponse(
      "Password protection not configured.",
      { status: 503 }
    );
  }

  const expected = "Basic " + btoa(
    "kwaku:" + password
  );

  if (
    request.headers.get("authorization") === expected
  ) {
    return NextResponse.next();
  }

  return new NextResponse("Login required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Kwaku AI"'
    }
  });
}

export const config = {
  matcher: "/:path*"
};
