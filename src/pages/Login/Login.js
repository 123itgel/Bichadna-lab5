import "../../App.css";
import Navbar from "../../components/Navbar";

function Login({ setPage, handleLogin }) {
  return (
    <div>
      <Navbar setPage={setPage} active="login" isLoggedIn={false} handleLogout={() => {}} />

      {/* login form */}
      <div className="auth-container">
        <div className="auth-left"></div>

        <div className="auth-right">
          <div className="auth-card">
            <h2 className="auth-title">Нэвтрэх</h2>

            <label className="auth-label">И-мэйл хаяг</label>
            <input className="auth-input" type="email" placeholder="Та и-мэйл хаягаа оруулна уу" />

            <label className="auth-label">Нууц үг</label>
            <input className="auth-input" type="password" placeholder="Нууц үг оруулна уу" />

            <label className="auth-check">
              <input type="checkbox" defaultChecked />
              <span>Бүртгэл сануулах</span>
            </label>

            {/* goes to home after login */}
            <button className="auth-btn" onClick={handleLogin}>Нэвтрэх</button>

            <p className="auth-bottom">
              Бүртгэл үүсгэх үү?{" "}
              <span onClick={() => setPage("signup")}>Бүртгүүлэх</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
