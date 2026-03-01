"use client";
import { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    if (value == "AC") {
      setInput(""); setResult("");
      return;
    }
    if (value == "⌫") {
      setInput(input.slice(0, -1));
      return;
    }
    if (value == "=") {
      try {
        let expr = input;
        expr = expr.replace(/sin/g, "Math.sin");
        expr = expr.replace(/°/g, "* (Math.PI/180)");
        const evalResult = eval(expr);
        setResult(evalResult);
      } catch {
        setResult("Error");
      }
      return;
    }
    setInput(input + value);
  };

  return (
    <>
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#c9d6df] to-[#90b4ce] p-4">
        <div className="w-[330px] h-[620px] rounded-[40px] p-6 bg-white/15 backdrop-blur-2xl border border-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex flex-col">

          <div className="flex flex-col justify-center h-[160px] text-right text-white select-none">
            <div className="text-sm tracking-wide text-white/70">
              {input || "0"}
            </div>
            <div className="text-5xl font-semibold -mt-2">
              {result || "0"}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 mt-auto">

            <button onClick={() => handleClick("°")}
              className="h-12 rounded-2xl bg-white/40 backdrop-blur-md text-black text-sm font-medium shadow-inner shadow-white/40 ">
              °
            </button>

            <button onClick={() => handleClick("μ")}
              className="h-12 rounded-2xl bg-white/40 backdrop-blur-md text-black text-sm font-medium shadow-inner shadow-white/40 ">
              μ
            </button>

            <button onClick={() => handleClick("sin(")}
              className="h-12 rounded-2xl bg-white/40 backdrop-blur-md text-black text-sm font-medium shadow-inner shadow-white/40 ">
              sin
            </button>

            <button onClick={() => handleClick("⌫")}
              className="h-12 rounded-2xl bg-[#a4ccef] text-white text-sm font-medium shadow-md ">
              ⌫
            </button>

            <button onClick={() => handleClick("AC")}
              className="h-14 rounded-2xl bg-gray-200 text-black text-lg font-medium shadow-md ">
              AC
            </button>

            <button onClick={() => handleClick("/")}
              className="h-14 rounded-2xl bg-gray-200 text-black text-lg font-medium shadow-md ">
              /
            </button>

            <button onClick={() => handleClick("*")}
              className="h-14 rounded-2xl bg-gray-200 text-black text-lg font-medium shadow-md ">
              *
            </button>

            <button onClick={() => handleClick("-")}
              className="h-14 rounded-2xl bg-[#a4ccef] text-white text-xl font-semibold shadow-lg shadow-blue-900/30 ">
              -
            </button>

            <button onClick={() => handleClick("7")}
              className="h-14 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md ">
              7
            </button>

            <button onClick={() => handleClick("8")}
              className="h-14 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md ">
              8
            </button>

            <button onClick={() => handleClick("9")}
              className="h-14 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md ">
              9
            </button>

            <button onClick={() => handleClick("+")}
              className="h-full row-span-2 rounded-2xl bg-[#a4ccef] text-white text-xl font-semibold shadow-lg shadow-blue-900/30 ">
              +
            </button>

            <button onClick={() => handleClick("4")}
              className="h-14 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md hover:bg-white/60 active:scale-95 ">
              4
            </button>

            <button onClick={() => handleClick("5")}
              className="h-14 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md hover:bg-white/60 active:scale-95 ">
              5
            </button>

            <button onClick={() => handleClick("6")}
              className="h-14 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md hover:bg-white/60 active:scale-95 ">
              6
            </button>

            <button onClick={() => handleClick("1")}
              className="h-14 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md hover:bg-white/60 active:scale-95 ">
              1
            </button>

            <button onClick={() => handleClick("2")}
              className="h-14 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md hover:bg-white/60 active:scale-95 ">
              2
            </button>

            <button onClick={() => handleClick("3")}
              className="h-14 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md hover:bg-white/60 active:scale-95 ">
              3
            </button>

            <button onClick={() => handleClick("0")}
              className="h-14 col-span-2 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md ">
              0
            </button>

            <button onClick={() => handleClick(".")}
              className="h-14 rounded-2xl bg-white/40 backdrop-blur-md text-black text-lg font-medium shadow-md hover:bg-white/60 active:scale-95 ">
              .
            </button>

            <button onClick={() => handleClick("=")}
              className="h-14 rounded-2xl bg-[#a4ccef] text-white text-xl font-semibold shadow-lg shadow-green-900/30 active:scale-95 ">
              =
            </button>

          </div>
        </div>
      </main>

      <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#c9d6df] to-[#90b4ce] p-4">
        <div className="w-[330px] h-[620px] rounded-[40px] p-6 bg-black/20 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex flex-col">
          <div className="flex flex-col justify-center h-[160px] text-right text-white select-none">
            <div className="text-sm tracking-wide text-white/50">
              {input || "0"}
            </div>
            <div className="text-5xl font-semibold -mt-2 text-[#2a91da]">
              {result || "0"}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 mt-auto">
            <button onClick={() => handleClick("°")}
              className="h-12 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-sm font-medium border border-white/10 shadow-inner">
              °
            </button>

            <button onClick={() => handleClick("μ")}
              className="h-12 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-sm font-medium border border-white/10 shadow-inner">
              μ
            </button>

            <button onClick={() => handleClick("sin(")}
              className="h-12 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-sm font-medium border border-white/10 shadow-inner">
              sin
            </button>

            <button onClick={() => handleClick("⌫")}
              className="h-12 rounded-2xl bg-[#005db2] text-[#2a91da] text-sm font-medium">
              ⌫
            </button>

            <button onClick={() => handleClick("AC")}
              className="h-14 rounded-2xl bg-[#334155] text-[#2a91da] text-lg font-medium">
              AC
            </button>

            <button onClick={() => handleClick("/")}
              className="h-14 rounded-2xl bg-[#334155] text-[#2a91da] text-lg font-medium">
              /
            </button>

            <button onClick={() => handleClick("*")}
              className="h-14 rounded-2xl bg-[#334155] text-[#2a91da] text-lg font-medium">
              *
            </button>

            <button onClick={() => handleClick("-")}
              className="h-14 rounded-2xl bg-[#005db2] text-[#2a91da] text-xl font-semibold">
              -
            </button>

            <button onClick={() => handleClick("7")}
              className="h-14 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border border-white/5">
              7
            </button>

            <button onClick={() => handleClick("8")}
              className="h-14 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border border-white/5">
              8
            </button>

            <button onClick={() => handleClick("9")}
              className="h-14 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border border-white/5">
              9
            </button>

            <button onClick={() => handleClick("+")}
              className="h-full row-span-2 rounded-2xl bg-[#005db2] text-[#2a91da] text-xl font-semibold">
              +
            </button>

            <button onClick={() => handleClick("4")}
              className="h-14 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border border-white/5">
              4
            </button>

            <button onClick={() => handleClick("5")}
              className="h-14 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border border-white/5">
              5
            </button>

            <button onClick={() => handleClick("6")}
              className="h-14 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border border-white/5">
              6
            </button>

            <button onClick={() => handleClick("1")}
              className="h-14 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border border-white/5">
              1
            </button>

            <button onClick={() => handleClick("2")}
              className="h-14 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border border-white/5">
              2
            </button>

            <button onClick={() => handleClick("3")}
              className="h-14 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border border-white/5">
              3
            </button>

            <button onClick={() => handleClick("0")}
              className="h-14 col-span-2 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border border-white/5">
              0
            </button>

            <button onClick={() => handleClick(".")}
              className="h-14 rounded-2xl bg-[#333a45] backdrop-blur-md text-[#2a91da] text-lg font-medium border">
              .
            </button>

            <button onClick={() => handleClick("=")}
              className="h-14 rounded-2xl bg-[#005db2] text-[#2a91da] text-xl font-semibold">
              =
            </button>
          </div>
        </div>
      </main>
      
    </>
  );
}