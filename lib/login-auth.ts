export type LoginValidationResult = {
  ok: boolean;
  message: string;
};

export function validateLoginCredentials(username: string, password: string): LoginValidationResult {
  const trimmedUsername = username.trim();
  const trimmedPassword = password.trim();

  if (!trimmedUsername || !trimmedPassword) {
    return { ok: false, message: '请输入用户名和密码' };
  }

  if (trimmedUsername === 'admin' && trimmedPassword === 'admin123') {
    return { ok: true, message: '登录成功' };
  }

  return { ok: false, message: '用户名或密码不正确' };
}
