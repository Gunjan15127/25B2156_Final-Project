import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

function AnimatedNumber({
  end,
  duration = 2000,
  suffix = "",
  separator = false,
}) {
  const [count, setCount] = useState(0);

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });

  useEffect(() => {
    if (!inView) return;

    let start = 0;

    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {separator
        ? count.toLocaleString()
        : count}
      {suffix}
    </span>
  );
}

export default AnimatedNumber;