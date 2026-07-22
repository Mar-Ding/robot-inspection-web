"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { validateLoginCredentials } from "../../lib/login-auth";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = validateLoginCredentials(username, password);
    setMessage(result.message);
    setIsError(!result.ok);

    if (result.ok) {
      router.push("/inspection");
    }
  }

  return (
    <main className="shell">
      <section className="panel" style={{ maxWidth: 480, margin: "4rem auto", padding: "2rem" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <p className="eyebrow">CampusGuard</p>
          <h1 style={{ margin: "0.25rem 0", fontSize: "1.8rem" }}>登录系统</h1>
          <p style={{ color: "#64748b", margin: 0 }}>请输入管理员账号与密码，登录后进入机器人巡检详情页。</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>用户名</span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="请输入用户名"
              style={{ padding: "0.75rem", borderRadius: "0.75rem", border: "1px solid #cbd5e1" }}
            />
          </label>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span>密码</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码"
              style={{ padding: "0.75rem", borderRadius: "0.75rem", border: "1px solid #cbd5e1" }}
            />
          </label>

          <button type="submit" className="button-primary" style={{ justifyContent: "center" }}>
            登录
          </button>
        </form>

        {message ? (
          <p
            style={{
              marginTop: "1rem",
              padding: "0.75rem 1rem",
              borderRadius: "0.75rem",
              background: isError ? "#fef2f2" : "#ecfdf3",
              color: isError ? "#b91c1c" : "#166534",
            }}
          >
            {message}
          </p>
        ) : null}
      </section>
    </main>
  );
}
