"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/protocol";

export function Measurement() {
  const path = usePathname();

  useEffect(() => {
    if (!navigation.some(({ href }) => href === path)) return;
    if (navigator.doNotTrack === "1" || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return;

    const count = (metric: string) => {
      void fetch("/api/measure", {
        method: "POST",
        credentials: "omit",
        keepalive: true,
        referrerPolicy: "no-referrer",
        body: `${path}|${metric}`,
      }).catch(() => { /* An unavailable counter should never interrupt navigation. */ });
    };
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const location = event.target.closest<HTMLAnchorElement>("a[data-invite]")?.dataset.invite;
      if (location) count(location);
    };
    count("view");
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [path]);
  return null;
}
