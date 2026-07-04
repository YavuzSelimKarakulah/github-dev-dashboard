import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getRepoDetail } from "../api/githubApi";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { formatDate } from "../utils/formatDate";

function RepoDetail() {
  const { username, repoName } = useParams();

  const [repo, setRepo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchRepoDetail() {
    try {
      setLoading(true);
      setError("");

      const data = await getRepoDetail(username, repoName);

      setRepo(data);
    } catch (err) {
      setRepo(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRepoDetail();
  }, [username, repoName]);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!repo) {
    return null;
  }

  return (
    <section className="repo-detail">
      <Link to={`/developer/${username}`} className="button">
        Geri Dön
      </Link>

      <div className="repo-detail-card">
        <h1>{repo.name}</h1>

        <p>{repo.description || "Bu repository için açıklama bulunmuyor."}</p>

        <div className="detail-grid">
          <div>
            <span>Dil</span>
            <strong>{repo.language || "Belirtilmemiş"}</strong>
          </div>

          <div>
            <span>Star</span>
            <strong>{repo.stargazers_count}</strong>
          </div>

          <div>
            <span>Fork</span>
            <strong>{repo.forks_count}</strong>
          </div>

          <div>
            <span>Watcher</span>
            <strong>{repo.watchers_count}</strong>
          </div>

          <div>
            <span>Açık Issue</span>
            <strong>{repo.open_issues_count}</strong>
          </div>

          <div>
            <span>Oluşturulma Tarihi</span>
            <strong>{formatDate(repo.created_at)}</strong>
          </div>

          <div>
            <span>Son Güncelleme</span>
            <strong>{formatDate(repo.updated_at)}</strong>
          </div>
        </div>

        <a href={repo.html_url} target="_blank" rel="noreferrer" className="button">
          GitHub Repository Aç
        </a>
      </div>
    </section>
  );
}

export default RepoDetail;