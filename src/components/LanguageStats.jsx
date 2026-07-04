function LanguageStats({ stats }) {
  return (
    <div className="language-stats">
      <h3>Dil Dağılımı</h3>

      {stats.length === 0 && <p>Dil bilgisi bulunamadı.</p>}

      {stats.map((item) => (
        <div key={item.language} className="language-row">
          <span>{item.language}</span>
          <strong>{item.count} repo</strong>
        </div>
      ))}
    </div>
  );
}

export default LanguageStats;