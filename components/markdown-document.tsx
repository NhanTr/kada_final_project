import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";

type MarkdownDocumentProps = {
  file: "home.md" | "features.md" | "solutions.md" | "pricing.md" | "waitlist.md";
};

function renderLine(line: string, key: number): ReactNode {
  if (line.startsWith("# ")) return <h1 key={key}>{line.slice(2)}</h1>;
  if (line.startsWith("## ")) return <h2 key={key}>{line.slice(3)}</h2>;
  if (line.startsWith("### ")) return <h3 key={key}>{line.slice(4)}</h3>;
  if (line.startsWith("> ")) return <blockquote key={key}>{line.slice(2)}</blockquote>;
  if (line.startsWith("- ")) return <li key={key}>{line.slice(2)}</li>;
  if (/^\d+\. /.test(line)) return <p key={key}>{line}</p>;
  return <p key={key}>{line.replace(/  $/, "")}</p>;
}

export async function MarkdownDocument({ file }: MarkdownDocumentProps) {
  const source = await readFile(join(process.cwd(), "content", file), "utf8");
  const lines = source.split("\n").filter(Boolean);
  const blocks: ReactNode[] = [];
  let bullets: ReactNode[] = [];

  for (const [index, line] of lines.entries()) {
    if (line.startsWith("- ")) {
      bullets.push(renderLine(line, index));
      continue;
    }

    if (bullets.length) {
      blocks.push(<ul key={`list-${index}`}>{bullets}</ul>);
      bullets = [];
    }

    blocks.push(renderLine(line, index));
  }

  if (bullets.length) blocks.push(<ul key="list-final">{bullets}</ul>);

  return <article className="markdown">{blocks}</article>;
}
