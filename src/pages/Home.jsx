import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (username.trim() === "") {
      return;
    }

    navigate(`/developer/${username.trim()}`);
  }

  return (
    <section className="hero">
      <h1>GitHub Developer Analytics Dashboard</h1>

      <p>
        GitHub kullanıcılarını analiz et, repository istatistiklerini incele
        ve geliştiricileri karşılaştır.
      </p>

      <form onSubmit={handleSubmit} className="hero-form">
        <input
          type="text"
          placeholder="GitHub kullanıcı adı gir..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button type="submit">Analiz Et</button>
      </form>
    </section>
  );
}

export default Home;