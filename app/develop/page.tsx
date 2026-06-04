"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Send, Lightbulb, RefreshCw } from "lucide-react";

export default function DevelopPage() {
  const [mode, setMode] = useState<"ingredients" | "improve">("ingredients");
  const [input, setInput] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setSuggestion("");

    setTimeout(() => {
      setSuggestion(
        mode === "ingredients"
          ? `根据「${input}」这几样食材，推荐你做一道 **家常小炒** 🍳\n\n**做法：**\n1. 所有食材洗净切好\n2. 热锅凉油，爆香葱姜蒜\n3. 先下不易熟的食材翻炒\n4. 加入调味料，出锅前撒上葱花\n\n简单快手，非常下饭！`
          : `关于「${input}」的改良建议 💡\n\n1. 可以加少量豆瓣酱增加风味层次\n2. 用高汤代替清水，味道更浓郁\n3. 最后撒上蒜苗或香菜提香\n\n试试看，会有不一样的口感！`
      );
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="px-4 pt-4 pb-24 max-w-lg mx-auto">
      {/* 头部 */}
      <div className="flex items-center gap-3 mb-4">
        <Link href="/" className="w-9 h-9 rounded-xl bg-white border border-[var(--neutral-200)] flex items-center justify-center text-[var(--neutral-500)] active:scale-95">
          <ArrowLeft size={18} />
        </Link>
        <h1 className="text-lg font-bold text-[var(--neutral-900)]">新菜开发</h1>
        <span className="tag bg-gradient-to-r from-purple-100 to-pink-100 text-purple-600">
          <Sparkles size={12} /> AI
        </span>
      </div>

      {/* 模式切换 */}
      <div className="card p-1.5 flex mb-4">
        <button
          onClick={() => setMode("ingredients")}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            mode === "ingredients"
              ? "bg-[var(--brand-500)] text-white shadow-sm"
              : "text-[var(--neutral-500)]"
          }`}
        >
          🥬 食材推荐
        </button>
        <button
          onClick={() => setMode("improve")}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            mode === "improve"
              ? "bg-[var(--brand-500)] text-white shadow-sm"
              : "text-[var(--neutral-500)]"
          }`}
        >
          🔧 改良建议
        </button>
      </div>

      {/* 输入区 */}
      <div className="card p-4 mb-4">
        <p className="text-sm font-semibold text-[var(--neutral-700)] mb-3">
          {mode === "ingredients" ? "告诉我你手头有什么食材：" : "输入你想改良的菜名："}
        </p>
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "ingredients" ? "例：鸡蛋、番茄、葱" : "例：宫保鸡丁"}
            className="flex-1 px-4 py-2.5 rounded-xl border border-[var(--neutral-200)] text-sm bg-[var(--neutral-50)] focus:outline-none focus:border-[var(--brand-500)] focus:ring-1 focus:ring-[var(--brand-200)] transition-all"
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !input.trim()}
            className="btn btn-primary px-4 !rounded-xl disabled:opacity-50"
          >
            {loading ? <RefreshCw size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>
      </div>

      {/* AI 建议 */}
      {suggestion && (
        <div className="card overflow-hidden animate-fade-in">
          <div className="bg-gradient-to-r from-[var(--brand-500)] to-[var(--brand-400)] px-5 py-3">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-white" />
              <span className="text-sm font-bold text-white">AI 建议</span>
            </div>
          </div>
          <div className="p-5">
            <p className="text-sm leading-relaxed text-[var(--neutral-700)] whitespace-pre-line">{suggestion}</p>
          </div>
        </div>
      )}

      {/* 空状态 */}
      {!suggestion && !loading && (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center text-3xl mx-auto mb-4">
            <Lightbulb size={32} className="text-purple-500" />
          </div>
          <p className="text-sm font-medium text-[var(--neutral-600)]">
            {mode === "ingredients"
              ? "告诉我你有什么食材，AI 帮你推荐菜谱！"
              : "输入一道现有菜品，获取改良灵感"}
          </p>
          <p className="text-xs text-[var(--neutral-400)] mt-1">（当前为模拟数据，可对接 Claude API）</p>
        </div>
      )}
    </div>
  );
}
