function Pagination({ currentPage, totalPages, onPrev, onNext }) {
  return (
    <div className="pagination">
      <button onClick={onPrev} disabled={currentPage === 1}>
        Önceki
      </button>

      <span>
        Sayfa {currentPage} / {totalPages}
      </span>

      <button onClick={onNext} disabled={currentPage === totalPages}>
        Sonraki
      </button>
    </div>
  );
}

export default Pagination;