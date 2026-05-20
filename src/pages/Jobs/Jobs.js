import "../../App.css";
import "./Jobs.css";
import Navbar from "../../components/Navbar";

// hardcoded job data from lab3
const jobs = [
  { id: 1, title: "Байр цэвэрлэх", category: "цэвэрлэгээ", desc: "Хан-Уул дүүрэгт 2 өрөө байр цэвэрлүүлнэ. Угаалгын машин, тоос сорогч бэлэн байгаа. Өдөрт 1 удаа, долоо хоногт 3 өдөр хэрэгтэй.", location: "Хан-Уул дүүрэг, Гурван мөрөн хотхон, 7-р байр", author: "Анужин", phone: "9911-2233", time: "2 цагийн өмнө", price: "35,000₮/өдөр" },
  { id: 2, title: "Агуулах эмхэтгэх", category: "хүнд хүчний ажил", desc: "Налайх дахь агуулахад барааны тооллого хийж, зохион байгуулах ажил. Биеийн хүч хэрэгтэй. 2 хоног ажиллах боломжтой хүн хэрэгтэй.", location: "Налайх дүүрэг, Аж үйлдвэрийн гудамж", author: "Дэлгэрмаа ХХК", phone: "9922-4455", time: "5 цагийн өмнө", price: "60,000₮/өдөр" },
  { id: 3, title: "Хүүхэд харах", category: "асаргаа", desc: "3, 6 настай 2 хүүхдийг өдрийн 3-7 цагт харж байх хүн хэрэгтэй. Хүүхдэд дуртай, хариуцлагатай эгч дүү байвал сайн.", location: "Сүхбаатар дүүрэг, Их тойруу орчим", author: "Нарантуяа", phone: "9933-6677", time: "1 цагийн өмнө", price: "15,000₮/цаг" },
  { id: 4, title: "Дэлгүүрээс бараа цуглуулах", category: "бусад", desc: "Хүнсний дэлгүүрт очиж жагсаалтаар бараа цуглуулж, гэрт хүргэж өгнө. Жагсаалт бэлэн байгаа.", location: "Баянзүрх дүүрэг, 16-р хороо, Энхтайваны өргөн чөлөө", author: "Батцэцэг", phone: "9944-8899", time: "30 минутын өмнө", price: "20,000₮/удаа" },
  { id: 5, title: "Айл нүүлгэх", category: "хүнд хүчний ажил", desc: "Баянгол дүүргээс Сонгинохайрхан руу айл нүүлгэнэ. Тавилга, ахуйн хэрэгсэл зөөхөд туслах 2-3 хүн хэрэгтэй.", location: "Баянгол дүүрэг, Ардын найрамдлын гудамж", author: "Бат", phone: "9955-1122", time: "3 цагийн өмнө", price: "40,000₮/хагас өдөр" },
  { id: 6, title: "Гэр засвар", category: "засвар", desc: "Угаалгын өрөөний кафель буулгаж шинээр тавих ажил. Туршлагатай хүн байвал давуу. Материал бэлэн.", location: "Чингэлтэй дүүрэг, Их тойруу, Номт хотхон", author: "Мөнхбаяр", phone: "9966-3344", time: "6 цагийн өмнө", price: "80,000₮/өдөр" },
];

function Jobs({ setPage, isLoggedIn, handleLogout }) {
  return (
    <div>
      <Navbar setPage={setPage} active="jobs" isLoggedIn={isLoggedIn} handleLogout={handleLogout} />

      {/* page title */}
      <div className="header">
        <h1>Боломжит бүх ажлууд</h1>
        <p>Та өөрт таалагдсан ажлыг сонгон, ажлаа эхлүүлээрэй.</p>
      </div>

      {/* serach and filter */}
      <div className="search-bar">
        <input type="text" placeholder="Ажил хайх..." className="search-input" />
        <select className="filter-select">
          <option value="">Бүгд</option>
          <option value="cleaner">Цэвэрлэгээ</option>
          <option value="heavy">Хүнд хүчний ажил</option>
          <option value="care">Асаргаа</option>
          <option value="repair">Засвар</option>
          <option value="delivery">Хүргэлт</option>
          <option value="food">Хоол хийх</option>
          <option value="tech">Технологи</option>
          <option value="teach">Сургалт</option>
          <option value="other">Бусад</option>
        </select>
      </div>

      {/* job cards */}
      <div className="container">
        {jobs.map((job) => (
          <div className="job-card" key={job.id}>
            <div>
              <div className="title-row">
                <h3 className="title">
                  {job.title}
                  <span className="category-inline">[{job.category}]</span>
                </h3>
                <span className="status">Нээлттэй</span>
              </div>
              <p className="desc">{job.desc}</p>
              <div className="meta">
                <p>Хаяг: {job.location}</p>
                <p>Ажил олгогч: {job.author}</p>
                <p>Утас: {job.phone}</p>
                <p>Байршуулсан: {job.time}</p>
              </div>
            </div>
            <hr />
            <div className="bottom">
              <span className="price">{job.price}</span>
              <button className="btn">Хүсэлт илгээх</button>
            </div>
          </div>
        ))}
      </div>

      {/* footer */}
      <footer className="footer">
        <p>© 2026 BiChadna. Бүх эрх хуулиар хамгаалагдсан.</p>
      </footer>
    </div>
  );
}

export default Jobs;
