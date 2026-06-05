/**
 * Ambient type declarations for lodash-es (ESM lodash).
 * The real package should be installed via: pnpm add lodash-es @types/lodash-es
 * These stubs provide the type surface for the subpath imports used in this codebase.
 */

declare module "lodash-es/partition.js" {
  /**
   * Creates an array of elements split into two groups: elements where
   * predicate returns truthy in the first group, and elements where predicate
   * returns falsy in the second group.
   */
  function partition<T>(
    collection: T[] | readonly T[],
    predicate: (value: T) => boolean,
  ): [T[], T[]];
  export = partition;
}

declare module "lodash-es/uniqBy.js" {
  /**
   * Returns a duplicate-free version of the array where uniqueness is
   * determined by the given iteratee function or key string.
   */
  function uniqBy<T>(
    collection: T[] | readonly T[],
    iteratee: string | ((value: T) => unknown),
  ): T[];
  export = uniqBy;
}

declare module "lodash-es/memoize.js" {
  interface MemoizedFunction extends Function {
    cache: {
      clear?: () => void;
      delete?: (key: unknown) => void;
      get?: (key: unknown) => unknown;
      set?: (key: unknown, value: unknown) => void;
      has?: (key: unknown) => boolean;
    };
  }

  /**
   * Creates a function that memoizes the result of func. The cache key is
   * determined by the first argument.
   */
  function memoize<T extends (...args: unknown[]) => unknown>(
    func: T,
    resolver?: (...args: Parameters<T>) => unknown,
  ): T & MemoizedFunction;
  export = memoize;
}

declare module "lodash-es/groupBy.js" {
  /**
   * Creates an object composed of keys generated from the results of running
   * each element of collection thru iteratee.
   */
  function groupBy<T>(
    collection: T[] | readonly T[],
    iteratee: string | ((value: T) => string | number),
  ): Record<string, T[]>;
  export = groupBy;
}

declare module "lodash-es/debounce.js" {
  interface DebouncedFunction<T extends (...args: unknown[]) => unknown> {
    (...args: Parameters<T>): ReturnType<T> | undefined;
    cancel(): void;
    flush(): ReturnType<T> | undefined;
  }

  /**
   * Creates a debounced function that delays invoking func until after
   * wait milliseconds have elapsed since the last time the debounced
   * function was invoked.
   */
  function debounce<T extends (...args: unknown[]) => unknown>(
    func: T,
    wait?: number,
    options?: { leading?: boolean; trailing?: boolean; maxWait?: number },
  ): DebouncedFunction<T>;
  export = debounce;
}

declare module "lodash-es/throttle.js" {
  interface ThrottledFunction<T extends (...args: unknown[]) => unknown> {
    (...args: Parameters<T>): ReturnType<T> | undefined;
    cancel(): void;
    flush(): ReturnType<T> | undefined;
  }

  /**
   * Creates a throttled function that only invokes func at most once per
   * every wait milliseconds.
   */
  function throttle<T extends (...args: unknown[]) => unknown>(
    func: T,
    wait?: number,
    options?: { leading?: boolean; trailing?: boolean },
  ): ThrottledFunction<T>;
  export = throttle;
}

declare module "lodash-es/isEqual.js" {
  /**
   * Performs a deep comparison between two values to determine if they are equivalent.
   */
  function isEqual(value: unknown, other: unknown): boolean;
  export = isEqual;
}

declare module "lodash-es/cloneDeep.js" {
  /**
   * Creates a deep clone of value.
   */
  function cloneDeep<T>(value: T): T;
  export = cloneDeep;
}

declare module "lodash-es/pick.js" {
  /**
   * Creates an object composed of the picked object properties.
   */
  function pick<T extends object, K extends keyof T>(object: T, ...paths: K[]): Pick<T, K>;
  export = pick;
}

declare module "lodash-es/omit.js" {
  /**
   * Creates an object composed of the own enumerable string keyed properties
   * of object that are NOT omitted.
   */
  function omit<T extends object, K extends keyof T>(object: T, ...paths: K[]): Omit<T, K>;
  export = omit;
}

declare module "lodash-es/merge.js" {
  /**
   * Recursively merges own and inherited enumerable string keyed properties of source objects.
   */
  function merge<TObject, TSource>(object: TObject, source: TSource): TObject & TSource;
  export = merge;
}

declare module "lodash-es/sortBy.js" {
  /**
   * Creates an array of elements, sorted in ascending order by the results of
   * running each element in a collection thru each iteratee.
   */
  function sortBy<T>(
    collection: T[] | readonly T[],
    ...iteratees: Array<string | ((value: T) => unknown)>
  ): T[];
  export = sortBy;
}

declare module "lodash-es/keyBy.js" {
  /**
   * Creates an object composed of keys generated from the results of running
   * each element of collection thru iteratee.
   */
  function keyBy<T>(
    collection: T[] | readonly T[],
    iteratee: string | ((value: T) => string | number),
  ): Record<string, T>;
  export = keyBy;
}

declare module "lodash-es/flatten.js" {
  /**
   * Flattens array a single level deep.
   */
  function flatten<T>(array: T[][] | readonly T[][]): T[];
  export = flatten;
}

declare module "lodash-es/chunk.js" {
  /**
   * Creates an array of elements split into groups the length of size.
   */
  function chunk<T>(array: T[] | readonly T[], size?: number): T[][];
  export = chunk;
}
