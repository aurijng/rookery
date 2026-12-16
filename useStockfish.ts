"use client";
import { useEffect, useRef, useCallback } from "react";
import type { Bot } from "./bots";
export function useStockfish() {
  const worker = useRef<Worker | null>(null);
  useEffect(() => {
    const w = new Worker("/stockfish/stockfish-nnue-16-single.js");
    w.postMessage("uci"); w.postMessage("isready");
    worker.current = w;
    return () => w.terminate();
  }, []);
  return useCallback((fen: string, bot: Bot) => new Promise<string>((resolve) => {
    const w = worker.current; if (!w) return resolve("");
    const onMsg = (e: MessageEvent) => {
      const m = String(e.data);
      if (m.startsWith("bestmove")) { w.removeEventListener("message", onMsg); resolve(m.split(" ")[1]); }
    };
    w.addEventListener("message", onMsg);
    w.postMessage(`setoption name Skill Level value ${bot.skill}`);
    w.postMessage(`position fen ${fen}`);
    w.postMessage(`go depth ${bot.depth} movetime ${bot.ms}`);
  }), []);
}
