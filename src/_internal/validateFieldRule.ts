import isArray from '../verify/isArray';
import isBoolean from '../verify/isBoolean';
import isDate from '../verify/isDate';
import isInteger from '../verify/isInteger';
import isNumber from '../verify/isNumber';
import isPlainObject from './isPlainObject';
import isString from '../verify/isString';
import isEmptyValue from './isEmptyValue';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^(https?:\/\/|ftp:\/\/)/i;

export type FieldRuleType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'integer'
  | 'array'
  | 'object'
  | 'email'
  | 'url'
  | 'date';

export interface FieldRule {
  required?: boolean;
  type?: FieldRuleType;
  pattern?: RegExp;
  min?: number;
  max?: number;
  len?: number;
  enum?: readonly unknown[];
  message?: string | ((value: unknown, rule: FieldRule) => string);
  validator?: (ctx: ValidatorContext) => ValidatorReturn;
}

export interface ValidatorContext {
  value: unknown;
  values: Record<string, unknown>;
  field: string;
  rule: FieldRule;
}

export type ValidatorReturn =
  | boolean
  | string
  | void
  | Promise<boolean | string | void>;

export type FieldRuleResult = string | null | Promise<string | null>;

function resolveMessage(value: unknown, rule: FieldRule, fallback: string): string {
  if (typeof rule.message === 'function') {
    return rule.message(value, rule);
  }
  return rule.message ?? fallback;
}

function checkType(value: unknown, type: FieldRuleType): boolean {
  switch (type) {
    case 'string':
      return isString(value);
    case 'number':
      return isNumber(value);
    case 'boolean':
      return isBoolean(value);
    case 'integer':
      return isInteger(value);
    case 'array':
      return isArray(value);
    case 'object':
      return isPlainObject(value);
    case 'email':
      return isString(value) && EMAIL_PATTERN.test(value);
    case 'url':
      return isString(value) && URL_PATTERN.test(value);
    case 'date':
      return isDate(value);
    default:
      return true;
  }
}

function checkLenMinMax(value: unknown, rule: FieldRule): string | null {
  const { len, min, max, type } = rule;
  if (len == null && min == null && max == null) {
    return null;
  }

  let size: number;
  let numericValue: number | null = null;

  if (type === 'number' || type === 'integer' || (type == null && isNumber(value))) {
    if (!isNumber(value)) {
      return null;
    }
    numericValue = value;
    size = value;
  } else if (isString(value) || isArray(value)) {
    size = value.length;
  } else {
    return null;
  }

  if (len != null && size !== len) {
    return resolveMessage(value, rule, `长度须为 ${len}`);
  }
  if (min != null) {
    const actual = numericValue ?? size;
    if (actual < min) {
      return resolveMessage(value, rule, `不能小于 ${min}`);
    }
  }
  if (max != null) {
    const actual = numericValue ?? size;
    if (actual > max) {
      return resolveMessage(value, rule, `不能大于 ${max}`);
    }
  }
  return null;
}

function resolveValidatorResult(
  value: unknown,
  rule: FieldRule,
  result: boolean | string | void,
): string | null {
  if (result === true || result === undefined || result === '') {
    return null;
  }
  if (typeof result === 'string') {
    return result;
  }
  if (result === false) {
    return resolveMessage(value, rule, '校验失败');
  }
  return null;
}

function runValidator(ctx: ValidatorContext, rule: FieldRule): FieldRuleResult {
  const raw = rule.validator!(ctx);
  if (raw instanceof Promise) {
    return raw.then((result) => resolveValidatorResult(ctx.value, rule, result));
  }
  return resolveValidatorResult(ctx.value, rule, raw);
}

/**
 * 执行单条字段规则，失败时返回错误文案，通过时返回 null。
 *
 * @internal
 */
export default function validateFieldRule(ctx: ValidatorContext): FieldRuleResult {
  const { value, rule } = ctx;
  const empty = isEmptyValue(value);

  if (rule.required && empty) {
    return resolveMessage(value, rule, '该字段必填');
  }

  if (!rule.required && empty) {
    if (rule.validator) {
      return runValidator(ctx, rule);
    }
    return null;
  }

  if (rule.type && !checkType(value, rule.type)) {
    return resolveMessage(value, rule, `类型应为 ${rule.type}`);
  }

  if (rule.enum && !rule.enum.includes(value)) {
    return resolveMessage(value, rule, '值不在允许的范围内');
  }

  const lenError = checkLenMinMax(value, rule);
  if (lenError) {
    return lenError;
  }

  if (rule.pattern && !rule.pattern.test(String(value))) {
    return resolveMessage(value, rule, '格式不正确');
  }

  if (rule.validator) {
    return runValidator(ctx, rule);
  }

  return null;
}
