// import { useRef, useCallback } from "react";

// export function useThrottle(fn, limit) {
//   const lastRun = useRef(0);

//   const throttledFn = useCallback(
//     (...args) => {
//       const now = Date.now();

//       if (now - lastRun.current >= limit) {
//         fn(...args);
//         lastRun.current = now;
//       }
//     },
//     [fn, limit]
//   );

//   return throttledFn;
// }

export function useThrottle(fn, delay) {
  let lastTime = useRef(0);

  const throttlefn = (...args) => {
    const date = Date.now();

    if (date - lastTime.current >= delay) {
      fn(...args);
      lastTime.current = date;
    }
  };

  return throttlefn;
}
