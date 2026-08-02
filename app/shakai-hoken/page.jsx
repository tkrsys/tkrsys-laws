import Link from 'next/link';
import PortalCard from '@/components/PortalCard';
import SiteFooter from '@/components/SiteFooter';
import { getCategory } from '@/lib/laws';

const category = getCategory('shakai-hoken');

export const metadata = {
  title: '社会保険法ガイド | 社会保険労務士試験対策 | tkrsys 法令ガイド',
  description:
    '健康保険法の主要 125 条を 11 章に整理した条文・解説ポータル。保険者・被保険者・標準報酬・療養の給付・傷病手当金・高額療養費・費用の負担まで。e-Gov 法令検索連携。',
};

export default function ShakaiHokenPortalPage() {
  return (
    <div data-theme={category.theme}>
      <section className="portal-hero">
        <div className="portal-hero-inner">
          <Link href="/" className="portal-back">← 法令ガイドトップ</Link>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🏥</div>
          <h1 className="portal-hero-title">社会保険法ガイド</h1>
          <p className="portal-hero-sub">
            社会保険労務士試験対策・健康保険法の主要 125 条を 11 章で完全解説
          </p>
        </div>
      </section>

      <section className="portal-cards" aria-label="社会保険法 収録法令一覧">
        {category.laws.map((law) => (
          <PortalCard key={law.slug} law={law} href={`/${category.slug}/${law.slug}`} />
        ))}
      </section>

      <section className="relations" aria-label="社会保険の体系">
        <div className="relations-card">
          <div className="relations-title">🏥 社会保険の体系における健康保険法</div>
          <div className="relations-sub">
            社会保険は「医療」「年金」「介護」「雇用」「労災」の 5 本柱で構成されます。健康保険法はこのうち医療保険の中核であり、被用者（会社員等）とその被扶養者を対象とします。
          </div>
          <div className="relations-flow">
            <div className="relations-block">
              <div className="relations-block-head">① 医療保険（本ガイドの収録範囲）</div>
              <div>
                <span className="relations-pill" data-color="orange">🏥 健康保険法</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8, lineHeight: 1.6 }}>
                <strong>被用者保険</strong>＝健康保険（協会けんぽ・健保組合）<br />
                <strong>地域保険</strong>＝国民健康保険<br />
                <strong>高齢者医療</strong>＝後期高齢者医療制度（75 歳以上）<br />
                同じ「医療」でも、どの制度に属するかで保険者・保険料・給付が変わります。
              </div>
            </div>
            <div className="relations-block">
              <div className="relations-block-head">② 隣接する制度（今後の収録候補）</div>
              <div>
                <span className="relations-pill" data-color="purple">🧓 介護保険法</span>
                <span className="relations-pill" data-color="blue">💰 厚生年金保険法</span>
                <span className="relations-pill" data-color="green">🏘️ 国民健康保険法</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8, lineHeight: 1.6 }}>
                介護保険の第 2 号被保険者（40〜64 歳）の保険料は、医療保険者が医療保険料と一体で徴収します。
                健康保険法を押さえると、介護保険の被保険者資格・保険料の理解が一段速くなります。
              </div>
            </div>
          </div>

          <div style={{ marginTop: 20, padding: 16, background: 'var(--bg)', borderRadius: 'var(--rsm)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6, color: 'var(--text)' }}>🔗 行政法とのつながり</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.7 }}>
              保険給付や被保険者資格の決定は<strong>行政処分</strong>にあたり、不服がある場合は
              社会保険審査官への審査請求（健康保険法 189 条）に進みます。処分性・不服申立ての基本構造は
              <Link href="/gyoseiho" style={{ color: 'var(--blue-text)', textDecoration: 'underline' }}>行政法ガイド</Link>
              側で確認できます。
            </div>
          </div>
        </div>
      </section>

      <SiteFooter>
        旧アプリ kenkou-hoken-guide（単一 HTML 版）を統合したものです。
      </SiteFooter>
    </div>
  );
}
