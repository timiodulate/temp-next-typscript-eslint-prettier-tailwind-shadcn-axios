"use client";
import { useEffect, useRef, useState } from "react";

export const useOverflowSpace = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  //
  const [overflowSpace, setOverflowSpace] = useState(0);

  //   get the space between the scrollRef ref and its nearest parent and return it
  useEffect(() => {
    const updateOverflowSpace = () => {
      if (!containerRef.current || !scrollRef.current) return;
      const parentRect = containerRef.current.getBoundingClientRect();
      const scrollRect = scrollRef.current.getBoundingClientRect();
      //   const space = window.innerWidth - rect.right;

      const space = scrollRect.left - parentRect.left;
      setOverflowSpace(space > 0 ? scrollRect.left - parentRect.left : 0);
    };

    updateOverflowSpace();
    window.addEventListener("resize", updateOverflowSpace);
    return () => window.removeEventListener("resize", updateOverflowSpace);
  }, []);

  return { containerRef, scrollRef, overflowSpace };
};
