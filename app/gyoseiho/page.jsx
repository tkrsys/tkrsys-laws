import Link from 'next/link';
import PortalCard from '@/components/PortalCard';
import SiteFooter from '@/components/SiteFooter';
import { getCategory } from '@/lib/laws';

const category = getCategory('gyoseiho');

export const metadata = {
  title: '行政法ガイド | 行政書士試験対策 | tkrsys 法令ガイド',
  description:
    '行政手続法・行政不服審査法・行政事件訴訟法・国家賠償法/損失補償の 4 法（201 条）を 1 つのポータルに統合。条文・解説・e-Gov 連携。',
};

export default function GyoseihoPortalPage() {
  return (
    <div data-theme={category.theme}>
      <section className="portal-hero">
        <div className="portal-hero-inner">
          <Link href="/" className="portal-back">← 法令ガイドトップ</Link>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🏛️</div>
          <h1 className="portal-hero-title">行政法ガイド</h1>
          <p className="portal-hero-sub">
            行政手続法・行政不服審査法・行政事件訴訟法・国家賠償法/損失補償の 4 法を統合
          </p>
        </div>
      </section>

      <section className="portal-cards" aria-label="行政法 4 法一覧">
        {category.laws.map((law) => (
          <PortalCard key={law.slug} law={law} href={`/${category.slug}/${law.slug}`} />
        ))}
      </section>

      <section className="relations" aria-label="行政法の体系">
        <div className="relations-card">
          <div className="relations-title">📚 行政法の体系（4 法の関係）</div>
          <div className="relations-sub">
            「行政の活動に関する法（事前手続）」と「救済に関する法（事後救済）」に大別されます。
          </div>
          <div className="relations-flow">
            <div className="relations-block">
              <div className="relations-block-head">① 行政の活動を規律する法</div>
              <div>
                <span className="relations-pill" data-color="green">📋 行政手続法</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8, lineHeight: 1.6 }}>
                処分・行政指導・届出・命令等の制定手続のルール。
                行政が動く<strong>前</strong>の手続を規律する。
              </div>
            </div>
            <div className="relations-block">
              <div className="relations-block-head">② 違法・不当な行政から救済する法（行政救済法）</div>
              <div>
                <span className="relations-pill" data-color="blue">🏆 行政不服審査法</span>
                <span className="relations-pill" data-color="purple">⚖️ 行政事件訴訟法</span>
                <span className="relations-pill" data-color="red">🛡️ 国家賠償法・損失補償</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8, lineHeight: 1.6 }}>
                <strong>行政不服審査法</strong>＝行政庁内部での不服申立て（簡易迅速）<br />
                <strong>行政事件訴訟法</strong>＝裁判所での訴訟（取消訴訟など）<br />
                <strong>国家賠償法・損失補償</strong>＝金銭による事後的救済
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter>
        4 つの旧アプリ（gyosei-tetsuduki-guide / gyosei-fufuku-zenbun / gyosei-jiken-soshou-guide / kokka-baishou-sonshitsu-guide）を統合したものです。
      </SiteFooter>
    </div>
  );
}
