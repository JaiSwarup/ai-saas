import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

export const useHeaderScroll = () => {
  const [onTop, setOnTop] = useState(true);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 10) {
      setOnTop(false);
    } else {
      setOnTop(true);
    }
  });
  return {
    onTop,
  };
};
