"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";

interface ShoppingItem {
  id: string;
  name: string;
  amount: string;
  unit: string;
  checked: boolean;
}

export default function ShoppingPage() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/shopping")
      .then((r) => r.json())
      .then((data) => { setItems(data.items || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const toggleItem = (id: string) => {
    setItems((prev) => prev.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const clearChecked = () => {
    setItems((prev) => prev.filter((item) => !item.checked));
  };

  const checkedCount = items.filter((i) => i.checked).length;

  if (loading) {
    return (
      <div className="px-4 pt-4 pb-24 max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <Link href="/" className="w-9 h-9 rounded-xl bg-white border border-[var(--neutral-200)] flex items-center justify-center text-[var(--neutral-500)]">
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-lg font-bold">购物清单</h1>
        </div>
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-[var(--neutral-100)] flex items-center justify-center text-3xl mx-auto mb-4 animate-pulse">🛒</div>
          <p className="text-sm text-[var(--neutral-400)]">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-4 pb-24 max-w-lg mx-auto">
      {/* 头部 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="w-9 h-9 rounded-xl bg-white border border-[var(--neutral-200)] flex items-center justify-center text-[var(--neutral-500)] active:scale-95">
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-lg font-bold text-[var(--neutral-900)]">购物清单</h1>
        </div>
        <div className="flex items-center gap-2">
          {checkedCount > 0 && (
            <span className="text-xs text-[var(--neutral-400)]">{checkedCount}/{items.length} 已购</span>
          )}
          <button
            onClick={clearChecked}
            disabled={checkedCount === 0}
            className="text-xs px-3 py-1.5 rounded-full border border-[var(--neutral-200)] text-[var(--neutral-500)] disabled:opacity-30 active:scale-95"
          >
            <Trash2 size={14} className="inline mr-1" />清理
          </button>
        </div>
      </div>

      {/* 进度条 */}
      {items.length > 0 && (
        <div className="h-1.5 bg-[var(--neutral-100)] rounded-full mb-4 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[var(--brand-500)] to-[var(--brand-400)] rounded-full transition-all duration-500"
            style={{ width: `${(checkedCount / items.length) * 100}%` }}
          />
        </div>
      )}

      {/* 列表 */}
      {items.length > 0 ? (
        <div className="space-y-1.5">
          {items.map((item) => (
            <div
              key={item.id}
              className={`card flex items-center gap-3 px-4 py-3 transition-all ${
                item.checked ? "opacity-50" : ""
              }`}
            >
              <button
                onClick={() => toggleItem(item.id)}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                  item.checked
                    ? "bg-[var(--success)] border-[var(--success)] text-white scale-110"
                    : "border-[var(--neutral-300)]"
                }`}
              >
                {item.checked && "✓"}
              </button>
              <div className="flex-1 min-w-0">
                <span className={`text-sm font-medium text-[var(--neutral-700)] ${item.checked ? "line-through" : ""}`}>
                  {item.name}
                </span>
              </div>
              <span className="text-xs text-[var(--neutral-400)] shrink-0 font-medium">{item.amount}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-[var(--neutral-100)] flex items-center justify-center text-3xl mx-auto mb-4">🛒</div>
          <p className="text-sm font-medium text-[var(--neutral-600)]">暂无购物清单</p>
          <p className="text-xs text-[var(--neutral-400)] mt-1">从菜单生成购物清单吧</p>
        </div>
      )}

      {/* 生成按钮 */}
      <Link
        href="/"
        className="btn btn-primary w-full mt-6 shadow-lg shadow-orange-200"
      >
        <ShoppingCart size={18} /> 从今日菜单生成
      </Link>
    </div>
  );
}
