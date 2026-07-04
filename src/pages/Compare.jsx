import { useState } from "react";
import { getUser, getUserRepos } from "../api/githubApi";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import CompareCard from "../components/CompareCard";

function Compare() {
  const [firstUsername, setFirstUsername] = useState("");
  const [secondUsername, setSecondUsername] = useState("");

  const [firstData, setFirstData] = useState(null);
  const [secondData, setSecondData] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCompare(e) {
    e.preventDefault();

    if (!firstUsername.trim() || !secondUsername.trim()) {
      setError("Lütfen iki kullanıcı adı da giriniz.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const firstUser = await getUser(firstUsername);
      const firstRepos = await getUserRepos(firstUsername);

      const secondUser = await getUser(secondUsername);
      const secondRepos = await getUserRepos(secondUsername);

      setFirstData({
        user: firstUser,
        repos: firstRepos,
      });

      setSecondData({
        user: secondUser,
        repos: secondRepos,
      });
    } catch (err) {
      setFirstData(null);
      setSecondData(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h1>Geliştirici Karşılaştırma</h1>

      <form onSubmit={handleCompare} className="compare-form">
        <input
          type="text"
          placeholder="Birinci kullanıcı"
          value={firstUsername}
          onChange={(e) => setFirstUsername(e.target.value)}
        />

        <input
          type="text"
          placeholder="İkinci kullanıcı"
          value={secondUsername}
          onChange={(e) => setSecondUsername(e.target.value)}
        />

        <button type="submit">Karşılaştır</button>
      </form>

      {loading && <Loading />}

      {error && <ErrorMessage message={error} />}

      {firstData && secondData && (
        <div className="compare-grid">
          <CompareCard user={firstData.user} repos={firstData.repos} />
          <CompareCard user={secondData.user} repos={secondData.repos} />
        </div>
      )}
    </section>
  );
}

export default Compare;