import { useEffect, useRef, useState } from 'react';
import { useInView, animate } from 'framer-motion';

export function AnimatedStatValue({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return;

    if (value === '2–4 Wks' || value === '2-4 Wks') {
      const ctrl = animate(0, 4, {
        duration: 1.0,
        ease: 'easeOut',
        onUpdate: (latest) => {
          const endNum = Math.max(2, Math.round(latest));
          setDisplay(`2–${endNum} Wks`);
        },
      });
      return () => ctrl.stop();
    }

    if (value === '24/7') {
      const ctrl = animate(0, 24, {
        duration: 1.1,
        ease: 'easeOut',
        onUpdate: (latest) => {
          setDisplay(`${Math.round(latest)}/7`);
        },
      });
      return () => ctrl.stop();
    }

    const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;

    const target = parseFloat(match[1]);
    const suffix = match[2] || '';
    const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;

    const ctrl = animate(0, target, {
      duration: 1.25,
      ease: 'easeOut',
      onUpdate: (latest) => {
        const formatted = decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toString();
        setDisplay(`${formatted}${suffix}`);
      },
    });

    return () => ctrl.stop();
  }, [isInView, value]);

  return <span ref={ref}>{display}</span>;
}
