"use client";

import { useMemo, useState } from "react";
import { Chip } from "@/components/crest";

export type QuizItem = {
  id: number;
  category: string;
  difficulty: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export function Quiz({ items }: { items: QuizItem[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [started, setStarted] = useState(true);

  const score = useMemo(() => items.reduce((a, q) => a + (picked[q.id] === q.answer ? 1 : 0), 0), [items, picked]);
  const done = Object.keys(picked).length;
  const verdict =
    score >= items.length * 0.8
      ? "Niveau maillot jaune. Vous connaissez le peloton 2027 par cœur."
      : score >= items.length * 0.5
        ? "Très bon niveau : il manque un ou deux transferts à mémoriser."
        : "Bonne base — les fiches équipes et les cols mythiques vous aideront à compléter.";

  if (!started) return null;

  return (
    <div className="space-y-6">
      <div className="card sticky top-[70px] z-30 flex flex-wrap items-center gap-4 p-4 sm:p-5">
        <div className="min-w-[160px] flex-1">
          <p className="kicker mb-1.5">Quiz 2026 / 2027</p>
          <div className="flex items-center gap-3">
            <span className="font-display tnum text-[26px] text-or-2">
              {score}
              <span className="text-[16px] text-ivoire/45">/{items.length}</span>
            </span>
            <div className="meter flex-1">
              <span style={{ width: `${Math.round((done / items.length) * 100)}%` }} />
            </div>
          </div>
        </div>
        <Chip tone="or">{done} répondu(s)</Chip>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setPicked({});
            setStarted(true);
          }}
        >
          Recommencer
        </button>
      </div>

      {done === items.length ? (
        <div className="card border-or/45 bg-or/[0.07] p-6">
          <p className="kicker mb-1.5">Verdict</p>
          <p className="font-display text-[22px] text-or-2">
            {score} / {items.length} bonnes réponses
          </p>
          <p className="mt-2 text-[13px] text-ivoire/75">{verdict}</p>
        </div>
      ) : null}

      <div className="space-y-4">
        {items.map((q, i) => {
          const mine = picked[q.id];
          const answered = mine !== undefined;
          return (
            <div key={q.id} className="card p-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="font-display tnum text-[13px] text-or/70">{String(i + 1).padStart(2, "0")}</span>
                <Chip tone="neutre">{q.category}</Chip>
                <Chip tone={q.difficulty === "Expert" ? "rouge" : q.difficulty === "Moyen" ? "or" : "vert"}>{q.difficulty}</Chip>
              </div>
              <p className="text-[15.5px] font-semibold leading-snug text-ivoire">{q.question}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {q.options.map((o, idx) => {
                  const isRight = idx === q.answer;
                  const isMine = mine === idx;
                  const cls = !answered
                    ? "border-white/12 bg-white/[0.03] hover:border-or/45 hover:bg-or/[0.06]"
                    : isRight
                      ? "border-vert/60 bg-vert/12 text-[#c9f4d8]"
                      : isMine
                        ? "border-rouge/60 bg-rouge/12 text-[#ffd2d6]"
                        : "border-white/8 bg-white/[0.02] text-ivoire/45";
                  return (
                    <button
                      key={o}
                      type="button"
                      disabled={answered}
                      onClick={() => setPicked((p) => ({ ...p, [q.id]: idx }))}
                      className={`rounded-xl border px-4 py-2.5 text-left text-[13px] font-medium transition ${cls}`}
                    >
                      <span className="mr-2 text-or/70">{String.fromCharCode(65 + idx)}.</span>
                      {o}
                      {answered && isRight ? <span className="float-right">✓</span> : null}
                      {answered && isMine && !isRight ? <span className="float-right">✕</span> : null}
                    </button>
                  );
                })}
              </div>
              {answered ? <p className="mt-3 border-t hair pt-3 text-[12.5px] leading-relaxed text-ivoire/65">{q.explanation}</p> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
