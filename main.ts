// Balanced brackets checker.
//
// Input:  a UTF-8 text file of lines (one test case per file).
// Output: one verdict per line, lowercase "true" or "false", in input order.
//
// Only the six bracket characters ()[]{} count; every other character
// (letters, digits, punctuation, whitespace, unicode, emoji) is ignored.
// A line is balanced when every bracket opened on that line is closed
// later on the same line, and brackets close in reverse order of opening
// (proper nesting). The empty string is balanced.
//
// Harness contract: case inputs live at /input/<id>.in and verdicts are
// read from /output/<id>.out. When no such files exist (local testing),
// the program falls back to reading stdin and writing stdout.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Bracket char codes. Scanning by index with charCodeAt (instead of
// iterating code points into one-character strings) keeps very long
// lines fast and allocation-light; surrogate halves of emoji and any
// other non-bracket code units simply never match a case below.
const LPAREN = 40; // (
const RPAREN = 41; // )
const LBRACKET = 91; // [
const RBRACKET = 93; // ]
const LBRACE = 123; // {
const RBRACE = 125; // }

/** True when the brackets in one line are balanced and properly nested. */
function isBalanced(line: string): boolean {
  const stack: number[] = [];
  for (let i = 0; i < line.length; i++) {
    const code = line.charCodeAt(i);
    if (code === LPAREN || code === LBRACKET || code === LBRACE) {
      stack.push(code);
    } else if (code === RPAREN || code === RBRACKET || code === RBRACE) {
      // A closer must match the most recent unmatched opener. The
      // matching opener is 1 code below ")" and 2 below "]" / "}".
      const expected = code === RPAREN ? LPAREN : code - 2;
      if (stack.pop() !== expected) return false;
    }
    // Every other character is ignored.
  }
  return stack.length === 0;
}

/**
 * Split file content into lines.
 *
 * - Empty content has no lines at all (no verdicts).
 * - A trailing newline terminates the last line; it does not add one.
 * - A blank line before that trailing newline is a real (empty) line:
 *   "()\n\n" is two lines, "()\n" is one, "()" is one, "\n" is one
 *   empty line, "" is zero lines.
 * - CRLF endings work because the "\r" left at the end of each piece
 *   is not a bracket and is ignored by the checker.
 */
function splitLines(content: string): string[] {
  if (content === "") return [];
  const lines = content.split("\n");
  if (content.endsWith("\n")) lines.pop();
  return lines;
}

/** Verdict text for one whole input file: one verdict per line. */
function verdictsFor(content: string): string {
  const lines = splitLines(content);
  if (lines.length === 0) return "";
  return lines.map((line) => (isBalanced(line) ? "true" : "false")).join("\n") + "\n";
}

function main(): void {
  let inputFiles: string[] = [];
  try {
    inputFiles = readdirSync("/input", { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".in"))
      .map((entry) => entry.name)
      .sort();
  } catch {
    // No /input directory: fall through to stdin mode below.
    inputFiles = [];
  }

  if (inputFiles.length > 0) {
    try {
      mkdirSync("/output", { recursive: true });
    } catch {
      // If /output cannot be created, the writes below will surface it;
      // there is nothing more useful to do here.
    }
    for (const name of inputFiles) {
      const id = name.slice(0, -".in".length);
      const content = readFileSync(join("/input", name), "utf8");
      writeFileSync(join("/output", `${id}.out`), verdictsFor(content), "utf8");
    }
    return;
  }

  // Local-testing fallback: stdin -> stdout.
  let content = "";
  try {
    content = readFileSync(0, "utf8");
  } catch {
    content = "";
  }
  process.stdout.write(verdictsFor(content));
}

main();
