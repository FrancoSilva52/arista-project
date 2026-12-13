"use client";

import { useEffect } from "react";

export default function HeaderMenuDismissal() {
  useEffect(() => {
    const closeMenusOnOutsideClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) {
        return;
      }

      document
        .querySelectorAll<HTMLDetailsElement>("[data-header-menu][open]")
        .forEach((menu) => {
          if (!menu.contains(target)) {
            menu.open = false;
          }
        });
    };

    document.addEventListener("click", closeMenusOnOutsideClick);
    return () => {
      document.removeEventListener("click", closeMenusOnOutsideClick);
    };
  }, []);

  return null;
}
