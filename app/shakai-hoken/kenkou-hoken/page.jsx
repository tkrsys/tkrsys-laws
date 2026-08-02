import LawGuideViewer from '@/components/LawGuideViewer';
import LawSectionHeader from '@/components/LawSectionHeader';
import SiteFooter from '@/components/SiteFooter';
import { FLOW_SECTIONS } from '@/data/shakai-hoken/kenkou-hoken';
import { getCategory, getLaw } from '@/lib/laws';

const category = getCategory('shakai-hoken');
const law = getLaw('shakai-hoken', 'kenkou-hoken');

export const metadata = {
  title: `${law.headTitle} | ${category.title} | tkrsys 法令ガイド`,
  description: law.description,
};

export default function ShakaiHokenKenkouHokenPage() {
  return (
    <div data-theme={law.theme}>
      <LawSectionHeader
        icon={law.icon}
        title={law.headTitle}
        sub={`${law.sub} | e-Gov API対応`}
        badge={category.badge}
        backHref={`/${category.slug}`}
        backLabel={`← ${category.title}へ戻る`}
      />
      <LawGuideViewer
        flowSections={FLOW_SECTIONS}
        lawId={law.lawId}
        searchHint={law.searchHint}
      />
      <SiteFooter>
        {`法令根拠：${law.lawName}（e-Gov 法令検索 https://laws.e-gov.go.jp/law/${law.lawId}）`}
      </SiteFooter>
    </div>
  );
}
