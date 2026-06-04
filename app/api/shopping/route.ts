import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  return Response.json({ id: "demo", name: "购物清单", items: [] });
}

export async function GET() {
  return Response.json({ items: [] });
}
