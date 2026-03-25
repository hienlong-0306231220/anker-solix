import { useScroll, useTransform, useMotionValueEvent, useMotionTemplate } from "motion/react";
import { useState, useEffect } from "react";

export const HEADER_HEIGHT = 80; // px
export const HEADER_HEIGHT_XL = 90; // px
export const SCROLL_THRESHOLD = 100; // px - Adjust this to control when the effect starts

export function useHeaderScrollMotion(isHome: boolean) {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(() => {
        // Initialize with current scroll position
        if (typeof window !== 'undefined') {
            return window.scrollY > 20;
        }
        return false;
    });

    // Update isScrolled when isHome changes or on mount
    useEffect(() => {
        const currentScroll = window.scrollY;
        setIsScrolled(currentScroll > 20);
    }, [isHome]);

    // Mapping scrollY to values
    // Background opacity maps from 0 to 1 between scroll 0 and 100
    const bgOpacity = useTransform(scrollY, [0, SCROLL_THRESHOLD], [0, 0.95]);
    const blurValue = useTransform(scrollY, [0, SCROLL_THRESHOLD], [0, 8]);
    const shadowOpacity = useTransform(scrollY, [0, SCROLL_THRESHOLD], [0, 0.05]);

    // Create motion templates for styles
    const backgroundColor = useMotionTemplate`rgba(255, 255, 255, ${bgOpacity})`;
    const backdropFilter = useMotionTemplate`blur(${blurValue}px)`;
    const boxShadow = useMotionTemplate`0 4px 6px -1px rgba(0, 0, 0, ${shadowOpacity})`;

    // For border: optional, if we want a border to appear
    const borderOpacity = useTransform(scrollY, [0, SCROLL_THRESHOLD], [0, 1]);
    const borderColor = useTransform(borderOpacity, (v) => v * 0.05);
    // Motion template is created unconditionally to keep hook order stable
    const borderMotion = useMotionTemplate`1px solid rgba(0, 0, 0, ${borderColor})`;

    // Track simple boolean for non-animatable logic (like logo switch or text color switch logic if strict threshold needed)
    useMotionValueEvent(scrollY, "change", (latest) => {
        const isPastThreshold = latest > 20; // 20px threshold for eager state change
        if (isPastThreshold !== isScrolled) {
            setIsScrolled(isPastThreshold);
        }
    });

    return {
        scrollY,
        isScrolled,
        headerStyles: {
            backgroundColor: isHome ? backgroundColor : "rgba(255, 255, 255, 0.95)",
            backdropFilter: isHome ? backdropFilter : "blur(8px)",
            boxShadow: isHome ? boxShadow : "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
            borderBottom: isHome ? borderMotion : "1px solid rgba(0,0,0,0.05)",
        },
    };
}
