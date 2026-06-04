import { NextRequest } from "next/server";
import { getFilteredDishes } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const dishes = getFilteredDishes({
    category: searchParams.get("category") || undefined,
    tag: searchParams.get("tag") || undefined,
    search: searchParams.get("search") || undefined,
  });
  return Response.json(dishes);
}
