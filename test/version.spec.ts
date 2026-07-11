import { version } from '../src';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const pkg = require('../package.json');

describe('version', () => {
  it('导出为非空字符串', () => {
    expect(typeof version).toBe('string');
    expect(version.length).toBeGreaterThan(0);
  });

  it('与 package.json 版本保持一致', () => {
    expect(version).toBe(pkg.version);
  });
});
