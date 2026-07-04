import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { getUser, getUserRepos } from "../api/githubApi";
import ProfileCard from "../components/ProfileCard";
import RepoCard from "../components/RepoCard";
import RepoFilters from "../components/RepoFilters";
import Pagination from "../components/Pagination";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import LanguageStats from "../components/LanguageStats";
import { calculateLanguageStats } from "../utils/calculateLanguageStats";

function DeveloperDashboard() {
    const { username } = useParams();

    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);

    const [search, setSearch] = useState("");
    const [selectedLanguage, setSelectedLanguage] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const reposPerPage = 6;

    async function fetchDeveloperData() {
        try {
        setLoading(true);
        setError("");

        const userData = await getUser(username);
        const repoData = await getUserRepos(username);

        setUser(userData);
        setRepos(repoData);
        } catch (err) {
        setUser(null);
        setRepos([]);
        setError(err.message);
        } finally {
        setLoading(false);
        }
    }

    useEffect(() => {
        fetchDeveloperData();
    }, [username]);

    const languages = useMemo(() => {
    const uniqueLanguages = repos
      .map((repo) => repo.language)
      .filter(Boolean);

    return [...new Set(uniqueLanguages)];
    }, [repos]);

    const languageStats = useMemo(() => {
        return calculateLanguageStats(repos);
    }, [repos]);


    const filteredRepos = useMemo(() => {
        return repos.filter((repo) => {
        const matchesSearch = repo.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesLanguage =
            selectedLanguage === "all" || repo.language === selectedLanguage;

        return matchesSearch && matchesLanguage;
        });
    }, [repos, search, selectedLanguage]);
 
    const totalPages = Math.ceil(filteredRepos.length / reposPerPage);

    const paginatedRepos = filteredRepos.slice(
        (currentPage - 1) * reposPerPage,
        currentPage * reposPerPage
    );
    
    function handleSearchChange(value) {
        setSearch(value);
        setCurrentPage(1);
    }

    function handleLanguageChange(value) {
        setSelectedLanguage(value);
        setCurrentPage(1);
    }

    function handlePrevPage() {
        setCurrentPage((prev) => prev - 1);
    }

    function handleNextPage() {
        setCurrentPage((prev) => prev + 1);
    }

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <section>
            {user && <ProfileCard user={user} />}

            <div className="dashboard-grid">
                <LanguageStats stats={languageStats} />
                <div>
                    <h2>Repository Listesi</h2>

                    <RepoFilters
                        search={search}
                        onSearchChange={handleSearchChange}
                        selectedLanguage={selectedLanguage}
                        onLanguageChange={handleLanguageChange}
                        languages={languages}
                    />
                    {paginatedRepos.length === 0 && (
                        <p>Bu filtreye uygun repository bulunamadı.</p>
                    )}

                    <div className="repo-list">
                        {paginatedRepos.map((repo) => (
                            <RepoCard key={repo.id} repo={repo} username={username} />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages} 
                            onPrev={handlePrevPage}
                            onNext={handleNextPage}
                        />
                    )}
                </div>
            </div>
        </section>

        
    );
}

export default DeveloperDashboard;