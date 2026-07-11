/**
 * 将 path 转为键数组，支持 `'a.b[0].c'` 与数组路径。
 *
 * @param value - 属性路径
 * @returns 键数组
 *
 * @example
 * ```ts
 * toPath('a.b[0].c');
 * // => ['a', 'b', '0', 'c']
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export { default } from '../_internal/toPath';
