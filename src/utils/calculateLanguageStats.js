export function calculateLanguageStats(repos) {
  const languageMap = {};

  repos.forEach((repo) => {
    if (repo.language) {
      if (languageMap[repo.language]) {
        languageMap[repo.language] += 1;
      } else {
        languageMap[repo.language] = 1;
      }
    }
  });

  return Object.entries(languageMap)
    .map(([language, count]) => ({
      language,
      count,
    }))
    .sort((a, b) => b.count - a.count);
}