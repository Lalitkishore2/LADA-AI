/**
 * Global type declarations for LADA build-time macros and third-party modules
 * without official type declarations.
 *
 * MACRO is injected by the build toolchain (Bun bundler) at build time.
 * These declarations allow TypeScript to type-check code that uses MACRO.
 */

// ============================================================================
// Module declarations for packages without @types/* definitions
// ============================================================================

declare module "figures" {
  const figures: {
    tick: string;
    cross: string;
    star: string;
    bullet: string;
    pointer: string;
    pointerSmall: string;
    line: string;
    ellipsis: string;
    questionMarkPrefix: string;
    warning: string;
    info: string;
    check: string;
    checkboxCircleOn: string;
    checkboxCircleOff: string;
    [key: string]: string;
  };
  export default figures;
  export = figures;
}

declare module "qrcode" {
  export function toDataURL(text: string, opts?: unknown): Promise<string>;
  export function toString(text: string, opts?: unknown): Promise<string>;
  export function toCanvas(canvas: unknown, text: string, opts?: unknown): Promise<void>;
}

declare module "p-map" {
  type Options = {
    concurrency?: number;
    stopOnError?: boolean;
  };
  function pMap<T, R>(
    iterable: Iterable<T> | AsyncIterable<T>,
    mapper: (item: T, index: number) => R | Promise<R>,
    options?: Options,
  ): Promise<Awaited<R>[]>;
  export default pMap;
}

// ============================================================================
// lodash-es subpath declarations
// These are re-exports from the lodash-es package but with NodeNext resolution
// each subpath needs an explicit declaration when not declared in the package.
// ============================================================================

declare module "lodash-es/last.js" {
  import last from "lodash-es/last";
  export default last;
}

declare module "lodash-es/memoize.js" {
  import memoize from "lodash-es/memoize";
  export default memoize;
}

declare module "lodash-es/sumBy.js" {
  import sumBy from "lodash-es/sumBy";
  export default sumBy;
}

declare module "lodash-es/uniqBy.js" {
  import uniqBy from "lodash-es/uniqBy";
  export default uniqBy;
}

declare module "lodash-es/omit.js" {
  import omit from "lodash-es/omit";
  export default omit;
}

declare module "lodash-es/reject.js" {
  import reject from "lodash-es/reject";
  export default reject;
}

declare module "lodash-es/isObject.js" {
  import isObject from "lodash-es/isObject";
  export default isObject;
}

declare module "lodash-es/isEqual.js" {
  import isEqual from "lodash-es/isEqual";
  export default isEqual;
}

declare module "lodash-es/cloneDeep.js" {
  import cloneDeep from "lodash-es/cloneDeep";
  export default cloneDeep;
}

declare module "lodash-es/groupBy.js" {
  import groupBy from "lodash-es/groupBy";
  export default groupBy;
}

declare module "lodash-es/debounce.js" {
  import debounce from "lodash-es/debounce";
  export default debounce;
}

declare module "lodash-es/throttle.js" {
  import throttle from "lodash-es/throttle";
  export default throttle;
}

declare module "lodash-es/chunk.js" {
  import chunk from "lodash-es/chunk";
  export default chunk;
}

declare module "lodash-es/flatten.js" {
  import flatten from "lodash-es/flatten";
  export default flatten;
}

declare module "lodash-es/flatMap.js" {
  import flatMap from "lodash-es/flatMap";
  export default flatMap;
}

declare module "lodash-es/keyBy.js" {
  import keyBy from "lodash-es/keyBy";
  export default keyBy;
}

declare module "lodash-es/sortBy.js" {
  import sortBy from "lodash-es/sortBy";
  export default sortBy;
}

declare module "lodash-es/orderBy.js" {
  import orderBy from "lodash-es/orderBy";
  export default orderBy;
}

declare module "lodash-es/get.js" {
  import get from "lodash-es/get";
  export default get;
}

declare module "lodash-es/set.js" {
  import set from "lodash-es/set";
  export default set;
}

declare module "lodash-es/merge.js" {
  import merge from "lodash-es/merge";
  export default merge;
}

declare module "lodash-es/pick.js" {
  import pick from "lodash-es/pick";
  export default pick;
}

declare module "lodash-es/uniq.js" {
  import uniq from "lodash-es/uniq";
  export default uniq;
}

declare module "lodash-es/difference.js" {
  import difference from "lodash-es/difference";
  export default difference;
}

declare module "lodash-es/intersection.js" {
  import intersection from "lodash-es/intersection";
  export default intersection;
}

declare module "lodash-es/mapValues.js" {
  import mapValues from "lodash-es/mapValues";
  export default mapValues;
}

declare module "lodash-es/isEmpty.js" {
  import isEmpty from "lodash-es/isEmpty";
  export default isEmpty;
}

declare module "lodash-es/compact.js" {
  import compact from "lodash-es/compact";
  export default compact;
}

declare module "lodash-es/fromPairs.js" {
  import fromPairs from "lodash-es/fromPairs";
  export default fromPairs;
}

declare module "lodash-es/toPairs.js" {
  import toPairs from "lodash-es/toPairs";
  export default toPairs;
}

declare module "lodash-es/values.js" {
  import values from "lodash-es/values";
  export default values;
}

declare module "lodash-es/keys.js" {
  import keys from "lodash-es/keys";
  export default keys;
}

declare module "lodash-es/entries.js" {
  import entries from "lodash-es/entries";
  export default entries;
}

declare module "lodash-es/zip.js" {
  import zip from "lodash-es/zip";
  export default zip;
}

declare module "lodash-es/first.js" {
  import first from "lodash-es/first";
  export default first;
}

declare module "lodash-es/head.js" {
  import head from "lodash-es/head";
  export default head;
}

declare module "lodash-es/tail.js" {
  import tail from "lodash-es/tail";
  export default tail;
}

declare module "lodash-es/take.js" {
  import take from "lodash-es/take";
  export default take;
}

declare module "lodash-es/drop.js" {
  import drop from "lodash-es/drop";
  export default drop;
}

declare module "lodash-es/slice.js" {
  import slice from "lodash-es/slice";
  export default slice;
}

declare module "lodash-es/range.js" {
  import range from "lodash-es/range";
  export default range;
}

declare module "lodash-es/times.js" {
  import times from "lodash-es/times";
  export default times;
}

declare module "lodash-es/round.js" {
  import round from "lodash-es/round";
  export default round;
}

declare module "lodash-es/max.js" {
  import max from "lodash-es/max";
  export default max;
}

declare module "lodash-es/min.js" {
  import min from "lodash-es/min";
  export default min;
}

declare module "lodash-es/sum.js" {
  import sum from "lodash-es/sum";
  export default sum;
}

declare module "lodash-es/meanBy.js" {
  import meanBy from "lodash-es/meanBy";
  export default meanBy;
}

declare module "lodash-es/maxBy.js" {
  import maxBy from "lodash-es/maxBy";
  export default maxBy;
}

declare module "lodash-es/minBy.js" {
  import minBy from "lodash-es/minBy";
  export default minBy;
}

declare module "lodash-es/capitalize.js" {
  import capitalize from "lodash-es/capitalize";
  export default capitalize;
}

declare module "lodash-es/camelCase.js" {
  import camelCase from "lodash-es/camelCase";
  export default camelCase;
}

declare module "lodash-es/kebabCase.js" {
  import kebabCase from "lodash-es/kebabCase";
  export default kebabCase;
}

declare module "lodash-es/snakeCase.js" {
  import snakeCase from "lodash-es/snakeCase";
  export default snakeCase;
}

declare module "lodash-es/startCase.js" {
  import startCase from "lodash-es/startCase";
  export default startCase;
}

declare module "lodash-es/trimEnd.js" {
  import trimEnd from "lodash-es/trimEnd";
  export default trimEnd;
}

declare module "lodash-es/trimStart.js" {
  import trimStart from "lodash-es/trimStart";
  export default trimStart;
}

declare module "lodash-es/trim.js" {
  import trim from "lodash-es/trim";
  export default trim;
}

declare module "lodash-es/startsWith.js" {
  import startsWith from "lodash-es/startsWith";
  export default startsWith;
}

declare module "lodash-es/endsWith.js" {
  import endsWith from "lodash-es/endsWith";
  export default endsWith;
}

declare module "lodash-es/repeat.js" {
  import repeat from "lodash-es/repeat";
  export default repeat;
}

declare module "lodash-es/pad.js" {
  import pad from "lodash-es/pad";
  export default pad;
}

declare module "lodash-es/padEnd.js" {
  import padEnd from "lodash-es/padEnd";
  export default padEnd;
}

declare module "lodash-es/padStart.js" {
  import padStart from "lodash-es/padStart";
  export default padStart;
}

declare module "lodash-es/truncate.js" {
  import truncate from "lodash-es/truncate";
  export default truncate;
}

declare module "lodash-es/template.js" {
  import template from "lodash-es/template";
  export default template;
}

declare module "lodash-es/escape.js" {
  import escape from "lodash-es/escape";
  export default escape;
}

declare module "lodash-es/unescape.js" {
  import unescape from "lodash-es/unescape";
  export default unescape;
}

declare module "lodash-es/each.js" {
  import each from "lodash-es/each";
  export default each;
}

declare module "lodash-es/map.js" {
  import map from "lodash-es/map";
  export default map;
}

declare module "lodash-es/filter.js" {
  import filter from "lodash-es/filter";
  export default filter;
}

declare module "lodash-es/find.js" {
  import find from "lodash-es/find";
  export default find;
}

declare module "lodash-es/findIndex.js" {
  import findIndex from "lodash-es/findIndex";
  export default findIndex;
}

declare module "lodash-es/reduce.js" {
  import reduce from "lodash-es/reduce";
  export default reduce;
}

declare module "lodash-es/some.js" {
  import some from "lodash-es/some";
  export default some;
}

declare module "lodash-es/every.js" {
  import every from "lodash-es/every";
  export default every;
}

declare module "lodash-es/includes.js" {
  import includes from "lodash-es/includes";
  export default includes;
}

declare module "lodash-es/indexOf.js" {
  import indexOf from "lodash-es/indexOf";
  export default indexOf;
}

declare module "lodash-es/without.js" {
  import without from "lodash-es/without";
  export default without;
}

declare module "lodash-es/pull.js" {
  import pull from "lodash-es/pull";
  export default pull;
}

declare module "lodash-es/pullAt.js" {
  import pullAt from "lodash-es/pullAt";
  export default pullAt;
}

declare module "lodash-es/fill.js" {
  import fill from "lodash-es/fill";
  export default fill;
}

declare module "lodash-es/concat.js" {
  import concat from "lodash-es/concat";
  export default concat;
}

declare module "lodash-es/union.js" {
  import union from "lodash-es/union";
  export default union;
}

declare module "lodash-es/shuffle.js" {
  import shuffle from "lodash-es/shuffle";
  export default shuffle;
}

declare module "lodash-es/sample.js" {
  import sample from "lodash-es/sample";
  export default sample;
}

declare module "lodash-es/sampleSize.js" {
  import sampleSize from "lodash-es/sampleSize";
  export default sampleSize;
}

declare module "lodash-es/countBy.js" {
  import countBy from "lodash-es/countBy";
  export default countBy;
}

declare module "lodash-es/zipObject.js" {
  import zipObject from "lodash-es/zipObject";
  export default zipObject;
}

declare module "lodash-es/invert.js" {
  import invert from "lodash-es/invert";
  export default invert;
}

declare module "lodash-es/assign.js" {
  import assign from "lodash-es/assign";
  export default assign;
}

declare module "lodash-es/defaults.js" {
  import defaults from "lodash-es/defaults";
  export default defaults;
}

declare module "lodash-es/defaultsDeep.js" {
  import defaultsDeep from "lodash-es/defaultsDeep";
  export default defaultsDeep;
}

declare module "lodash-es/has.js" {
  import has from "lodash-es/has";
  export default has;
}

declare module "lodash-es/hasIn.js" {
  import hasIn from "lodash-es/hasIn";
  export default hasIn;
}

declare module "lodash-es/at.js" {
  import at from "lodash-es/at";
  export default at;
}

declare module "lodash-es/noop.js" {
  import noop from "lodash-es/noop";
  export default noop;
}

declare module "lodash-es/identity.js" {
  import identity from "lodash-es/identity";
  export default identity;
}

declare module "lodash-es/constant.js" {
  import constant from "lodash-es/constant";
  export default constant;
}

declare module "lodash-es/once.js" {
  import once from "lodash-es/once";
  export default once;
}

declare module "lodash-es/before.js" {
  import before from "lodash-es/before";
  export default before;
}

declare module "lodash-es/after.js" {
  import after from "lodash-es/after";
  export default after;
}

declare module "lodash-es/partial.js" {
  import partial from "lodash-es/partial";
  export default partial;
}

declare module "lodash-es/curry.js" {
  import curry from "lodash-es/curry";
  export default curry;
}

declare module "lodash-es/bind.js" {
  import bind from "lodash-es/bind";
  export default bind;
}

declare module "lodash-es/flow.js" {
  import flow from "lodash-es/flow";
  export default flow;
}

declare module "lodash-es/compose.js" {
  import compose from "lodash-es/compose";
  export default compose;
}

declare module "lodash-es/clamp.js" {
  import clamp from "lodash-es/clamp";
  export default clamp;
}

declare module "lodash-es/inRange.js" {
  import inRange from "lodash-es/inRange";
  export default inRange;
}

declare module "lodash-es/random.js" {
  import random from "lodash-es/random";
  export default random;
}

declare module "lodash-es/uniqueId.js" {
  import uniqueId from "lodash-es/uniqueId";
  export default uniqueId;
}

// ============================================================================
// React compiler runtime module
// ============================================================================

declare module "react/compiler-runtime" {
  export const c: (size: number) => unknown[];
  export const useMemoCache: (size: number) => unknown[];
}

// ============================================================================
// React global namespace (react-jsx transform)
// When using the react-jsx transform, React doesn't need to be imported for JSX
// but code that explicitly uses React.ReactNode etc. still needs the namespace.
// ============================================================================

declare global {
  // MACRO is injected at build time by the Bun bundler.
  // Redeclared here inside global{} to ensure it is globally visible
  // even when this file has module-scoped imports elsewhere.
  const MACRO: {
    VERSION: string;
    BUILD_TIME: string;
    PACKAGE_URL: string;
    BUILD_ID?: string;
    BUILD_PLATFORM?: string;
  };

  namespace React {
    type ReactNode = import("react").ReactNode;
    type ReactElement = import("react").ReactElement;
    type FC<P = Record<string, unknown>> = import("react").FC<P>;
    type ComponentType<P = Record<string, unknown>> = import("react").ComponentType<P>;
    type CSSProperties = import("react").CSSProperties;
    type MutableRefObject<T> = import("react").MutableRefObject<T>;
    type RefObject<T> = import("react").RefObject<T>;
    type Ref<T> = import("react").Ref<T>;
    type MouseEvent<T = Element> = import("react").MouseEvent<T>;
    type KeyboardEvent<T = Element> = import("react").KeyboardEvent<T>;
    type ChangeEvent<T = Element> = import("react").ChangeEvent<T>;
    type FormEvent<T = Element> = import("react").FormEvent<T>;
    type FocusEvent<T = Element> = import("react").FocusEvent<T>;
    type ReactPortal = import("react").ReactPortal;
    type PropsWithChildren<P = unknown> = import("react").PropsWithChildren<P>;
    type PropsWithRef<P> = import("react").PropsWithRef<P>;
    type Dispatch<A> = import("react").Dispatch<A>;
    type SetStateAction<S> = import("react").SetStateAction<S>;
    type ReducerAction<R extends import("react").Reducer<unknown, unknown>> =
      import("react").ReducerAction<R>;
    type Context<T> = import("react").Context<T>;
    type Provider<T> = import("react").Provider<T>;
    type Consumer<T> = import("react").Consumer<T>;
    type LazyExoticComponent<T extends import("react").ComponentType<unknown>> =
      import("react").LazyExoticComponent<T>;
    type ErrorInfo = import("react").ErrorInfo;
    type HTMLAttributes<T> = import("react").HTMLAttributes<T>;
    type ButtonHTMLAttributes<T> = import("react").ButtonHTMLAttributes<T>;
    type InputHTMLAttributes<T> = import("react").InputHTMLAttributes<T>;
    type TextareaHTMLAttributes<T> = import("react").TextareaHTMLAttributes<T>;
    type SelectHTMLAttributes<T> = import("react").SelectHTMLAttributes<T>;
    type ImgHTMLAttributes<T> = import("react").ImgHTMLAttributes<T>;
    type AnchorHTMLAttributes<T> = import("react").AnchorHTMLAttributes<T>;
    type SVGAttributes<T> = import("react").SVGAttributes<T>;
    type DragEvent<T> = import("react").DragEvent<T>;
    type ClipboardEvent<T> = import("react").ClipboardEvent<T>;
    type WheelEvent<T> = import("react").WheelEvent<T>;
    type TouchEvent<T> = import("react").TouchEvent<T>;
    type AnimationEvent<T> = import("react").AnimationEvent<T>;
    type TransitionEvent<T> = import("react").TransitionEvent<T>;
    type SyntheticEvent<T = Element> = import("react").SyntheticEvent<T>;
    type EventHandler<E extends import("react").SyntheticEvent<unknown>> =
      import("react").EventHandler<E>;
    type ElementType<P = unknown> = import("react").ElementType<P>;
  }
}

// ============================================================================
// @anthropic-ai/lada-agent-sdk
// ============================================================================

declare module "@anthropic-ai/lada-agent-sdk" {
  export * from "src/entrypoints/agentSdkTypes.js";
}
