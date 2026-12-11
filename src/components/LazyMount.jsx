import { useEffect, useRef, useState } from "react";

const LazyMount = ({ children, rootMargin = "300px", fallback = null }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, visible]);

  return (
    <div ref={ref} className="w-full h-full">
      {visible ? children : fallback}
    </div>
  );
};

export default LazyMount;
