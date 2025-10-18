// import { useRef, useCallback } from "react";

// import { useCallback } from "react";

// export function useDebounce(fn, delay) {
//   const timer = useRef(null);

//   const debouncedFn = useCallback(
//     (...args) => {
//         console.log(args)
//       if (timer.current) clearTimeout(timer.current);
//       timer.current = setTimeout(() => {
//         fn(...args);
//       }, delay);
//     },
//     [fn, delay]
//   );

//   return debouncedFn;
// }
import { useRef, useCallback } from "react";

export function useDebounce(fn, delay) {
  let timerId = useRef(0);

  const debouncefn = useCallback(
    (...args) => {
      if (timerId.current) clearInterval(timerId.current);
      console.log(args, "args");
      timerId.current = setTimeout(() => {
        fn(...args);
      }, delay);
    },
    [fn, delay]
  );

  return debouncefn;
}
