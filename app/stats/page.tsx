import Link from "next/link";
import { totalCount, vegCount, spicyCount, getCategoryCounts } from "@/lib/data";
import { ArrowLeft, TrendingUp } from "lucide-react";

const catLabels: Record<string, string> = {
  COLD_DISH: "凉菜", STIR_FRY: "炒菜", STEW: "炖菜",
  SOUP: "汤", STAPLE: "主食", SNACK: "小吃",
};

export default function StatsPage() {
  const categories = getCategoryCounts();

  return (
    <div className="page">
      <header className="mb-5 flex items-center gap-3">
        <Link href="/" className="icon-button tap"><ArrowLeft size={18} /></Link>
        <div>
          <p className="eyebrow">STATISTICS</p>
          <h1 className="text-xl font-black">统计分析</h1>
        </div>
      </header>

      <div className="mb-5 grid grid-cols-3 gap-3">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--brand-500)]">{totalCount}</p>
          <p className="mt-1 text-xs font-medium text-[var(--neutral-400)]">菜品总数</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-green-500">{vegCount}</p>
          <p className="mt-1 text-xs font-medium text-[var(--neutral-400)]">素菜</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-red-400">{spicyCount}</p>
          <p className="mt-1 text-xs font-medium text-[var(--neutral-400)]">辣菜</p>
        </div>
      </div>

      {categories.length > 0 && (
        <section className="card p-5 mb-4">
          <h2 className="mb-4 text-sm font-black">📊 分类分布</h2>
          <div className="space-y-3">
            {categories.map(({ category, count }) => {
              const pct = (count / totalCount) * 100;
              return (
                <div key={category}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--neutral-600)]">{catLabels[category] || category}</span>
                    <span className="text-xs text-[var(--neutral-400)]">{count} 道</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--neutral-100)]">
                    <div className="h-full rounded-full bg-gradient-to-r from-[var(--brand-400)] to-[var(--brand-500)]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <Link href="/log" className="btn btn-outline w-full">
        <TrendingUp size={16} /> 查看详细记录
      </Link>
    </div>
  );
}
