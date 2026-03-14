"use client";

import { useState, useEffect } from "react";

const useElementSize = (elementId: string) => {
  const [size, setSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const element = document.getElementById(elementId);
    if (!element) return;

    // ResizeObserver se dispara automáticamente la primera vez que observa el elemento
    // y de forma asíncrona, solucionando el error de ESLint.
    const resizeObserver = new ResizeObserver(() => {
      setSize({
        width: element.offsetWidth,
        height: element.offsetHeight,
      });
    });

    resizeObserver.observe(element);

    return () => {
      resizeObserver.disconnect();
    };
  }, [elementId]);

  return size;
};

export default useElementSize;
