import "../../App.css";
import Navbar from "../../components/Navbar";

function Signup({ setPage, handleLogin }) {
  return (
    <div>
      <Navbar setPage={setPage} active="signup" isLoggedIn={false} handleLogout={() => {}} />

      {/* signup form - same layut as login */}
      <div className="auth-container">
        <div className="auth-left"></div>

        <div className="auth-right">
          <div className="auth-card">
            <h2 className="auth-title">Бүртгэл үүсгэх</h2>

            <label className="auth-label">И-мэйл хаяг*</label>
            <input className="auth-input" type="email" placeholder="Та и-мэйл хаягаа оруулна уу" />

            <label className="auth-label">Утасны дугаар*</label>
            <input className="auth-input" type="text" placeholder="Та утасны дугаараа оруулна уу" />

            <label className="auth-label">Хэрэглэгчийн нэр*</label>
            <input className="auth-input" type="text" placeholder="Бүртгэл үүсгэх нэр оруулна уу" />

            <label className="auth-label">Нууц үг</label>
            <input className="auth-input" type="password" placeholder="Нууц үг оруулна уу" />

            {/* repeat pasword field */}
            <label className="auth-label">Нууц үг давтах</label>
            <input className="auth-input" type="password" placeholder="Нууц үгээ дахин оруулна уу" />

            <label className="auth-check">
              <input type="checkbox" defaultChecked />
              <span>Үйлчилгээний нөхцөл зөвшөөрөх</span>
            </label>

            <button className="auth-btn" onClick={handleLogin}>Бүртгүүлэх</button>

            <p className="auth-bottom">
              Аль хэдийн бүртгэлтэй юу?{" "}
              <span onClick={() => setPage("login")}>Нэвтрэх</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
