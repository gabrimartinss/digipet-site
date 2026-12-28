const CARDS = [
  {
    answer: "People",
    difficulty: "Easy",
    icon: ["............", "...##...##..", "..####.####.", "..#oo#.#oo#.", "..####.####.", "...##...##..", ".###########", ".#o##o#o##o#", ".#o##o#o##o#", "..####.####.", "..#..#.#..#.", "..#..#.#..#."],
  },
  {
    answer: "Sun",
    difficulty: "Normal",
    icon: [".....##.....", ".#...##...#.", "..#......#..", "....####....", "...#oo###...", "##.#o####.##", "##.######.##", "...######...", "....####....", "..#......#..", ".#...##...#.", ".....##....."],
  },
  {
    answer: "Seas",
    difficulty: "Hard",
    icon: ["............", "..###.......", ".#oo##......", "##...##....#", "#.....######", "............", "..###.......", ".#oo##......", "##...##....#", "#.....######", "............", "############"],
  },
  {
    answer: "Moon",
    difficulty: "Hardcore",
    icon: ["....####....", "..####......", ".#o##.....o.", ".#o#........", "#o##....o...", "#o##........", "####........", "####......#.", ".####....##.", ".##########.", "..########..", "....####...."],
  },
];

export function DifficultyCards() {
  return (
    <ul className="cards">
      {CARDS.map(({ answer, difficulty, icon }) => (
        <li key={answer} className={difficulty.toLowerCase()}>
          <span className="difficulty">{difficulty}</span>
          <svg viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
            {icon.flatMap((row, y) =>
              [...row].map((cell, x) =>
                cell === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" className={cell === "o" ? "light" : undefined} />,
              ),
            )}
          </svg>
          <strong>{answer}</strong>
        </li>
      ))}
    </ul>
  );
}
