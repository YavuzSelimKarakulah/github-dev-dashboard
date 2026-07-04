function CompareCard({ user, repos }) {
  const totalStars = repos.reduce((total, repo) => {
    return total + repo.stargazers_count;
  }, 0);

  const totalForks = repos.reduce((total, repo) => {
    return total + repo.forks_count;
  }, 0);

  return (
    <div className="compare-card">
      <img src={user.avatar_url} alt={user.login} />

      <h2>{user.name || user.login}</h2>
      <p>@{user.login}</p>

      <div className="compare-stats">
        <span>Repo: {user.public_repos}</span>
        <span>Takipçi: {user.followers}</span>
        <span>Takip: {user.following}</span>
        <span>Toplam Star: {totalStars}</span>
        <span>Toplam Fork: {totalForks}</span>
      </div>
    </div>
  );
}

export default CompareCard;