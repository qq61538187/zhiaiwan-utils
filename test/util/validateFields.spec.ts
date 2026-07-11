import validateFields from '../../src/util/validateFields';

describe('util/validateFields', () => {
  it('全部通过时 valid 为 true', () => {
    const result = validateFields(
      { name: '张三', age: 20 },
      {
        name: { required: true, min: 2, max: 10 },
        age: { type: 'integer', min: 18 },
      },
    );

    expect(result).toEqual({ valid: true, errors: {} });
  });

  it('required 失败', () => {
    const result = validateFields(
      { name: '' },
      { name: { required: true, message: '请输入姓名' } },
    );

    expect(result).toEqual({
      valid: false,
      errors: { name: ['请输入姓名'] },
      firstError: { field: 'name', message: '请输入姓名' },
    });
  });

  it('支持嵌套 path', () => {
    const result = validateFields(
      { user: { name: '' } },
      { 'user.name': { required: true, message: '请输入姓名' } },
    );

    expect(result).toEqual({
      valid: false,
      errors: { 'user.name': ['请输入姓名'] },
      firstError: { field: 'user.name', message: '请输入姓名' },
    });
  });

  it('validator 返回非空 string 作为错误', () => {
    const result = validateFields(
      { password: 'abc', confirmPassword: 'xyz' },
      {
        confirmPassword: {
          validator: ({ value, values }) => {
            if (value !== values.password) {
              return '两次密码不一致';
            }
          },
        },
      },
    );

    expect(result).toEqual({
      valid: false,
      errors: { confirmPassword: ['两次密码不一致'] },
      firstError: { field: 'confirmPassword', message: '两次密码不一致' },
    });
  });

  it('validator 返回 false 时使用 message', () => {
    const result = validateFields(
      { username: 'admin' },
      {
        username: {
          validator: () => false,
          message: '用户名不可用',
        },
      },
    );

    expect(result).toEqual({
      valid: false,
      errors: { username: ['用户名不可用'] },
      firstError: { field: 'username', message: '用户名不可用' },
    });
  });

  it('规则数组收集多条错误', () => {
    const result = validateFields(
      { phone: '123' },
      {
        phone: [
          { required: true, message: '请输入手机号' },
          { pattern: /^1\d{10}$/, message: '格式不正确' },
        ],
      },
    );

    expect(result).toEqual({
      valid: false,
      errors: { phone: ['格式不正确'] },
      firstError: { field: 'phone', message: '格式不正确' },
    });
  });

  it('非 required 且空值时跳过 type/pattern', () => {
    const result = validateFields(
      { email: '' },
      { email: { type: 'email', message: '邮箱格式不正确' } },
    );

    expect(result).toEqual({ valid: true, errors: {} });
  });

  it('type email 校验', () => {
    const result = validateFields(
      { email: 'bad' },
      { email: { required: true, type: 'email', message: '邮箱格式不正确' } },
    );

    expect(result).toEqual({
      valid: false,
      errors: { email: ['邮箱格式不正确'] },
      firstError: { field: 'email', message: '邮箱格式不正确' },
    });
  });

  it('options.fields 仅校验指定字段', () => {
    const result = validateFields(
      { name: '', age: 10 },
      {
        name: { required: true, message: '请输入姓名' },
        age: { type: 'integer', min: 18, message: '须年满 18 岁' },
      },
      { fields: ['age'] },
    );

    expect(result).toEqual({
      valid: false,
      errors: { age: ['须年满 18 岁'] },
      firstError: { field: 'age', message: '须年满 18 岁' },
    });
  });

  it('values 为 null 时按空对象处理', () => {
    const result = validateFields(null, {
      name: { required: true, message: '请输入姓名' },
    });

    expect(result).toEqual({
      valid: false,
      errors: { name: ['请输入姓名'] },
      firstError: { field: 'name', message: '请输入姓名' },
    });
  });

  it('异步 validator 返回 Promise', async () => {
    const result = validateFields(
      { email: 'taken@example.com' },
      {
        email: {
          async validator({ value }) {
            await new Promise((resolve) => {
              setTimeout(resolve, 10);
            });
            if (value === 'taken@example.com') {
              return '邮箱已被注册';
            }
          },
        },
      },
    );

    expect(result).toBeInstanceOf(Promise);
    await expect(result).resolves.toEqual({
      valid: false,
      errors: { email: ['邮箱已被注册'] },
      firstError: { field: 'email', message: '邮箱已被注册' },
    });
  });
});
