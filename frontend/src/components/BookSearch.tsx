interface BookSearchProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  resultCount: number;
  totalCount: number;
}

export function BookSearch({
  value,
  onChange,
  onClear,
  resultCount,
  totalCount,
}: BookSearchProps) {
  return (
    <div className="book-search">
      <div className="book-search__row">
        <input
          className="field__input book-search__input"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search by title or author"
          aria-label="Search books"
          autoComplete="off"
        />
        <button
          className="button button--secondary book-search__clear"
          type="button"
          onClick={onClear}
          disabled={value.length === 0}
        >
          Clear
        </button>
      </div>
      <p className="book-search__count">
        Showing {resultCount} of {totalCount} books
      </p>
    </div>
  );
}
