import { useState } from "react";
import sheet from "../assets/digimon-icons.png";
import digimon from "../data/digimon.json";
import { Bar, Window } from "./ui";

type Digimon = (typeof digimon)[number];

const LEVELS = [
  { stage: "FRESH", label: "Fresh", life: "5 minutes" },
  { stage: "IN_TRAINING", label: "In-Training", life: "10 hours" },
  { stage: "ROOKIE", label: "Rookie", life: "2 days" },
  { stage: "CHAMPION", label: "Champion", life: "2 days 12 hours" },
  { stage: "ULTIMATE", label: "Ultimate", life: "1 day 10 hours" },
];

const STATS = [
  { label: "HP", max: 9999, color: "#5fdc6e" },
  { label: "MP", max: 9999, color: "#5f9dff" },
  { label: "ATK", max: 999, color: "#f0645a" },
  { label: "DEF", max: 999, color: "#ffb347" },
  { label: "SPD", max: 999, color: "#58e0d8" },
  { label: "BRN", max: 999, color: "#c678f0" },
];

const COLUMNS = 9;
const byCode = new Map(digimon.map((item, index) => [item.code, { ...item, index }]));

function DotArt({ code, scale }: { code: string; scale: number }) {
  const index = byCode.get(code)!.index;
  const size = 16 * scale;
  return (
    <span
      className="dot-art"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${sheet})`,
        backgroundSize: `${COLUMNS * size}px auto`,
        backgroundPosition: `${-(index % COLUMNS) * size}px ${-Math.floor(index / COLUMNS) * size}px`,
      }}
    />
  );
}

function Relatives({ title, items, empty, onPick }: { title: string; items: Digimon[]; empty: string; onPick: (code: string) => void }) {
  return (
    <div className="relatives">
      <h4>{title}</h4>
      {items.length === 0 ? (
        <p>{empty}</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.code}>
              <button type="button" className={`relative level-${item.stage}`} onClick={() => onPick(item.code)}>
                <DotArt code={item.code} scale={2} />
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function DigimonChart() {
  const [code, setCode] = useState("AGUM");
  const current = byCode.get(code)!;
  const level = LEVELS.find((item) => item.stage === current.stage)!;
  const from = digimon.filter((item) => item.evolves.includes(code));
  const into = current.evolves.map((target) => byCode.get(target)!);

  return (
    <Window id="chart" title="Digimon Chart" note="63 Digimon">
      <p className="lead">
        Raise its stats and your Digimon digivolves on its own. How it turns out depends on how you train, feed and fight
        with it. Follow the lines here and plan your partner.
      </p>
      <div className="chart-layout">
        <div>
          {LEVELS.map(({ stage, label }) => (
            <div className="chart-row" key={stage}>
              <h3 className={`level-${stage}`}>{label}</h3>
              <ul>
                {digimon
                  .filter((item) => item.stage === stage)
                  .map((item) => (
                    <li key={item.code}>
                      <button
                        type="button"
                        className={`cell level-${stage}`}
                        title={item.name}
                        aria-label={item.name}
                        aria-pressed={item.code === code}
                        onClick={() => setCode(item.code)}
                      >
                        <DotArt code={item.code} scale={2} />
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="data chart-data">
          <span className="data-tag">Digimon data</span>
          <h3 className="data-head">{current.name}</h3>
          <div className="data-body">
            <div className="chart-id">
              <span className="plate">
                <DotArt code={code} scale={5} />
              </span>
              <dl>
                <dt>Level</dt>
                <dd>{level.label}</dd>
                <dt>Life span</dt>
                <dd>{level.life}</dd>
                {current.weight > 0 && (
                  <>
                    <dt>Weight</dt>
                    <dd>{current.weight}</dd>
                  </>
                )}
              </dl>
            </div>
            <ul className="stat-list">
              {STATS.map(({ label, max, color }, i) => (
                <li key={label}>
                  <span>{label}</span>
                  <Bar value={current.stats[i]} max={max} color={color} />
                  <b>{current.stats[i]}</b>
                </li>
              ))}
            </ul>
            <Relatives
              title="Evolves from"
              items={from}
              empty={current.stage === "FRESH" ? "Hatches from an egg" : "A secret. Find out in the game"}
              onPick={setCode}
            />
            <Relatives title="Evolves into" items={into} empty="Final form" onPick={setCode} />
          </div>
        </div>
      </div>
      <p className="hint">Click a Digimon to see who it evolves from and into.</p>
    </Window>
  );
}
