import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function useTypewriter(text: string, speed = 40) {
  const reduce = useReducedMotion();
  const [out, setOut] = useState("");

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, reduce]);

  return reduce ? text : out;
}
