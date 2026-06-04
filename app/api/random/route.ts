import { NextRequest } from "next/server";
import { getRandomDish } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const dish = getRandomDish({
    excludeSpicy: searchParams.get("excludeSpicy") === "true",
    vegOnly: searchParams.get("vegOnly") === "true",
    maxCookTime: searchParams.get("maxCookTime") ? parseInt(searchParams.get("maxCookTime")!) : null,
  });
  if (!dish) return Response.json({ error: "没有符合条件的菜品" }, { status: 404 });
  return Response.json(dish);
}
