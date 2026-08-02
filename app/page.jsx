import CategoryCard from '@/components/CategoryCard';
import SiteFooter from '@/components/SiteFooter';
import { CATEGORIES, getTotals } from '@/lib/laws';

const totals = getTotals();

export const metadata = {
  title: 'tkrsys 法令ガイド | 民法・行政法・社会保険法 統合ポータル',
  description:
    '民法・行政法・社会保険法の重要条文を、条文／実務解説／初学者向け解説／試験対策ポイントの 4 段で読める統合ポータル。e-Gov 法令検索連携。',
};

export default function TopPage() {
  return (
    <>
      <section className="portal-hero">
        <div className="portal-hero-inner">
          <div style={{ fontSize: 36, marginBottom: 8 }}>⚖️</div>
          <h1 className="portal-hero-title">tkrsys 法令ガイド</h1>
          <p className="portal-hero-sub">
            民法・行政法・社会保険法を 1 つに統合した条文解説ポータル
            <br />
            {totals.categories} 法域 / {totals.laws} 法令 / 552 条収録
          </p>
        </div>
      </section>

      <section className="portal-cards" aria-label="法域一覧">
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </section>

      <section className="relations" aria-label="3 法域の位置づけ">
        <div className="relations-card">
          <div className="relations-title">🗺️ 3 法域の位置づけ</div>
          <div className="relations-sub">
            法は大きく「私法（私人どうしの関係）」と「公法（国・自治体と私人の関係）」に分かれ、その中間に、社会保障を担う「社会法」が置かれます。本ポータルはこの 3 つを横断して収録しています。
          </div>
          <div className="relations-flow">
            <div className="relations-block">
              <div className="relations-block-head">① 私法 — 私人どうしの関係</div>
              <div>
                <span className="relations-pill" data-color="blue">📚 民法</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8, lineHeight: 1.6 }}>
                契約・所有・家族・相続といった、私人間の権利義務の一般ルール。
                他の法律に特別の定めがなければ民法に戻る、という関係にあります。
              </div>
            </div>
            <div className="relations-block">
              <div className="relations-block-head">② 公法 — 行政と私人の関係</div>
              <div>
                <span className="relations-pill" data-color="green">📋 行政手続法</span>
                <span className="relations-pill" data-color="blue">🏆 行政不服審査法</span>
                <span className="relations-pill" data-color="purple">⚖️ 行政事件訴訟法</span>
                <span className="relations-pill" data-color="red">🛡️ 国家賠償法</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8, lineHeight: 1.6 }}>
                行政が動く<strong>前</strong>の手続（行政手続法）と、動いた<strong>後</strong>の救済
                （不服申立て・訴訟・賠償）の 4 法。介護保険の要介護認定や指定・監査も、
                この枠組みの上で動いています。
              </div>
            </div>
            <div className="relations-block">
              <div className="relations-block-head">③ 社会法 — 保険による生活保障</div>
              <div>
                <span className="relations-pill" data-color="orange">🏥 健康保険法</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 8, lineHeight: 1.6 }}>
                被用者とその家族の医療を保障する社会保険の基本法。
                保険給付の決定は<strong>行政処分</strong>であり、不服があれば審査請求へ——
                という形で公法とつながります。
              </div>
            </div>
          </div>

          <div style={{ marginTop: 20, padding: 16, background: 'var(--bg)', borderRadius: 'var(--rsm)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6, color: 'var(--text)' }}>📖 このポータルの読み方</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.7 }}>
              どの条文も <strong>「📋 条文」「📘 実務・試験向け解説」「🌱 初学者向け解説」「🎯 試験対策ポイント」</strong> の
              4 段構えで読めます。各法令ページでは章タブを切り替えながら、条文番号・キーワードで章内を絞り込めます。
              条文には e-Gov 法令検索・API への直リンクが付いています。
            </div>
          </div>
        </div>
      </section>

      <SiteFooter>
        旧 3 アプリ（minpo-guide / gyoseiho-guide / kenkou-hoken-guide）を統合した新ポータルです。
      </SiteFooter>
    </>
  );
}
