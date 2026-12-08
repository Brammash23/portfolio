import styles from './JournalFilters.module.css'

type JournalFiltersProps = {
  query: string
  category: string | null
  tag: string | null
  categories: string[]
  tags: string[]
  resultCount: number
  onQueryChange: (value: string) => void
  onCategoryChange: (value: string | null) => void
  onTagChange: (value: string | null) => void
}

export function JournalFilters({
  query,
  category,
  tag,
  categories,
  tags,
  resultCount,
  onQueryChange,
  onCategoryChange,
  onTagChange,
}: JournalFiltersProps) {
  return (
    <div className={styles.wrap}>
      <label className={styles.searchLabel} htmlFor="journal-search">
        Search
      </label>
      <input
        id="journal-search"
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search title, description, or tags"
        className={styles.search}
      />

      <div className={styles.group} role="group" aria-label="Categories">
        <p className={styles.groupLabel}>Category</p>
        <div className={styles.chips}>
          <button
            type="button"
            className={!category ? styles.active : undefined}
            aria-pressed={!category}
            onClick={() => onCategoryChange(null)}
          >
            All
          </button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={category === item ? styles.active : undefined}
              aria-pressed={category === item}
              onClick={() => onCategoryChange(category === item ? null : item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.group} role="group" aria-label="Tags">
        <p className={styles.groupLabel}>Tags</p>
        <div className={styles.chips}>
          <button
            type="button"
            className={!tag ? styles.active : undefined}
            aria-pressed={!tag}
            onClick={() => onTagChange(null)}
          >
            All
          </button>
          {tags.map((item) => (
            <button
              key={item}
              type="button"
              className={tag === item ? styles.active : undefined}
              aria-pressed={tag === item}
              onClick={() => onTagChange(tag === item ? null : item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className={styles.count} aria-live="polite">
        {resultCount} article{resultCount === 1 ? '' : 's'}
      </p>
    </div>
  )
}
