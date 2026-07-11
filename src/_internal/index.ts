// 内部共享逻辑聚合。此目录不对外 export，也不在 package.json exports 中暴露。
export { default as isPlainObject } from './isPlainObject';
export { default as isIndex } from './isIndex';
export { default as isArguments } from './isArguments';
export { default as baseClone } from './baseClone';
export type { CloneCustomizer, BaseCloneOptions } from './baseClone';
export { default as baseIsEqual } from './baseIsEqual';
export type { EqualCustomizer, BaseIsEqualOptions } from './baseIsEqual';
export { default as baseIsMatch } from './baseIsMatch';
export type { MatchCustomizer, BaseIsMatchOptions } from './baseIsMatch';
export { default as toPath } from './toPath';
