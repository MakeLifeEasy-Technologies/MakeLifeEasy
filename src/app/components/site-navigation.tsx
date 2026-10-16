"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useRef, useState } from "react";

type NavigationItem = {
  href: string;
  label: string;
  current?: boolean;
};

type SiteNavigationProps = {
  items: NavigationItem[];
};

export default function SiteNavigation({ items }: SiteNavigationProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open) {
      if (typeof dialog?.showModal === "function") {
        dialog.showModal();
      } else if (dialog) {
        dialog.dataset.modalFallback = "true";
        dialog.setAttribute("open", "");
        dialog.querySelector<HTMLButtonElement>(".site-navigation-close")?.focus();
      }
    }
    setIsOpen(true);
  };

  const closeMenu = (restoreFocus = true) => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      if (typeof dialog.close === "function" && !dialog.dataset.modalFallback) {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
        delete dialog.dataset.modalFallback;
        setIsOpen(false);
      }
    }
    if (restoreFocus) triggerRef.current?.focus();
  };

  return (
    <div className="site-navigation">
      <button
        aria-controls="site-navigation-dialog"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="site-menu-trigger"
        onClick={openMenu}
        ref={triggerRef}
        type="button"
      >
        <span aria-hidden="true" className="site-menu-trigger-icon">
          <i />
          <i />
          <i />
        </span>
        <span>Menu</span>
      </button>
      <dialog
        aria-label="Site navigation"
        aria-modal="true"
        className="site-navigation-dialog"
        id="site-navigation-dialog"
        onCancel={() => setIsOpen(false)}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeMenu();
          } else if (
            event.key === "Tab" &&
            dialogRef.current?.dataset.modalFallback === "true"
          ) {
            const focusableItems =
              dialogRef.current.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled])',
              );
            const first = focusableItems[0];
            const last = focusableItems[focusableItems.length - 1];

            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first?.focus();
            }
          }
        }}
        ref={dialogRef}
      >
        <button
          aria-hidden="true"
          className="site-navigation-overlay"
          onClick={() => closeMenu()}
          tabIndex={-1}
          type="button"
        />
        <div className="site-navigation-panel">
          <div className="site-navigation-panel-header">
            <div className="site-navigation-heading">
              <span>MAIN MENU</span>
              <strong>Explore MakeLifeEasy</strong>
            </div>
            <button
              autoFocus
              aria-label="Close navigation menu"
              className="site-navigation-close"
              onClick={() => closeMenu()}
              type="button"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav aria-label="Main navigation" className="site-navigation-links">
            {items.map((item, index) => (
              <Link
                aria-current={item.current ? "page" : undefined}
                href={item.href}
                key={`${item.href}-${item.label}`}
                onClick={() => closeMenu(false)}
                style={{ "--navigation-index": index } as CSSProperties}
              >
                <span>{item.label}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
          <div className="site-navigation-panel-footer">
            <span>Thoughtful products. Closer communities.</span>
            <a href="mailto:info@makelifeeasy.co.in">info@makelifeeasy.co.in</a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
