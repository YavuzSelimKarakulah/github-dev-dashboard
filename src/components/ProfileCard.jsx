function ProfileCard({ user }) {
    return (
        <div className="profile-card">
            <img src={user.avatar_url} alt={user.login} />

            <div>
                <h2>{user.name || user.login}</h2>
                <p className="username">@{user.login}</p>

                {user.bio && <p>{user.bio}</p> }

                <div className="stats">
                    <span>Repo: {user.public_repos}</span>
                    <span>Takipçi: {user.followers}</span>
                    <span>Takip Edilen: {user.following}</span>
                </div>

                <a href={user.html_url} target="_blank" rel="noreferrer">
                    GitHub Profiline Git
                </a>
            </div>
        </div>
    );
}

export default ProfileCard;