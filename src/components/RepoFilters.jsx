function RepoFilters({ 
    search,
    onSearchChange,
    selectedLanguage,
    onLanguageChange,
    languages,
    }) {
        return (
            <div className="filters">
                <input
                    type="text"
                    placeholder="Repository ara..."
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
                <select
                    value={selectedLanguage}
                    onChange={(e) => onLanguageChange(e.target.value)}
                >
                    <option value="">Tüm Diller</option>
                    {languages.map((language) => (
                        <option key={language} value={language}>
                            {language}
                        </option>
                    ))}
                </select>
            </div>
        );
    }

export default RepoFilters;
