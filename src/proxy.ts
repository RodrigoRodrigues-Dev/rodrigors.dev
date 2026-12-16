import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { isRequestIndexable, requestOriginHost } from "@/config/env";

const PRIVATE_ROBOTS = "noindex, nofollow, noarchive";

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const host = requestOriginHost(request.headers);

  if (!isRequestIndexable(host, request.nextUrl.pathname)) {
    response.headers.set("X-Robots-Tag", PRIVATE_ROBOTS);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
