/**
 * Shared utility types used throughout the codebase.
 * These are general-purpose TypeScript helpers with no runtime representation.
 */

// ============================================================================
// Deep immutability
// ============================================================================

/**
 * Recursively makes all properties of an object readonly (deep freeze type).
 * Used for permission contexts and config objects that must not be mutated.
 */
export type DeepImmutable<T> = T extends (infer R)[]
  ? DeepImmutableArray<R>
  : T extends Map<infer K, infer V>
    ? DeepImmutableMap<K, V>
    : T extends Set<infer S>
      ? DeepImmutableSet<S>
      : T extends object
        ? DeepImmutableObject<T>
        : T;

type DeepImmutableArray<T> = ReadonlyArray<DeepImmutable<T>>;
type DeepImmutableMap<K, V> = ReadonlyMap<DeepImmutable<K>, DeepImmutable<V>>;
type DeepImmutableSet<T> = ReadonlySet<DeepImmutable<T>>;
type DeepImmutableObject<T> = {
  readonly [P in keyof T]: DeepImmutable<T[P]>;
};

// ============================================================================
// Optional deep partial
// ============================================================================

/** Recursively makes all properties optional. */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// ============================================================================
// Key utility types
// ============================================================================

/** Type of the keys of an object */
export type Keys<T> = keyof T;

/** Non-empty array */
export type NonEmptyArray<T> = [T, ...T[]];

/** Extract the return type of a function (alias for clarity) */
export type ReturnOf<T extends (...args: unknown[]) => unknown> = ReturnType<T>;

/** Awaited return type of an async function */
export type PromisedType<T extends (...args: unknown[]) => Promise<unknown>> = Awaited<
  ReturnType<T>
>;

/** Make specific keys required in an otherwise partial type */
export type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] };

/** Make specific keys optional in an otherwise required type */
export type WithOptional<T, K extends keyof T> = Omit<T, K> & {
  [P in K]?: T[P];
};

/** Extract only string keys from a type */
export type StringKeys<T> = Extract<keyof T, string>;

/** Mutable version of a readonly type */
export type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

/** Value of a map/record type */
export type ValueOf<T> = T[keyof T];
