import Link from 'next/link';

// トップページに並べる法域カード（民法・行政法・社会保険法）
export default function CategoryCard({ category }) {
  return (
    <Link
      href={`/${category.slug}`}
      className="portal-card"
      data-theme={category.theme}
    >
      <div className="portal-card-icon" style={{ background: 'var(--theme)' }}>
        {category.icon}
      </div>
      <div className="portal-card-title" style={{ color: 'var(--theme-text)' }}>
        {category.title}
      </div>
      <div className="portal-card-desc">{category.description}</div>
      <div className="cat-card-laws">
        {category.laws.map((law) => (
          <span key={law.slug} className="cat-card-chip">
            {law.icon} {law.short}
          </span>
        ))}
      </div>
      <div className="portal-card-meta">
        <span>{category.scale}</span>
        <span>›</span>
      </div>
    </Link>
  );
}
