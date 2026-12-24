"use client";

import { useRef } from "react";

export default function MobileMenu({ className }: { className: string }) {
  const menu = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details ref={menu} className={className}>
      <summary>
        Menu <span aria-hidden="true">＋</span>
      </summary>
      <nav aria-label="Mobile navigation" onClick={closeMenu}>
        <a href="#experience">
          The Experience <span aria-hidden="true">↗</span>
        </a>
        <a href="#platform">
          The Platform <span aria-hidden="true">↗</span>
        </a>
        <a href="#connect">
          Connect with us <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </details>
  );
}
