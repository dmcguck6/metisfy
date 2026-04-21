import { NextRequest } from "next/server";
import { search } from "../../lib/search";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const limit = Math.min(parseInt(request.nextUrl.searchParams.get("limit") ?? "5", 10), 200);
  const results = search(q, limit);
  return Response.json(results);
}
