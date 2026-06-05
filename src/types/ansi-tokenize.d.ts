/**
 * Ambient type declarations for @alcalzone/ansi-tokenize.
 * This package is used for ANSI escape code tokenization (textHighlighting, sliceAnsi, ink internals).
 * The real package should be installed via: pnpm add @alcalzone/ansi-tokenize
 */
declare module "@alcalzone/ansi-tokenize" {
  /** Represents a parsed ANSI escape code with its open/close pair */
  export interface AnsiCode {
    /** The ANSI escape sequence string (e.g. '\x1b[31m') */
    code: string;
    /** The matching end/close ANSI sequence */
    endCode: string;
    /** The type discriminant */
    type: "ansi";
  }

  /** A text token (non-ANSI visible character sequence) */
  export interface TextToken {
    /** The visible text content */
    value: string;
    /** Whether this character occupies two columns (CJK wide characters) */
    fullWidth: boolean;
    /** The type discriminant */
    type: "text";
  }

  /** Union of ANSI code tokens and visible text tokens */
  export type Token = AnsiCode | TextToken;

  /**
   * Tokenize a string into an array of Token objects, splitting it into
   * alternating ANSI escape sequences and visible text segments.
   */
  export function tokenize(str: string): Token[];

  /**
   * Convert an array of AnsiCode objects back into their concatenated string form.
   */
  export function ansiCodesToString(codes: AnsiCode[]): string;

  /**
   * Reduce an array of ANSI codes to only the currently-active codes,
   * cancelling out open/close pairs.
   */
  export function reduceAnsiCodes(codes: AnsiCode[]): AnsiCode[];

  /**
   * Return the inverse (closing) ANSI codes for the given active codes,
   * used to properly close any open style runs.
   */
  export function undoAnsiCodes(codes: AnsiCode[]): AnsiCode[];
}
