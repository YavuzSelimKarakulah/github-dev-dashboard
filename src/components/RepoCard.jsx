import { Link } from "react-router-dom";

function RepoCard({ repo, username }) {
    return (
        <div className="repo-card">
            <div>
                <h3>{repo.name}</h3>
                <p>{repo.description || "Açıklama bulunmuyor."}</p>
            </div>    
            <div className="repo-meta">
                <span>Dil: {repo.language || "Belirtilmemiş"}</span>
                <span>Star: {repo.stargazers_count}</span>
                <span>Fork: {repo.forks_count}</span>
            </div>
            <Link to={`/developer/${username}/repo/${repo.name}`} className="button">
            Detay Gör
            </Link>
        </div>
    );
}

export default RepoCard;