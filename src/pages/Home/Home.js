import "../../App.css";
import "./Home.css";
import Navbar from "../../components/Navbar";

function Home({ setPage, isLoggedIn, handleLogout }) {
  return (
    <div>
      <Navbar setPage={setPage} active="home" isLoggedIn={isLoggedIn} handleLogout={handleLogout} />

      {/* frontpic section */}
      <section className="image1">
        <div className="image1-left">
          <h1 className="hero-title">
            Нэг удаагийн <span>ажил</span><br />хайх, олох платформ
          </h1>
          <p className="hero-sub">
            Цагийн ажлаа хялбар хайж олоод, орлогоо удирдаарай.
            Ажил олгогч та ажилчдаа хурдан олж, цаг төлбөрийг тооцоолоорой.
          </p>
          <div className="hero-btns">
            {isLoggedIn ? (
              <>
                <button className="solid-btn" onClick={() => setPage("jobs")}>Ажил хайх</button>
                <button className="outline-btn" onClick={() => setPage("dashboard")}>Dashboard руу</button>
              </>
            ) : (
              <>
                <button className="solid-btn" onClick={() => setPage("signup")}>Эхлэх</button>
                <button className="outline-btn" onClick={() => setPage("jobslog")}>Танилцах</button>
              </>
            )}
          </div>
        </div>
        <div className="image1-right">
          <div className="image1-placeholder"></div>
        </div>
      </section>

      {/* steps - how it wroks */}
      <section className="steps" id="steps">
        <h2>Бид хэрхэн ажилладаг вэ?</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Ажил нийтлэх</h3>
            <p>Хийлгэх ажлаа тайлбарлаж, үнэ тохироод, хэн нэгэн зөвшөөрөхийг хүлээ.</p>
          </div>
          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Ажил хүлээж авах</h3>
            <p>Өөрийн орон дээрх боломжит ажлуудыг үзэж, өөрийн цагт тааруулж нэгдээрэй.</p>
          </div>
          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Цалингаа авах</h3>
            <p>Даалгаврыг гүйцэтгэж, итгэлтэйгээр харилцан ажиллаж, найдвартайгаар хүлээн ав.</p>
          </div>
        </div>
      </section>

      {/* recent jobs */}
      <section className="recent">
        <h2 className="recent-title">Сүүлд нэмэгдсэн ажлууд</h2>
        <p className="recent-sub">Танд тохирсон нэг удаагийн цагийн ажлаа сонгоорой</p>
        <div className="recent-grid">
          <div className="recent-card">
            <h3 className="recent-name">Цэвэрлэгээ</h3>
            <p className="recent-price">30,000₮/цаг</p>
            <div className="recent-meta">
              <p>Байршуулсан: 3 цагийн өмнө</p>
              <p>Хаяг: Баруун 4 зам</p>
            </div>
            <button className="recent-btn" onClick={() => setPage(isLoggedIn ? "jobs" : "jobslog")}>Дэлгэрэнгүй</button>
          </div>
          <div className="recent-card">
            <h3 className="recent-name">Тавилга зөөх</h3>
            <p className="recent-price">50,000₮/цаг</p>
            <div className="recent-meta">
              <p>Байршуулсан: 5 цагийн өмнө</p>
              <p>Хаяг: Хан-Уул дүүрэг</p>
            </div>
            <button className="recent-btn" onClick={() => setPage(isLoggedIn ? "jobs" : "jobslog")}>Дэлгэрэнгүй</button>
          </div>
          <div className="recent-card">
            <h3 className="recent-name">Хүүхэд харах</h3>
            <p className="recent-price">40,000₮/цаг</p>
            <div className="recent-meta">
              <p>Байршуулсан: 1 цагийн өмнө</p>
              <p>Хаяг: Сүхбаатар дүүрэг</p>
            </div>
            <button className="recent-btn" onClick={() => setPage(isLoggedIn ? "jobs" : "jobslog")}>Дэлгэрэнгүй</button>
          </div>
          <div className="recent-card">
            <h3 className="recent-name">Дэлгүүрээс юм авах</h3>
            <p className="recent-price">20,000₮/цаг</p>
            <div className="recent-meta">
              <p>Байршуулсан: 30 минутын өмнө</p>
              <p>Хаяг: Баянзүрх дүүрэг</p>
            </div>
            <button className="recent-btn" onClick={() => setPage(isLoggedIn ? "jobs" : "jobslog")}>Дэлгэрэнгүй</button>
          </div>
        </div>
        <div className="recent-more">
          <button className="solid-btn" style={{ background: "#111827", padding: "12px 32px", fontSize: "15px" }} onClick={() => setPage(isLoggedIn ? "jobs" : "jobslog")}>
            Бүх ажил харах
          </button>
        </div>
      </section>

      {/* footer */}
      <footer className="footer">
        <p>© 2026 BiChadna. Бүх эрх хуулиар хамгаалагдсан.</p>
      </footer>
    </div>
  );
}

export default Home;
