import Link from 'next/link';

// 各法律ページ上部のカラフルヘッダー
// backHref / backLabel を渡すと戻り先を法域ポータルに変えられる
export default function LawSectionHeader({
  icon,
  title,
  sub,
  badge,
  backHref = '/',
  backLabel = '← ポータルへ戻る',
}) {
  return (
    <header className="law-header">
      <div className="law-header-content">
        <div className="law-header-left">
          <div className="law-header-icon" aria-hidden="true">{icon}</div>
          <div>
            <div className="law-header-title">{title}</div>
            <div className="law-header-sub">{sub}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {badge && <span className="law-header-badge">{badge}</span>}
          <Link href={backHref} className="law-header-back">{backLabel}</Link>
        </div>
      </div>
    </header>
  );
}
