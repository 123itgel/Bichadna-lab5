import { useState } from "react";
import "./App.css";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Jobs from "./pages/Jobs/Jobs";
import Dashboard from "./pages/Dashboard/Dashboard";

function App() {
  const [page, setPage] = useState("homelog");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setPage("home");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPage("homelog");
  };

  return (
    <div>
      {page === "homelog"   && <Home      setPage={setPage} isLoggedIn={false} handleLogout={handleLogout} />}
      {page === "home"      && <Home      setPage={setPage} isLoggedIn={true}  handleLogout={handleLogout} />}
      {page === "jobslog"   && <Jobs      setPage={setPage} isLoggedIn={false} handleLogout={handleLogout} />}
      {page === "jobs"      && <Jobs      setPage={setPage} isLoggedIn={true}  handleLogout={handleLogout} />}
      {page === "login"     && <Login     setPage={setPage} handleLogin={handleLogin} />}
      {page === "signup"    && <Signup    setPage={setPage} handleLogin={handleLogin} />}
      {page === "dashboard" && <Dashboard setPage={setPage} handleLogout={handleLogout} />}
    </div>
  );
}

export default App;
