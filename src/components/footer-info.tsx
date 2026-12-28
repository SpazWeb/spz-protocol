"use client";

import Link from "next/link";
import { useRef } from "react";
import { X } from "lucide-react";
import { JoinButton, Label } from "./ui";

export function FooterInfo() {
  const privacy = useRef<HTMLDialogElement>(null);
  const contact = useRef<HTMLDialogElement>(null);

  return (
    <div className="policy-links">
      <button onClick={() => privacy.current?.showModal()} aria-haspopup="dialog">Privacy Policy</button>
      <Link href="/organization#our-code">Community Guidelines</Link>
      <button onClick={() => contact.current?.showModal()} aria-haspopup="dialog">Contact Information</button>
      <dialog className="info-dialog" ref={privacy} aria-labelledby="privacy-title"
        onClick={e => { if (e.target === e.currentTarget) privacy.current?.close(); }}>
        <div>
          <button className="icon-button" aria-label="Close privacy policy" onClick={() => privacy.current?.close()}><X /></button>
          <Label>SPZ Protocol</Label>
          <h2 id="privacy-title">Privacy policy</h2>
          <p>This site doesn’t ask for your name, email, Discord identity, or payment details. There are no advertising cookies or individual visitor profiles.</p>
          <p>We count page views and clicks on Discord invitations to understand where recruits find us. Only daily totals by page and link location are stored. We respect Do Not Track and Global Privacy Control. Our hosting provider may process technical information to serve and protect the site.</p>
          <p>Recruitment happens on Discord. When you follow an external link, that service’s own privacy policy applies. For privacy questions, contact SPZ leadership on Discord.</p>
        </div>
      </dialog>
      <dialog className="info-dialog" ref={contact} aria-labelledby="contact-title"
        onClick={e => { if (e.target === e.currentTarget) contact.current?.close(); }}>
        <div>
          <button className="icon-button" aria-label="Close contact information" onClick={() => contact.current?.close()}><X /></button>
          <Label>Communication</Label>
          <h2 id="contact-title">Contact SPZ Protocol</h2>
          <p>Discord is our official contact channel. Join the server and ask for the recruitment team for help applying, or for community leadership about guidelines, privacy, or other concerns.</p>
          <p>For a private matter, ask to speak with a team member before sharing details.</p>
          <JoinButton source="contact">Open Discord</JoinButton>
        </div>
      </dialog>
    </div>
  );
}
