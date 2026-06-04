import { totalCount } from "@/lib/data";

export async function GET() {
  return Response.json({
    totalDishes: totalCount,
    totalLogs: 0,
    vegRatio: 0,
    topDishes: [],
    forgottenDishes: [],
  });
}
