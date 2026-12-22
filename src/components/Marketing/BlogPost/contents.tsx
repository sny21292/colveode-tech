"use client";

import { useEffect, useState } from "react";

/** The article's sections as links, with the one being read marked. Without JS it is a plain list. */
export function Contents({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const heads = items.map((i) => document.getElementById(i.id)).filter((el) => el !== null);
    // the section being read is the last heading that has passed under the fixed header
    const update = () => setActive(heads.findLast((h) => h.getBoundingClientRect().top < 160)?.id);
    const io = new IntersectionObserver(update, { rootMargin: "-160px 0px 0px 0px" });
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [items]);

  return (
    <ol className="text-fine border-l">
      {items.map((i) => (
        <li key={i.id}>
          <a
            href={`#${i.id}`}
            aria-current={active === i.id ? "location" : undefined}
            className={`-ml-px block border-l-2 py-1.5 pl-4 transition-colors hover:text-foreground ${
              active === i.id ? "border-spot text-foreground" : "border-transparent text-muted-foreground"
            }`}
          >
            {i.text}
          </a>
        </li>
      ))}
    </ol>
  );
}
