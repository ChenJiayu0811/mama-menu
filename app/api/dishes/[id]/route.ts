import { NextRequest } from "next/server";
import { getDishById } from "@/lib/data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const dish = getDishById(id);
  if (!dish) return Response.json({ error: "未找到" }, { status: 404 });
  return Response.json(dish);
}
