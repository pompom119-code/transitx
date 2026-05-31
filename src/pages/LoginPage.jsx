import AuthCard from "../components/AuthCard.jsx";
import Toast from "../components/Toast.jsx";

export default function LoginPage({ notify, onAuth, toast }) {
  return (
    <div className="night">
      <main className="auth-app-shell">
        <AuthCard notify={notify} onAuth={onAuth} />
        <Toast message={toast} />
      </main>
    </div>
  );
}
