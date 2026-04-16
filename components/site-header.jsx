"use client";

import Link from "next/link";
import { useState } from "react";

export function SiteHeader({ links, currentPath }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="topbar">
      <Link className="brand" href="/">
        Kiran Kannur
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-label="Open navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        Menu
      </button>
      <nav className={`topnav${isOpen ? " is-open" : ""}`}>
        {links.map((link) => {
          const isCurrent = currentPath === link.href;
          const commonProps = {
            key: link.href,
            href: link.href,
            "aria-current": isCurrent ? "page" : undefined,
            onClick: () => setIsOpen(false)
          };

          return link.href.startsWith("/#") ? (
            <a {...commonProps}>{link.label}</a>
          ) : (
            <Link {...commonProps}>{link.label}</Link>
          );
        })}
      </nav>
    </header>
  );
}
