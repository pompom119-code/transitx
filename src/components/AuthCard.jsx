import { useState } from "react";
import { sendPasswordResetEmail, signInWithEmail, signInWithGoogle, signUpWithEmail } from "../services/auth.js";

export default function AuthCard({ notify, onAuth }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);

    try {
      const session = await signInWithEmail({
        email: form.get("email"),
        password: form.get("password"),
      });
      notify?.("已登入 TransitX");
      onAuth?.(session);
    } catch (error) {
      notify?.(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSignUp(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);

    try {
      const result = await signUpWithEmail({
        name: form.get("name"),
        email: form.get("email"),
        password: form.get("password"),
      });
      notify?.("帳號已建立");
      if (result?.access_token) onAuth?.(result);
    } catch (error) {
      notify?.(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword(event) {
    const form = event.currentTarget.form;
    const email = new FormData(form).get("email");

    if (!email) {
      notify?.("請先輸入 Email");
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(email);
      notify?.("重設密碼信已寄出");
    } catch (error) {
      notify?.(error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleSocialLogin(provider) {
    if (provider === "google") {
      try {
        signInWithGoogle();
      } catch (error) {
        notify?.(error.message);
      }
      return;
    }

    notify?.("此登入方式開發中");
  }

  return (
    <div className="form-container">
      <input
        id="switch"
        type="checkbox"
        checked={isSignUp}
        onChange={(event) => setIsSignUp(event.target.checked)}
      />

      <div className="sign-up-container">
        <form className="sign-up-form" onSubmit={handleSignUp}>
          <h2 className="form-title">建立帳號</h2>

          <label htmlFor="signup-name">Name</label>
          <input id="signup-name" name="name" autoComplete="name" placeholder="你的名字" type="text" />

          <label htmlFor="signup-email">Email</label>
          <input id="signup-email" name="email" autoComplete="email" placeholder="you@transitx.app" type="email" required />

          <label htmlFor="signup-password">Password</label>
          <input id="signup-password" name="password" autoComplete="new-password" placeholder="至少 8 個字元" type="password" required />

          <button type="submit" disabled={loading}>{loading ? "處理中..." : "建立帳號"}</button>
          <label className="switch-label" htmlFor="switch">
            切換到登入
          </label>
        </form>
      </div>

      <div className="log-in-container">
        <form className="log-in-form" onSubmit={handleLogin}>
          <h2 className="form-title">登入</h2>

          <label htmlFor="login-email">Email</label>
          <input id="login-email" name="email" autoComplete="email" placeholder="you@transitx.app" type="email" required />

          <label htmlFor="login-password">Password</label>
          <input id="login-password" name="password" autoComplete="current-password" placeholder="輸入密碼" type="password" required />

          <button className="forgot-pwd" type="button" onClick={handleForgotPassword} disabled={loading}>
            忘記密碼
          </button>

          <button type="submit" disabled={loading}>{loading ? "處理中..." : "登入"}</button>

          <div className="social-message">
            <span className="line" />
            <span className="message">或使用其他方式登入</span>
            <span className="line" />
          </div>

          <div className="social-icons" aria-label="其他登入方式">
            <button
              className="icon instagram-icon"
              type="button"
              aria-label="Instagram 登入"
              onClick={() => handleSocialLogin("instagram")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="5" y="5" width="14" height="14" rx="4" />
                <circle cx="12" cy="12" r="3.4" />
                <circle cx="16.7" cy="7.3" r="1" />
              </svg>
            </button>
            <button
              className="icon google-icon"
              type="button"
              aria-label="Google 登入"
              onClick={() => handleSocialLogin("google")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285f4" d="M21.6 12.23c0-.74-.07-1.46-.19-2.14H12v4.05h5.38a4.6 4.6 0 0 1-1.99 3.02v2.51h3.23c1.89-1.74 2.98-4.3 2.98-7.44Z" />
                <path fill="#34a853" d="M12 22c2.7 0 4.96-.89 6.62-2.42l-3.23-2.51c-.9.6-2.04.95-3.39.95-2.6 0-4.8-1.76-5.59-4.12H3.08v2.59A9.99 9.99 0 0 0 12 22Z" />
                <path fill="#fbbc05" d="M6.41 13.9A6 6 0 0 1 6.09 12c0-.66.11-1.3.32-1.9V7.51H3.08A9.99 9.99 0 0 0 2 12c0 1.61.39 3.13 1.08 4.49l3.33-2.59Z" />
                <path fill="#ea4335" d="M12 5.98c1.47 0 2.79.51 3.83 1.5l2.86-2.86C16.95 3 14.7 2 12 2a9.99 9.99 0 0 0-8.92 5.51l3.33 2.59C7.2 7.74 9.4 5.98 12 5.98Z" />
              </svg>
            </button>
            <button
              className="icon x-icon"
              type="button"
              aria-label="X 登入"
              onClick={() => handleSocialLogin("x")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16.88 4h2.82l-6.16 7.04L20.78 20h-5.67l-4.44-5.8L5.6 20H2.78l6.58-7.52L2.42 4h5.81l4.01 5.3L16.88 4Zm-.99 14.42h1.56L7.38 5.5H5.7l10.19 12.92Z" />
              </svg>
            </button>
          </div>

          <label className="switch-label" htmlFor="switch">
            切換到建立帳號
          </label>
        </form>
      </div>
    </div>
  );
}
