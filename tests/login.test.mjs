import test from 'node:test';
import assert from 'node:assert/strict';
import { validateLoginCredentials } from '../lib/login-auth.ts';

test('accepts the expected administrator credentials', () => {
  const result = validateLoginCredentials('admin', 'admin123');
  assert.equal(result.ok, true);
  assert.equal(result.message, '登录成功');
});

test('rejects empty credentials', () => {
  const result = validateLoginCredentials('', '');
  assert.equal(result.ok, false);
  assert.equal(result.message, '请输入用户名和密码');
});

test('rejects wrong password', () => {
  const result = validateLoginCredentials('admin', 'wrong');
  assert.equal(result.ok, false);
  assert.equal(result.message, '用户名或密码不正确');
});
