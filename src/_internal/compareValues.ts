/**
 * 升序比较两个值，语义对齐 Lodash compareAscending。
 *
 * @internal
 */
export function compareAsc(value: unknown, other: unknown): number {
  if (value === other) {
    return 0;
  }

  const valueIsNaN = typeof value === 'number' && Number.isNaN(value);
  const otherIsNaN = typeof other === 'number' && Number.isNaN(other);
  if (valueIsNaN && otherIsNaN) {
    return 0;
  }

  if (value == null) {
    return -1;
  }
  if (other == null) {
    return 1;
  }

  if (valueIsNaN) {
    return 1;
  }
  if (otherIsNaN) {
    return -1;
  }

  if (typeof value === 'string' && typeof other === 'string') {
    return value.localeCompare(other);
  }

  if (value < other) {
    return -1;
  }
  if (value > other) {
    return 1;
  }

  return String(value).localeCompare(String(other));
}

/**
 * 降序比较两个值，语义对齐 Lodash compareDescending。
 *
 * @internal
 */
export function compareDesc(value: unknown, other: unknown): number {
  return compareAsc(other, value);
}
