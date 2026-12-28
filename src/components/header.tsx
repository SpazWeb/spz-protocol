"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { navigation } from "@/lib/protocol";
import { Brand, JoinButton } from "./ui";

export function Header() {
  const currentPage = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const closeMenu = () => drawer.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    desktop.addEventListener("change", closeMenu);
    return () => desktop.removeEventListener("change", closeMenu);
  }, []);

  const links = navigation.map(({ href, label }) => (
    <Link key={href} href={href} onClick={closeMenu} aria-current={currentPage === href ? "page" : undefined}>
      {label}<ArrowUpRight aria-hidden="true" />
    </Link>
  ));

  return (
    <header className="site-header" id="site-header">
      <div className="wrap header-inner">
        <Link href="/" aria-label="SPZ Protocol home" className="brand-link"><Brand priority /></Link>
        <nav className="main-nav" aria-label="Main">{links}</nav>
        <JoinButton source="navigation" />
        <button type="button" className="menu-toggle" aria-label="Open menu" aria-haspopup="dialog"
          aria-controls="mobile-menu" onClick={() => drawer.current?.showModal()}>
          <Menu aria-hidden="true" />
        </button>
      </div>
      <dialog ref={drawer} id="mobile-menu" className="menu-dialog" aria-label="Navigation menu"
        onClick={e => { if (e.currentTarget === e.target) closeMenu(); }}>
        <div className="wrap">
          <div className="menu-heading">
            <Link href="/" aria-label="SPZ Protocol home" onClick={closeMenu}><Brand /></Link>
            <button className="icon-button" aria-label="Close menu" onClick={closeMenu}><X /></button>
          </div>
          <nav aria-label="Mobile" className="mobile-links">{links}</nav>
          <JoinButton source="navigation" />
        </div>
      </dialog>
    </header>
  );
}
