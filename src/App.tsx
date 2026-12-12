// ============================================================
// App — composition root (redesign, Dec 2026)
// Content lives in data/site.ts and data/projects.ts.
// ============================================================

import { useCallback, useState } from "react";
import { Intro } from "./components/v2/Intro";
import { Nav } from "./components/v2/Nav";
import { Hero } from "./components/v2/Hero";
import { Proof } from "./components/v2/Proof";
import { Leadership } from "./components/v2/Leadership";
import { Approach } from "./components/v2/Approach";
import { Security } from "./components/v2/Security";
import { Recognition } from "./components/v2/Recognition";
import { Work } from "./components/v2/Work";
import { Research } from "./components/v2/Research";
import { Journey } from "./components/v2/Journey";
import { Archive } from "./components/v2/Archive";
import { Contact } from "./components/v2/Contact";

const INTRO_KEY = "intro-seen";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const introSeen = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false; // storage blocked: just play it
  }
};

export default function App() {
  // The intro plays once per visit (tab session); "Replay intro" in the footer plays it again.
  const [intro, setIntro] = useState(() => !prefersReducedMotion() && !introSeen());

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // storage blocked: the intro will simply play again next time
    }
    setIntro(false);
  }, []);
  const replayIntro = useCallback(() => {
    if (prefersReducedMotion()) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    setIntro(true);
  }, []);

  return (
    <>
      {intro && <Intro onDone={finishIntro} />}
      <Nav show={!intro} />
      <main>
        <Hero play={!intro} />
        <Proof />
        <Leadership />
        <Approach />
        <Security />
        <Recognition />
        <Work />
        <Research />
        <Journey />
        <Archive />
      </main>
      <Contact onReplay={replayIntro} />
    </>
  );
}
