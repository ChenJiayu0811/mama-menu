import { NextRequest } from "next/server";

// 饮食记录 - 静态版本（Vercel 部署只读）
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const year = searchParams.get("year");
  const month = searchParams.get("month");
  return Response.json([]);
}

export async function POST(request: NextRequest) {
  return Response.json({ id: "demo", date: new Date().toISOString(), mealType: "LUNCH", dishes: [] }, { status: 201 });
}
