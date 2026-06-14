"use client";

import { useState } from "react";

const DENOMINATIONS = [
  { label: "10,000円", value: 10000 },
  { label: "5,000円", value: 5000 },
  { label: "1,000円", value: 1000 },
  { label: "500円", value: 500 },
  { label: "100円", value: 100 },
  { label: "50円", value: 50 },
  { label: "10円", value: 10 },
  { label: "5円", value: 5 },
  { label: "1円", value: 1 },
];

export default function Home() {
  const [counts, setCounts] = useState<Record<number, string>>(
    Object.fromEntries(DENOMINATIONS.map((d) => [d.value, ""]))
  );

  const handleChange = (value: number, input: string) => {
    if (input === "" || /^\d+$/.test(input)) {
      setCounts((prev) => ({ ...prev, [value]: input }));
    }
  };

  const getCount = (value: number) => parseInt(counts[value] || "0", 10);

  const subtotal = (value: number) => value * getCount(value);

  const total = DENOMINATIONS.reduce((sum, d) => sum + subtotal(d.value), 0);

  const handleReset = () => {
    setCounts(Object.fromEntries(DENOMINATIONS.map((d) => [d.value, ""])));
  };

  const fmt = (n: number) => n.toLocaleString("ja-JP");

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-10 px-4">
      <h1 className="text-2xl font-bold text-purple-700 mb-8">金種計算機</h1>

      <div className="w-full max-w-md bg-purple-50 rounded-2xl shadow-md overflow-hidden">
        {/* ヘッダー行 */}
        <div className="grid grid-cols-3 bg-purple-700 text-white text-sm font-semibold px-4 py-2">
          <span>金種</span>
          <span className="text-center">枚数</span>
          <span className="text-right">小計</span>
        </div>

        {/* 金種行 */}
        {DENOMINATIONS.map((d, i) => (
          <div
            key={d.value}
            className={`grid grid-cols-3 items-center px-4 py-3 ${
              i % 2 === 0 ? "bg-white" : "bg-purple-50"
            }`}
          >
            <span className="text-purple-800 font-medium">{d.label}</span>
            <div className="flex justify-center">
              <input
                type="text"
                inputMode="numeric"
                value={counts[d.value]}
                onChange={(e) => handleChange(d.value, e.target.value)}
                placeholder="0"
                className="w-20 text-center border border-purple-300 rounded-lg py-1 px-2 text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
              />
            </div>
            <span className="text-right text-purple-900 font-mono">
              {fmt(subtotal(d.value))}円
            </span>
          </div>
        ))}

        {/* 合計行 */}
        <div className="grid grid-cols-2 items-center px-4 py-3 bg-purple-500 text-white">
          <span className="font-semibold">枚数合計</span>
          <span className="text-right font-mono font-semibold">
            {fmt(DENOMINATIONS.reduce((sum, d) => sum + getCount(d.value), 0))}枚
          </span>
        </div>
        <div className="grid grid-cols-2 items-center px-4 py-4 bg-purple-700 text-white">
          <span className="font-bold text-lg">金額合計</span>
          <span className="text-right font-bold text-xl font-mono">
            {fmt(total)}円
          </span>
        </div>
      </div>

      {/* リセットボタン */}
      <button
        onClick={handleReset}
        className="mt-6 px-8 py-2 rounded-full border-2 border-purple-600 text-purple-600 font-semibold hover:bg-purple-600 hover:text-white transition-colors"
      >
        リセット
      </button>
    </div>
  );
}
