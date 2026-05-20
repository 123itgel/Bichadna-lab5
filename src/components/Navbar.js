import "../App.css";

export default function Navbar({ setPage, active, isLoggedIn, handleLogout }) {
  return (
    <div className="navbar">
      {/* logo */}
      <h2 className="logo" onClick={() => setPage(isLoggedIn ? "home" : "homelog")}>
        BiChadna
      </h2>

      {/* nav links */}
      <div className="nav-links">
        <span
          onClick={() => setPage(isLoggedIn ? "jobs" : "jobslog")}
          style={{ color: active === "jobs" ? "#3b82f6" : "gray" }}
        >
          Ажлын зарууд
        </span>
        <span
          onClick={() => {
            setPage(isLoggedIn ? "home" : "homelog");
            setTimeout(() => {
              document.getElementById("steps")?.scrollIntoView({ behavior: "smooth" });
            }, 100);
          }}
          style={{ color: "gray" }}
        >
          Хэрхэн ажилладаг
        </span>
      </div>

      {/* right side buttons */}
      <div style={{ display: "flex", gap: "10px" }}>
        {isLoggedIn ? (
          <>
            <button className="outline-btn" onClick={() => setPage("dashboard")}>Dashboard</button>
            <button className="solid-btn" onClick={handleLogout}>Гарах</button>
          </>
        ) : (
          <>
            <button className="outline-btn" onClick={() => setPage("login")}>Нэвтрэх</button>
            <button className="solid-btn" onClick={() => setPage("signup")}>Бүртгүүлэх</button>
          </>
        )}
      </div>
    </div>
  );
}
