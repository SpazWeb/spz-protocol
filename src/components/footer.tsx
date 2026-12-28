import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { discordInvite, navigation } from "@/lib/protocol";
import { social } from "@/lib/site";
import { Brand, DiscordMark, JoinButton } from "./ui";
import { FooterInfo } from "./footer-info";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-content">
          <div className="footer-identity">
            <Link
              href="/"
              className="brand-link"
              aria-label="SPZ Protocol home"
            >
              <Brand />
            </Link>
            <p>
              A cross-platform gaming community for adults who believe gaming
              should be about more than the game.
            </p>
          </div>
          <nav className="footer-group" aria-label="Footer">
            <h2>Navigation</h2>
            {navigation.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="footer-group">
            <h2>Socials</h2>
            <a
              href={discordInvite}
              target="_blank"
              data-invite="footer"
              rel="noopener noreferrer"
            >
              <DiscordMark /> Discord <ArrowUpRight />
            </a>
            {social.tiktok && (
              <a href={social.tiktok} rel="noopener noreferrer" target="_blank">
                TikTok <ArrowUpRight />
              </a>
            )}
            {social.youtube && (
              <a
                href={social.youtube}
                rel="noopener noreferrer"
                target="_blank"
              >
                YouTube <ArrowUpRight />
              </a>
            )}
          </div>
          <div className="footer-call">
            <p>
              Real life comes first.
              <br />
              The Protocol brings us together.
            </p>
            <JoinButton source="footer" />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} SPZ PROTOCOL</span>
          <FooterInfo />
          <a href="#top" className="back-to-top">
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
