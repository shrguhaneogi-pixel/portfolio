"use client";

import { useEffect, useRef, useState } from "react";

const files = [
  { name: "receipt.pdf", folder: "Finance" },
  { name: "frame.png", folder: "Images" },
];
type Stage = "intake" | "review" | "receipt";

export function FileReviewStudy() {
  const [stage, setStage] = useState<Stage>("intake");
  const [approved, setApproved] = useState([true, true]);
  const [occupied, setOccupied] = useState(false);
  const title = useRef<HTMLParagraphElement>(null);
  const pendingFocus = useRef(false);
  useEffect(() => {
    if (pendingFocus.current) title.current?.focus();
    pendingFocus.current = false;
  }, [stage]);
  function advance(next: Stage) {
    pendingFocus.current = true;
    setStage(next);
  }
  function reset() {
    advance("intake");
    setApproved([true, true]);
    setOccupied(false);
  }
  function outcome(index: number) {
    if (!approved[index]) return "Withheld";
    if (index === 0 && occupied) return "Skipped · name occupied";
    return "Filed in " + files[index]!.folder;
  }
  return (
    <section className="interactive-exhibit review-exhibit" aria-labelledby="review-title">
      <div className="exhibit-demo-copy">
        <p className="meta">Portfolio simulation · synthetic files</p>
        <h2 id="review-title">At the approval gate</h2>
        <p>Try two fixed proposals. Review each destination, then test what happens if a name becomes occupied. All moves happen on this page.</p>
      </div>
      <div className="review-desk" data-stage={stage}>
        <p ref={title} tabIndex={-1} className="review-ledger-title">{stage === "intake" ? "Intake" : stage === "review" ? "Review proposals" : "Move receipt"}</p>
        <svg className="routing-bed" viewBox="0 0 420 103" aria-hidden="true">
          {[54, 210, 366].map((x, i) => <g key={x}>
            <text x={x} y="14" textAnchor="middle">{["INTAKE", "REVIEW", "FILED"][i]}</text>
            <path d={`M${x} 21v77`} stroke="#bbb397" strokeDasharray="3 4" />
          </g>)}
          {files.map((file, index) => {
            const y = 42 + index * 34;
            const filed = stage === "receipt" && approved[index] && !(index === 0 && occupied);
            const x = filed ? 366 : stage === "intake" ? 54 : 210;
            return <g key={file.name}>
              <path d={`M16 ${y}H404`} stroke="#8a846a" strokeWidth="1.5" />
              <g className="ledger-slip" style={{ transform: `translate(${x}px, ${y}px)` }}>
                <path d="M-41-10H33l8 8v12h-82z" stroke="#4b4c3a" fill={filed ? "#c7d5a9" : "#f9f0d9"} />
                <text y="3" textAnchor="middle">{file.name}</text>
              </g>
            </g>;
          })}
        </svg>
        {files.map((file, index) => (
          <div className="review-ticket" key={file.name} data-filed={stage === "receipt" && approved[index] && !(index === 0 && occupied)}>
            <span className="file-glyph" aria-hidden="true"><i /><i /><i /></span>
            <div>
              <b>{file.name}</b>
              {stage === "intake" && <span>Awaiting proposal</span>}
              {stage === "review" && <label><input type="checkbox" checked={approved[index]} onChange={event => {
                const checked = event.currentTarget.checked;
                setApproved(previous => previous.map((value, i) => i === index ? checked : value));
              }} />Approve {file.folder} for {file.name}</label>}
              {stage === "receipt" && <span>{outcome(index)}</span>}
            </div>
          </div>
        ))}
        {stage === "review" && <label className="collision-control"><input type="checkbox" checked={occupied}
          onChange={event => setOccupied(event.currentTarget.checked)} />Occupy Finance/receipt.pdf before validation</label>}
        <div className="exhibit-buttons interact-controls">
          {stage === "intake" && <button type="button" data-cursor="play" onClick={() => advance("review")}>Propose destinations</button>}
          {stage === "review" && <button type="button" data-cursor="play" onClick={() => advance("receipt")}>Validate moves</button>}
          {stage !== "intake" && <button type="button" onClick={reset}>Start again</button>}
        </div>
        <p className="sr-only" role="status">{stage === "intake" ? "Two files ready." : stage === "review" ? "Two proposals ready for review." :
          files.map((file, index) => file.name + ". " + outcome(index)).join(". ")}</p>
      </div>
    </section>
  );
}
