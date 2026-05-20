import { useState } from "react";
import "../../App.css";
import "./Dashboard.css";
import Navbar from "../../components/Navbar";

// history data
const historyData = [
  { id: 1, title: "Байр цэвэрлэх", author: "Анужин", date: "2026-04-05", hours: "4 цаг", income: "35,000₮", status: "done" },
  { id: 2, title: "Дэлгүүрээс бараа цуглуулах", author: "Батцэцэг", date: "2026-04-04", hours: "8 цаг", income: "56,000₮", status: "done" },
  { id: 3, title: "Хүүхэд харах", author: "Нарантуяа", date: "2026-04-03", hours: "4 цаг", income: "40,000₮", status: "done" },
  { id: 4, title: "Айл нүүлгэх", author: "Бат", date: "2026-04-06", hours: "6 цаг", income: "48,000₮", status: "pending" },
  { id: 5, title: "Агуулах эмхэтгэх", author: "Дэлгэрмаа ХХК", date: "2026-04-02", hours: "8 цаг", income: "60,000₮", status: "done" },
  { id: 6, title: "Гэр засвар", author: "Мөнхбаяр", date: "2026-04-01", hours: "9 цаг", income: "80,000₮", status: "done" },
];

function Dashboard({ setPage, handleLogout }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <Navbar setPage={setPage} active="dashboard" isLoggedIn={true} handleLogout={handleLogout} />

      <div className="db-body">

        {/* hi */}
        <div className="db-top-row">
          <div>
            <h1 className="db-greeting-title">Сайн байна уу!</h1>
            <p className="db-greeting-sub">Өнөөдрийн таны мэдээлэл энд байна</p>
          </div>
        </div>

        {/* stat cards */}
        <div className="db-stats">
          <div className="db-stat-card">
            <div className="db-stat-top"><span className="db-stat-label">Энэ сарын цаг</span></div>
            <div className="db-stat-value">156 цаг</div>
            <div className="db-stat-change green">Өмнөх сараас: +12%</div>
          </div>
          <div className="db-stat-card">
            <div className="db-stat-top"><span className="db-stat-label">Нийт орлого</span></div>
            <div className="db-stat-value">1,248,000₮</div>
            <div className="db-stat-change green">Өмнөх сараас: +8%</div>
          </div>
          <div className="db-stat-card">
            <div className="db-stat-top"><span className="db-stat-label">Гүйцэтгэсэн ажил</span></div>
            <div className="db-stat-value">23</div>
            <div className="db-stat-change green">Энэ сард: +5</div>
          </div>
          <div className="db-stat-card">
            <div className="db-stat-top"><span className="db-stat-label">Дундаж үнэлгээ</span></div>
            <div className="db-stat-value">4.8 / 5.0</div>
            <div className="db-stat-change gray">18 үнэлгээнээс</div>
          </div>
        </div>

        {/* posted jobs section */}
        <div className="db-section">
          <div className="db-section-header">
            <h2 className="db-section-title">Миний нийтэлсэн ажлууд</h2>
            <button className="db-post-btn" onClick={() => setShowForm(!showForm)}>+ Ажил нийтлэх</button>
          </div>

          {/* form to post new job */}
          {showForm && (
            <div className="db-post-form">
              <h3 className="db-form-title">Шинэ ажил нийтлэх</h3>
              <div className="db-form-grid">
                <div className="db-form-group">
                  <label>Ажлын нэр</label>
                  <input type="text" placeholder="Жишээ: Байр цэвэрлэх" />
                </div>
                <div className="db-form-group">
                  <label>Ангилал</label>
                  <input type="text" placeholder="Жишээ: Цэвэрлэгээ" />
                </div>
                <div className="db-form-group">
                  <label>Хаяг</label>
                  <input type="text" placeholder="Дүүрэг, хороо, байр" />
                </div>
                <div className="db-form-group">
                  <label>Үнэ</label>
                  <input type="text" placeholder="Жишээ: 30,000₮" />
                </div>
                <div className="db-form-group full">
                  <label>Тайлбар</label>
                  <textarea placeholder="Ажлын дэлгэрэнгүй тайлбар оруулна уу"></textarea>
                </div>
              </div>
              <button className="db-submit-btn">Нийтлэх</button>
            </div>
          )}

          {/* my posted job cards */}
          <div className="db-posted-grid">
            <div className="db-posted-card">
              <div className="db-posted-top">
                <strong>Computer тоос цэвэрлэх</strong>
                <span className="badge open">Нээлттэй</span>
              </div>
              <p className="db-posted-cat">Технологи · Сүхбаатар дүүрэг</p>
              <p className="db-posted-price">25,000₮/удаа</p>
              <p className="db-posted-apps">Ирсэн хүсэлт: 2</p>
            </div>
            <div className="db-posted-card">
              <div className="db-posted-top">
                <strong>Нохой салхилуулах</strong>
                <span className="badge open">Нээлттэй</span>
              </div>
              <p className="db-posted-cat">Асаргаа · Баянзүрх дүүрэг</p>
              <p className="db-posted-price">15,000₮/цаг</p>
              <p className="db-posted-apps">Ирсэн хүсэлт: 4</p>
            </div>
          </div>
        </div>

        {/* jobs i applied for */}
        <div className="db-section">
          <h2 className="db-section-title">Миний хүлээж авсан ажлууд</h2>
          <div className="db-posted-grid">
            <div className="db-posted-card">
              <div className="db-posted-top">
                <strong>Агуулах эмхэтгэх</strong>
                <span className="badge pending">Хүлээгдэж буй</span>
              </div>
              <p className="db-posted-cat">Дэлгэрмаа ХХК · Налайх дүүрэг</p>
              <p className="db-posted-price">60,000₮/өдөр</p>
              <p className="db-posted-date">Илгээсэн огноо: 2026-04-06, 15:42</p>
            </div>
            <div className="db-posted-card">
              <div className="db-posted-top">
                <strong>Айл нүүлгэх</strong>
                <span className="badge accepted">Зөвшөөрөгдсөн</span>
              </div>
              <p className="db-posted-cat">Бат · Баянгол дүүрэг</p>
              <p className="db-posted-price">40,000₮/хагас өдөр</p>
              <p className="db-posted-date">Илгээсэн огноо: 2026-04-05, 20:17</p>
            </div>
          </div>
        </div>

        {/* history table at the bottom */}
        <div className="db-section">
          <h2 className="db-section-title">Ажлын түүх</h2>
          <div className="db-table-wrap">
            <table className="db-table">
              <thead>
                <tr>
                  <th>Ажлын нэр</th>
                  <th>Ажил олгогч</th>
                  <th>Огноо</th>
                  <th>Цаг</th>
                  <th>Орлого</th>
                  <th>Төлөв</th>
                </tr>
              </thead>
              <tbody>
                {historyData.map((j) => (
                  <tr key={j.id}>
                    <td><strong>{j.title}</strong></td>
                    <td>{j.author}</td>
                    <td>{j.date}</td>
                    <td>{j.hours}</td>
                    <td className="income">{j.income}</td>
                    <td>
                      <span className={`badge ${j.status}`}>
                        {j.status === "done" ? "Дууссан" : "Хүлээгдэж буй"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
