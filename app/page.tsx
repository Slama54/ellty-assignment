"use client";
import React, { useState } from "react";
import CheckMark from "./components/CheckMark";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const pages = ["Page 1", "Page 2", "Page 3", "Page 4"];
  const [selectedPages, setSelectedPages] = useState<Record<number, boolean>>(
    pages.reduce((acc, _, id) => ({ ...acc, [id]: false }), {})
  );

  const togglePage = (id: number) => {
    setSelectedPages(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllPages = () => {
    const allSelected = Object.values(selectedPages).every(Boolean);
    setSelectedPages(
      Object.fromEntries(pages.map((_, id) => [id, !allSelected]))
    );
  };

  const isAllChecked = Object.values(selectedPages).every(Boolean);

  const handleDone = () => {
    const selected = pages.filter((_, id) => selectedPages[id]);
    if (selected.length === 0) {
      toast.error("No page selected!");
    } else {
      toast.success(`Selected pages: ${selected.join(", ")}`);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Toaster position="top-right" /> 
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        {/* All pages header */}
        <div
          onClick={toggleAllPages}
          className="flex justify-between items-center mb-6 pb-6 border-b border-gray-200 cursor-pointer hover:bg-gray-50 px-2 py-2 rounded-lg transition-colors"
        >
          <h2 className="text-lg text-gray-700 font-light">All pages</h2>
          <div
            className={`w-6 h-6 border-2 rounded flex items-center justify-center transition-all ${
              isAllChecked
                ? "border-blue-500 bg-blue-500"
                : "border-gray-300 hover:border-gray-400 hover:bg-gray-100"
            }`}
          >
            {isAllChecked && <CheckMark />}
          </div>
        </div>

        {/* Pages list */}
        <div className="space-y-0 mb-8">
          {pages.map((page, id) => (
            <div
              key={id}
              onClick={() => togglePage(id)}
              className="flex justify-between items-center px-2 py-4 cursor-pointer hover:bg-gray-50 rounded-lg transition-colors"
            >
              <span className="text-base text-gray-700 font-light">{page}</span>
              <div
                className={`w-6 h-6 border-2 rounded flex items-center justify-center transition-all ${
                  selectedPages[id]
                    ? "border-blue-500 bg-blue-500"
                    : "border-gray-300 hover:border-gray-400 hover:bg-gray-100"
                }`}
              >
                {selectedPages[id] && <CheckMark />}
              </div>
            </div>
          ))}
        </div>

        <div className="border-b border-gray-200 mb-6"></div>

        <button
          type="button"
          onClick={handleDone}
          className="w-full bg-yellow-400 hover:bg-yellow-500 transition-colors text-gray-900 font-medium py-3 rounded-lg"
        >
          Done
        </button>
      </div>
    </div>
  );
}
