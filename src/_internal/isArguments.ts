const hasOwnProperty = Object.prototype.hasOwnProperty;
const propertyIsEnumerable = Object.prototype.propertyIsEnumerable;

function isObjectLike(value: unknown): boolean {
  return typeof value === 'object' && value !== null;
}

function isArgumentsByTag(value: unknown): boolean {
  return Object.prototype.toString.call(value) === '[object Arguments]';
}

function isArgumentsByShape(value: unknown): boolean {
  return (
    isObjectLike(value) &&
    hasOwnProperty.call(value, 'callee') &&
    !propertyIsEnumerable.call(value, 'callee')
  );
}

const detectArguments = isArgumentsByTag(
  (function (): unknown {
    // 特征检测须使用 arguments 对象，不能用 rest 参数替代
    // eslint-disable-next-line prefer-rest-params
    return arguments;
  })(),
)
  ? isArgumentsByTag
  : isArgumentsByShape;

/**
 * 判断 value 是否为 `arguments` 对象。
 *
 * @internal
 */
export default function isArguments(value: unknown): boolean {
  return detectArguments(value);
}
