"use client";

import { MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { usePageTransition } from "./TransitionProvider";

export default function TransitionLink({
  href,
  children,
  className = "",
  text,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  text?: string;
}) {
  const pathname = usePathname();
  const { startTransition } = usePageTransition();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === href) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    startTransition(href, text);
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}