import { useScroll, useTransform, useMotionValueEvent, useMotionTemplate } from "motion/react";
import { useState, useEffect } from "react";

export const HEADER_HEIGHT = 80;
export const HEADER_HEIGHT_XL = 90;
export const SCROLL_THRESHOLD = 100;

export function useHeaderScrollMotion(isHome: boolean) {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(() => {
    if (typeof window !== "undefined") {
      return window.scrollY > 20;
    }
    return false;
  });

  useEffect(() => {
    const currentScroll = window.scrollY;
    setIsScrolled(currentScroll > 20);
  }, [isHome]);

  // Chỉ đổi nền + shadow, KHÔNG blur
  const bgOpacity = useTransform(scrollY, [0, SCROLL_THRESHOLD], [1, 1]);
  const shadowOpacity = useTransform(scrollY, [0, SCROLL_THRESHOLD], [0, 0.08]);

  const backgroundColor = useMotionTemplate`rgba(255, 255, 255, ${bgOpacity})`;
  const boxShadow = useMotionTemplate`0 4px 12px rgba(0, 0, 0, ${shadowOpacity})`;

  const borderOpacity = useTransform(scrollY, [0, SCROLL_THRESHOLD], [0, 1]);
  const borderColor = useTransform(borderOpacity, (v) => v * 0.08);
  const borderMotion = useMotionTemplate`1px solid rgba(0, 0, 0, ${borderColor})`;

  useMotionValueEvent(scrollY, "change", (latest) => {
    const isPastThreshold = latest > 20;
    if (isPastThreshold !== isScrolled) {
      setIsScrolled(isPastThreshold);
    }
  });

  return {
    scrollY,
    isScrolled,
    headerStyles: {
      backgroundColor: "rgba(255, 255, 255, 1)",
      backdropFilter: "none",
      boxShadow: isHome ? boxShadow : "0 4px 12px rgba(0,0,0,0.08)",
      borderBottom: isHome ? borderMotion : "1px solid rgba(0,0,0,0.08)",
    },
  };
}