import { Fragment, type ReactNode } from "react";

// Mini-formattazione per i testi nei dizionari, così si possono scrivere senza toccare il codice:
//   **testo**        → grassetto bianco
//   ==testo==        → testo in bianco pieno (senza grassetto)
//   [testo](https…)  → link esterno
//   a capo (\n)      → <br />
const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==|\[[^\]]+\]\([^)]+\)|\n)/g;

export function rich(text: string): ReactNode {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null;
    if (part === "\n") return <br key={i} />;
    if (part.startsWith("**")) {
      return (
        <strong key={i} className="text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("==")) {
      return (
        <span key={i} className="text-white">
          {part.slice(2, -2)}
        </span>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a
          key={i}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white underline underline-offset-2 hover:text-white/70 transition-colors"
        >
          {link[1]}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
