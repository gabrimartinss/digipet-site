import { useEffect, useRef, useState, type PointerEvent } from "react";
import front from "../assets/giromon-front.webp";
import side from "../assets/giromon-side.webp";
import logo from "../assets/logo-agumon.webp";
import { SECTIONS, SUPPORT_URL } from "../content";
import type { Partner } from "./partner";
import { PixelIcon } from "./ui";

const MARGIN = 112;
const SPEED = 46;
const GRAVITY = 2400;

function Walker({ partner }: { partner: Partner }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<"left" | "right" | "front">("front");
  const [fallen, setFallen] = useState(false);
  const body = useRef({ x: 0, y: 0, fall: 0, top: 0, direction: -1, rest: 2.5, held: false, down: 0 });
  const grab = useRef({ x: 0, y: 0, bodyX: 0, moved: false });
  const ouch = useRef(partner.ouch);
  ouch.current = partner.ouch;

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const state = body.current;
    state.x = window.innerWidth * 0.72;
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const seconds = Math.min(0.05, (now - last) / 1000);
      last = now;
      const right = Math.max(MARGIN, window.innerWidth - MARGIN);

      if (state.held) {
        state.fall = 0;
      } else if (state.y > 0) {
        state.fall += GRAVITY * seconds;
        state.y = Math.max(0, state.y - state.fall * seconds);
        if (state.y === 0) {
          state.rest = 1.5;
          if (state.top > window.innerHeight / 2) {
            state.down = 1.8;
            setFallen(true);
            ouch.current();
          }
          state.top = 0;
        }
      } else if (state.down > 0) {
        state.down -= seconds;
        if (state.down <= 0) setFallen(false);
      } else if (state.rest > 0 || still.matches) {
        state.rest -= seconds;
        setPose("front");
        if (state.rest <= 0) state.direction = Math.random() < 0.5 ? -1 : 1;
      } else {
        state.x += state.direction * SPEED * seconds;
        if (state.x <= MARGIN) state.direction = 1;
        if (state.x >= right) state.direction = -1;
        setPose(state.direction < 0 ? "left" : "right");
        if (Math.random() < seconds / 7) state.rest = 2 + Math.random() * 3;
      }

      state.x = Math.min(right, Math.max(MARGIN, state.x));
      if (ref.current) ref.current.style.transform = `translate3d(${state.x}px, ${-state.y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const pick = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    grab.current = { x: event.clientX, y: event.clientY, bodyX: body.current.x, moved: false };
  };

  const drag = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const dx = event.clientX - grab.current.x;
    const dy = grab.current.y - event.clientY;
    if (!grab.current.moved && Math.hypot(dx, dy) < 6) return;
    grab.current.moved = true;
    const state = body.current;
    state.held = true;
    state.x = grab.current.bodyX + dx;
    state.y = Math.min(window.innerHeight - 150, Math.max(0, dy));
    state.top = state.y;
    setPose("front");
  };

  const drop = () => {
    body.current.held = false;
  };

  const click = () => {
    if (grab.current.moved) {
      grab.current.moved = false;
      return;
    }
    body.current.rest = 2.6;
    if (partner.hungry) partner.feed();
    else partner.pet();
  };

  return (
    <div className="walker" ref={ref}>
      {partner.bubble && (
        <div className="bubble">
          {partner.bubble.icon && <PixelIcon name={partner.bubble.icon} />}
          {partner.bubble.text}
        </div>
      )}
      <button
        type="button"
        className={`walker-body ${pose} ${fallen ? "fallen" : ""}`}
        aria-label={partner.hungry ? "Giromon is hungry. Feed it" : "Pet Giromon"}
        onPointerDown={pick}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
        onClick={click}
      >
        <img src={pose === "front" ? front : side} alt="" draggable="false" />
      </button>
    </div>
  );
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 5000);
    return () => window.clearInterval(timer);
  }, []);
  return <time className="clock">{now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</time>;
}

export function Taskbar({ partner }: { partner: Partner }) {
  const [menu, setMenu] = useState(false);
  const [away, setAway] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const outside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setMenu(false);
    };
    const escape = (event: KeyboardEvent) => event.key === "Escape" && setMenu(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);

  return (
    <>
      {!away && <Walker partner={partner} />}
      <div className="taskbar" ref={root}>
        {menu && (
          <nav className="start-menu" id="start-menu" aria-label="Start menu">
            {SECTIONS.map(({ id, label, icon }) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                <span><PixelIcon name={icon} /></span>
                {label}
              </a>
            ))}
            <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">
              <span><PixelIcon name="heart" /></span>
              Support
            </a>
          </nav>
        )}
        <button type="button" className="start" aria-expanded={menu} aria-controls="start-menu" onClick={() => setMenu(!menu)}>
          <img src={logo} alt="" width="34" height="29" />
          Start
        </button>
        <button type="button" className="task" onClick={partner.feed}>
          <PixelIcon name="meat" />
          Feed
        </button>
        <button type="button" className="task" onClick={() => setAway(!away)}>
          {away ? "Call" : "Hide"} <span className="wide-only">Giromon</span>
        </button>
        <Clock />
      </div>
    </>
  );
}
