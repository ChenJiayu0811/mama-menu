"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Star } from "lucide-react";

interface EatingLog {
  id: string;
  date: string;
  mealType: string;
  notes: string | null;
  dishes: { dishId: string; dishName: string; rating: number | null }[];
}

const mealTypeConfig: Record<string, { label: string; color: string }> = {
  BREAKFAST: { label: "早餐", color: "bg-amber-100 text-amber-600" },
  LUNCH: { label: "午餐", color: "bg-orange-100 text-orange-600" },
  DINNER: { label: "晚餐", color: "bg-purple-100 text-purple-600" },
  SUPPER: { label: "夜宵", color: "bg-blue-100 text-blue-600" },
};

const mealTypeOrder = ["BREAKFAST", "LUNCH", "DINNER", "SUPPER"];

export default function LogPage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [logs, setLogs] = useState<EatingLog[]>([]);

  useEffect(() => {
    fetch(`/api/logs?year=${year}&month=${month}`)
      .then((r) => r.json())
      .then(setLogs);
  }, [year, month]);

  const groupedByDay = logs.reduce((acc, log) => {
    const day = log.date.slice(0, 10);
    if (!acc.has(day)) acc.set(day, []);
    acc.get(day)!.push(log);
    return acc;
  }, new Map<string, EatingLog[]>());

  const sortedDays = Array.from(groupedByDay.entries()).sort(
    (a, b) => b[0].localeCompare(a[0])
  );

  const prevMonth = () => {
    if (month === 1) { setYear(year - 1); setMonth(12); }
    else setMonth(month - 1);
  };
  const nextMonth = () => {
    if (month === 12) { setYear(year + 1); setMonth(1); }
    else setMonth(month + 1);
  };

  return (
    <div className="px-4 pt-4 pb-24 max-w-lg mx-auto">
      {/* 头部 */}
      <div className="flex items-center gap-3 mb-4">
        <Link href="/" className="w-9 h-9 rounded-xl bg-white border border-[var(--neutral-200)] flex items-center justify-center text-[var(--neutral-500)] active:scale-95 transition-transform">
          <ArrowLeft size={18} />
        </Link>
        <h1 className="text-lg font-bold text-[var(--neutral-900)]">饮食记录</h1>
      </div>

      {/* 月份选择器 */}
      <div className="card flex items-center justify-between px-4 py-3 mb-4">
        <button onClick={prevMonth} className="w-8 h-8 rounded-lg bg-[var(--neutral-100)] flex items-center justify-center text-[var(--neutral-500)] active:scale-95">
          <ChevronLeft size={16} />
        </button>
        <span className="font-bold text-sm text-[var(--neutral-800)]">{year}年{month}月</span>
        <button onClick={nextMonth} className="w-8 h-8 rounded-lg bg-[var(--neutral-100)] flex items-center justify-center text-[var(--neutral-500)] active:scale-95">
          <ChevronRight size={16} />
        </button>
      </div>

      {/* 记录列表 */}
      {sortedDays.length > 0 ? (
        <div className="space-y-4">
          {sortedDays.map(([day, dayLogs]) => (
            <div key={day}>
              <p className="text-xs font-semibold text-[var(--neutral-400)] mb-2">
                {day.replace(/-/g, "/")} <span className="text-[10px]">({getWeekDay(day)})</span>
              </p>
              {mealTypeOrder.filter(mt => dayLogs.some(l => l.mealType === mt)).map(mt => {
                const log = dayLogs.find(l => l.mealType === mt)!;
                const config = mealTypeConfig[mt] || { label: mt, color: "bg-gray-100 text-gray-600" };
                return (
                  <div key={log.id} className="card p-4 mb-2">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`tag ${config.color}`}>{config.label}</span>
                    </div>
                    <div className="space-y-1.5">
                      {log.dishes.map((d) => (
                        <div key={d.dishId} className="flex items-center justify-between">
                          <Link href={`/dishes/${d.dishId}`} className="text-sm font-medium text-[var(--neutral-700)] hover:text-[var(--brand-500)]">
                            {d.dishName}
                          </Link>
                          {d.rating != null && (
                            <div className="flex items-center gap-0.5">
                              {Array.from({length: 5}, (_, i) => {
                                const star = i + 1;
                                return <Star key={star} size={10} className={star <= d.rating! ? "text-amber-400 fill-amber-400" : "text-[var(--neutral-200)]"} />;
                              })}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    {log.notes && (
                      <p className="text-xs text-[var(--neutral-400)] mt-2 italic">{log.notes}</p>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-[var(--neutral-100)] flex items-center justify-center text-3xl mx-auto mb-4">📝</div>
          <p className="text-sm font-medium text-[var(--neutral-600)]">这个月还没有饮食记录</p>
          <p className="text-xs text-[var(--neutral-400)] mt-1">从首页开始记录每一餐吧</p>
        </div>
      )}
    </div>
  );
}

function getWeekDay(dateStr: string) {
  const days = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  return days[new Date(dateStr).getDay()];
}
