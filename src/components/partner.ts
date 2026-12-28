import { useCallback, useEffect, useRef, useState } from "react";
import type { IconName } from "./ui";

export type Bubble = { text?: string; icon?: IconName };

const HUNGRY_AT = 30;

function browserLine() {
  const agent = navigator.userAgent;
  if ("brave" in navigator) return "Brave! Are you hiding from some ads?";
  if (/Edg\//.test(agent)) return "Edge? Let me guess: you're going to download another browser.";
  if (/OPR\//.test(agent)) return "Opera! Fancy a little concert?";
  if (/Firefox\//.test(agent)) return "Firefox! A fox on my desktop? I'm not scared.";
  if (/Chrome\//.test(agent)) return "Google Chrome eats a lot of RAM! What are you going to look for?";
  return "Hello! Click me!";
}

export function usePartner() {
  const [food, setFood] = useState(58);
  const [mood, setMood] = useState(57);
  const [bubble, setBubble] = useState<Bubble | null>(null);
  const timer = useRef(0);
  const greeted = useRef(false);
  const hungry = food <= HUNGRY_AT;

  const say = useCallback((next: Bubble, ms = 2600) => {
    greeted.current = true;
    window.clearTimeout(timer.current);
    setBubble(next);
    timer.current = window.setTimeout(() => setBubble(null), ms);
  }, []);

  useEffect(() => {
    const hunger = window.setInterval(() => {
      if (document.hidden) return;
      setFood((value) => Math.max(0, value - 1));
    }, 1500);
    const hello = window.setTimeout(() => {
      if (!greeted.current) say({ text: browserLine() }, 6500);
    }, 5000);
    return () => {
      window.clearInterval(hunger);
      window.clearTimeout(hello);
      window.clearTimeout(timer.current);
    };
  }, [say]);

  const feed = () => {
    if (food >= 90) return say({ text: "I'm full!" });
    setFood(Math.min(100, food + 40));
    setMood(Math.min(100, mood + 4));
    say({ icon: "meat", text: "Yum yum!" });
  };

  const pet = () => {
    setMood(Math.min(100, mood + 5));
    say({ icon: "heart", text: "Giromon!" });
  };

  const ouch = () => say({ text: "Ouch!" });

  return { food, mood, hungry, feed, pet, ouch, bubble: bubble ?? (hungry ? ({ icon: "meat" } as Bubble) : null) };
}

export type Partner = ReturnType<typeof usePartner>;
