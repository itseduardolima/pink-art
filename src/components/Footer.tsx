import { InstagramLogo } from "@phosphor-icons/react";

const INSTAGRAM_URL = "https://instagram.com/pink.art_personalizadoos";
const INSTAGRAM_HANDLE = "@pink.art_personalizadoos";

export function Footer() {
  return (
    <footer className="py-10 text-center text-text-muted text-sm border-t border-border">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-4"
      >
        <InstagramLogo size={24} weight="fill"  />
        <span className="font-semibold">{INSTAGRAM_HANDLE}</span>
      </a>
      <p>© 2026 Pink Art Personalizados</p>
    </footer>
  );
}
