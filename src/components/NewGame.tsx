import { useState } from "react";
import { RELEASE } from "../content";
import { PixelIcon, Window } from "./ui";

const CHOICES = [
  { answer: "People", icon: "people", difficulty: "Easy", reply: "A gentle start. Good for getting to know the island." },
  { answer: "Sun", icon: "sun", difficulty: "Normal", reply: "The classic adventure, just as it was meant to be." },
  { answer: "Seas", icon: "waves", difficulty: "Hard", reply: "Rough waters ahead. Train before you wander off." },
  { answer: "Moon", icon: "moon", difficulty: "Hardcore", reply: "Brave. Your partner will need you from the first fight." },
] as const;

export function NewGame() {
  const [picked, setPicked] = useState<number | null>(null);
  const choice = picked === null ? null : CHOICES[picked];

  return (
    <Window id="new-game" title="New game" className="new-game">
      <p className="kicker">A new adventure begins</p>
      <h3>Which of these catches your eye the most?</h3>
      <ul className="choices">
        {CHOICES.map(({ answer, icon, difficulty }, i) => (
          <li key={answer} className={difficulty.toLowerCase()}>
            <span>{difficulty}</span>
            <button type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
              <PixelIcon name={icon} scale={6} />
              {answer}
            </button>
          </li>
        ))}
      </ul>
      <div className="reply" aria-live="polite">
        {choice ? (
          <>
            <p>
              <b>{choice.answer}, {choice.difficulty}.</b> {choice.reply} Your answer also decides your first Digimon, but the
              game keeps that a surprise.
            </p>
            <a className="btn" href={RELEASE.url}>Meet your partner</a>
          </>
        ) : (
          <p>This is the first thing the game asks you. Click one.</p>
        )}
      </div>
    </Window>
  );
}
