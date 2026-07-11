import validateFieldRule from '../_internal/validateFieldRule';
import toPath from '../_internal/toPath';
import type { FieldRule, ValidatorContext } from '../_internal/validateFieldRule';

export type { FieldRule, FieldRuleType, ValidatorContext, ValidatorReturn } from '../_internal/validateFieldRule';
export type { FieldRule as ValidateFieldRule };

export type ValidateRules = Record<string, FieldRule | FieldRule[]>;

export interface ValidateOptions {
  /** 仅校验指定 fields path，默认校验 rules 中的全部 key */
  fields?: string[];
}

export interface ValidateResult {
  valid: boolean;
  errors: Record<string, string[]>;
  firstError?: { field: string; message: string };
}

interface FieldCell {
  field: string;
  messages: string[];
  promises: Promise<void>[];
}

function getValueByPath(object: unknown, path: string | ReadonlyArray<string | number>): unknown {
  const keys = toPath(path);
  let current: unknown = object;
  for (const key of keys) {
    if (current == null) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

function normalizeRules(rule: FieldRule | FieldRule[]): FieldRule[] {
  return Array.isArray(rule) ? rule : [rule];
}

function buildResult(fieldErrors: Record<string, string[]>): ValidateResult {
  const errorFields = Object.keys(fieldErrors);
  if (errorFields.length === 0) {
    return { valid: true, errors: {} };
  }
  const field = errorFields[0]!;
  return {
    valid: false,
    errors: fieldErrors,
    firstError: { field, message: fieldErrors[field]![0]! },
  };
}

function collectFieldErrors(cells: FieldCell[]): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  for (const cell of cells) {
    if (cell.messages.length > 0) {
      fieldErrors[cell.field] = cell.messages;
    }
  }
  return fieldErrors;
}

/**
 * 按规则对象校验表单/数据对象。rules 的 key 为字段路径（与 `get` 相同的路径写法），
 * value 为单条规则或规则数组。自定义 `validator` 返回 `true` / `void` 表示通过，
 * 返回 `false` 或非空字符串表示失败。
 *
 * @param values - 待校验的数据对象
 * @param rules - 字段路径到规则的映射
 * @param options - 可选配置
 * @returns 校验结果；存在异步 validator 时返回 Promise
 *
 * @example
 * ```ts
 * validateFields(
 *   { user: { name: '' }, password: 'abc', confirmPassword: '456' },
 *   {
 *     'user.name': { required: true, message: '请输入姓名' },
 *     confirmPassword: {
 *       validator: ({ value, values }) => {
 *         if (value !== values.password) return '两次密码不一致';
 *       },
 *     },
 *   },
 * );
 * // => { valid: false, errors: { 'user.name': ['请输入姓名'], ... } }
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function validateFields(
  values: Record<string, unknown> | null | undefined,
  rules: ValidateRules,
  options?: ValidateOptions,
): ValidateResult | Promise<ValidateResult> {
  const data = values ?? {};
  const fields = options?.fields ?? Object.keys(rules);
  const cells: FieldCell[] = [];

  for (const field of fields) {
    const fieldRules = rules[field];
    if (!fieldRules) {
      continue;
    }

    const value = getValueByPath(data, field);
    const cell: FieldCell = { field, messages: [], promises: [] };

    for (const rule of normalizeRules(fieldRules)) {
      const ctx: ValidatorContext = { value, values: data, field, rule };
      const outcome = validateFieldRule(ctx);

      if (outcome instanceof Promise) {
        cell.promises.push(
          outcome.then((error) => {
            if (error) {
              cell.messages.push(error);
            }
          }),
        );
      } else if (outcome) {
        cell.messages.push(outcome);
      }
    }

    cells.push(cell);
  }

  const asyncTasks = cells.flatMap((cell) => cell.promises);
  if (asyncTasks.length > 0) {
    return Promise.all(asyncTasks).then(() => buildResult(collectFieldErrors(cells)));
  }

  return buildResult(collectFieldErrors(cells));
}
