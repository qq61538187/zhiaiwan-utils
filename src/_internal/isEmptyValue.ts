/**
 * 表单校验用的「空值」判定：null、undefined、空字符串。
 *
 * @internal
 */
export default function isEmptyValue(value: unknown): boolean {
  return value === null || value === undefined || value === '';
}
