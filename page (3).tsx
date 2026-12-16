"use client";
import { useMemo, useRef, useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import { BOTS, type Bot } from "@/lib/bots";
import { useStockfish } from "@/lib/useStockfish";

export default function BotGame() {
  const game = useRef(new Chess());
  const [fen, setFen] = useState(game.current.fen());
  const [bot, setBot] = useState<Bot>(BOTS[2]);
  const [thinking, setThinking] = useState(false);
  const ask = useStockfish();
  const g = game.current;
  const status = useMemo(() => {
    if (g.isCheckmate()) return g.turn() === "w" ? "Checkmate. Bot wins." : "Checkmate. You win!";
    if (g.isDraw()) return "Draw.";
    return thinking ? `${bot.name} is thinking…` : g.inCheck() ? "You are in check." : "Your move.";
  }, [fen, thinking, bot]); // eslint-disable-line

  async function botMove() {
    if (g.isGameOver()) return;
    setThinking(true);
    const mv = await ask(g.fen(), bot);
    if (mv) g.move({ from: mv.slice(0, 2), to: mv.slice(2, 4), promotion: mv[4] ?? "q" });
    setFen(g.fen()); setThinking(false);
  }
  function onDrop(from: string, to: string) {
    if (thinking || g.turn() !== "w") return false;
    try { g.move({ from, to, promotion: "q" }); } catch { return false; }
    setFen(g.fen()); botMove(); return true;
  }
  function reset() { g.reset(); setFen(g.fen()); setThinking(false); }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 lg:flex-row">
      <div className="w-full max-w-[560px] flex-1">
        <Chessboard position={fen} onPieceDrop={onDrop} boardOrientation="white"
          customLightSquareStyle={{ backgroundColor: "#E6E9EF" }} customDarkSquareStyle={{ backgroundColor: "#7C8BB5" }} />
      </div>
      <aside className="flex w-full flex-col gap-4 lg:w-64">
        <p role="status" className="font-medium">{status}</p>
        <label className="text-sm">Opponent
          <select className="mt-1 w-full rounded-md border border-line bg-panel p-2" value={bot.id}
            onChange={(e) => { setBot(BOTS.find((b) => b.id === e.target.value)!); reset(); }}>
            {BOTS.map((b) => <option key={b.id} value={b.id}>{b.name} (~{b.elo})</option>)}
          </select>
        </label>
        <button className="btn" onClick={reset}>New game</button>
        <ol className="max-h-64 overflow-auto text-sm text-ink/80">{g.history().map((m, i) => <li key={i}>{m}</li>)}</ol>
      </aside>
    </div>
  );
}
