// 法域（カテゴリ）と、その配下の法律・分野のメタ情報
//
// 構造：CATEGORIES[] → laws[]
//   /                           … 法域一覧（トップ）
//   /{category.slug}            … 法域ポータル
//   /{category.slug}/{law.slug} … 条文解説ページ
//
// 旧 minpo-guide / gyoseiho-guide / kenkou-hoken-guide の 3 アプリを統合。

export const CATEGORIES = [
  {
    slug: 'minpo',
    title: '民法',
    sub: '私人間の権利義務を定める一般法',
    icon: '📚',
    theme: 'blue',
    badge: '行政書士試験対策',
    description:
      '私人と私人の関係を定める最も基本的な法律。総則・物権・債権総論・債権各論・親族・相続の 6 分野に整理し、行政書士試験に必要な重要条文を収録しています。',
    // 一覧カードに出す規模表示
    scale: '6 分野 / 226 条',
    laws: [
      {
        slug: 'sousoku',
        title: '総則',
        short: '総則',
        sub: '私権の主体・客体・意思表示・代理・時効',
        icon: '📘',
        theme: 'blue',
        badgeColor: 'var(--blue)',
        lawId: '129AC0000000089',
        lawName: '民法 第一編 総則',
        headTitle: '民法 総則 完全解説',
        searchHint: '例：96、時効、錯誤',
        description:
          '民法全体に通ずる基本原則を定めた編。権利能力・行為能力（制限行為能力者）、意思表示（心裡留保・通謀虚偽表示・錯誤・詐欺・強迫）、代理（無権代理・表見代理）、無効と取消し、条件・期限、時効（取得時効・消滅時効）など、民法のあらゆる場面で問題となる総則的ルールを扱います。',
      },
      {
        slug: 'bukken',
        title: '物権',
        short: '物権',
        sub: '所有・占有・抵当権など物に対する権利',
        icon: '🏠',
        theme: 'green',
        badgeColor: 'var(--green)',
        lawId: '129AC0000000089',
        lawName: '民法 第二編 物権',
        headTitle: '民法 物権 完全解説',
        searchHint: '例：177、抵当権、対抗要件',
        description:
          '物に対する直接的・排他的な支配権である「物権」を定める編。物権変動と対抗要件（177条・178条）、所有権・共有、占有権、用益物権（地上権・地役権）、担保物権（留置権・先取特権・質権・抵当権・根抵当権）を扱います。試験では特に対抗要件論と抵当権が頻出。',
      },
      {
        slug: 'saiken-souron',
        title: '債権総論',
        short: '債総',
        sub: '債務不履行・連帯債務・保証・債権譲渡・弁済',
        icon: '⚖️',
        theme: 'purple',
        badgeColor: 'var(--purple)',
        lawId: '129AC0000000089',
        lawName: '民法 第三編 債権（総論）',
        headTitle: '民法 債権総論 完全解説',
        searchHint: '例：415、連帯債務、相殺',
        description:
          '債権一般に共通するルールを定める編。債権の目的、債務不履行と損害賠償、債権者代位権・詐害行為取消権、多数当事者の債権関係（連帯債務・保証）、債権譲渡・債務引受、債権の消滅（弁済・相殺・更改・免除・混同）を扱います。2020年改正論点が多数。',
      },
      {
        slug: 'saiken-kakuron',
        title: '債権各論',
        short: '債各',
        sub: '契約・売買・賃貸借・不法行為など',
        icon: '🤝',
        theme: 'red',
        badgeColor: 'var(--red)',
        lawId: '129AC0000000089',
        lawName: '民法 第三編 債権（各論）',
        headTitle: '民法 債権各論 完全解説',
        searchHint: '例：709、賃貸借、契約不適合',
        description:
          '具体的な契約類型と法定債権関係を定める編。契約総則（成立・効力・解除）、売買（契約不適合責任）、贈与・消費貸借・賃貸借・請負・委任など13種の典型契約、事務管理・不当利得・不法行為（一般不法行為・特殊不法行為）を扱います。',
      },
      {
        slug: 'shinzoku',
        title: '親族',
        short: '親族',
        sub: '婚姻・離婚・親子・親権',
        icon: '👨‍👩‍👧',
        theme: 'pink',
        badgeColor: 'var(--pink)',
        lawId: '129AC0000000089',
        lawName: '民法 第四編 親族',
        headTitle: '民法 親族 完全解説',
        searchHint: '例：772、嫡出推定、特別養子',
        description:
          '家族関係に関する法律関係を定める編。婚姻の成立・効力・取消し、離婚（協議離婚・裁判離婚）、実子（嫡出推定・認知）・養子（普通養子・特別養子）、親権、扶養を扱います。',
      },
      {
        slug: 'sozoku',
        title: '相続',
        short: '相続',
        sub: '相続人・相続分・遺言・遺留分',
        icon: '📜',
        theme: 'indigo',
        badgeColor: 'var(--indigo)',
        lawId: '129AC0000000089',
        lawName: '民法 第五編 相続',
        headTitle: '民法 相続 完全解説',
        searchHint: '例：900、遺留分、配偶者居住権',
        description:
          '人の死亡による財産の承継を定める編。相続人（法定相続人・代襲相続）、相続分、相続の承認・放棄、遺産分割、遺言（普通方式遺言・遺言の効力）、遺留分（遺留分侵害額請求）、配偶者居住権・特別寄与料を扱います。',
      },
    ],
  },
  {
    slug: 'gyoseiho',
    title: '行政法',
    sub: '行政と国民の関係を規律する法の総称',
    icon: '🏛️',
    theme: 'green',
    badge: '行政書士試験対策',
    description:
      '「行政法」という名の単一法典はなく、行政作用と救済に関する複数の法律の総称です。手続（行政手続法）→ 不服申立て（行政不服審査法）→ 訴訟（行政事件訴訟法）→ 賠償（国家賠償法）の 4 法を横断で収録しています。',
    scale: '4 法 / 201 条',
    laws: [
      {
        slug: 'tetsuduki',
        title: '行政手続法',
        short: '行手法',
        sub: '処分・届出・行政指導・命令等の手続を定める',
        icon: '📋',
        theme: 'green',
        badgeColor: 'var(--green)',
        lawId: '405AC0000000088',
        lawName: '行政手続法',
        headTitle: '行政手続法 完全解説ガイド',
        searchHint: '例：聴聞、標準処理期間、行政指導',
        description:
          '行政機関が国民に対して行う処分、行政指導、届出に関する手続および命令等の制定手続のルールを定める法律です。透明性・公正性の確保を目的とします。',
      },
      {
        slug: 'fufuku',
        title: '行政不服審査法',
        short: '行審法',
        sub: '行政庁の処分・不作為に対する簡易迅速な救済',
        icon: '🏆',
        theme: 'blue',
        badgeColor: 'var(--blue)',
        lawId: '426AC0000000068',
        lawName: '行政不服審査法',
        headTitle: '行政不服審査法 完全解説ガイド',
        searchHint: '例：審査請求、審理員、行政不服審査会',
        description:
          '違法又は不当な行政庁の処分その他公権力の行使に当たる行為に対し、行政庁内部での不服申立て（審査請求等）の制度を定める法律です。',
      },
      {
        slug: 'soshou',
        title: '行政事件訴訟法',
        short: '行訴法',
        sub: '行政上の法律関係をめぐる訴訟の手続',
        icon: '⚖️',
        theme: 'purple',
        badgeColor: 'var(--purple)',
        lawId: '337AC0000000139',
        lawName: '行政事件訴訟法',
        headTitle: '行政事件訴訟法 完全解説ガイド',
        searchHint: '例：取消訴訟、原告適格、執行停止',
        description:
          '抗告訴訟（取消訴訟・無効等確認訴訟・不作為違法確認訴訟・義務付け訴訟・差止め訴訟）、当事者訴訟、民衆訴訟、機関訴訟など、行政事件に関する訴訟の手続を定める法律です。',
      },
      {
        slug: 'baishou',
        title: '国家賠償法・損失補償',
        short: '国賠法',
        sub: '公権力による損害の賠償と適法行為による損失の補償',
        icon: '🛡️',
        theme: 'red',
        badgeColor: 'var(--red)',
        lawId: '322AC0000000125',
        lawName: '国家賠償法',
        headTitle: '国家賠償法・損失補償 完全解説ガイド',
        searchHint: '例：営造物、公権力の行使、損失補償',
        description:
          '公務員の違法な公権力の行使（1 条）、公の営造物の設置・管理の瑕疵（2 条）による損害の賠償責任を定める国家賠償法と、適法な公権力の行使による財産権の制約に対する損失補償制度（憲法 29 条 3 項）を扱います。',
      },
    ],
  },
  {
    slug: 'shakai-hoken',
    title: '社会保険法',
    sub: '医療・年金・介護などの社会保険制度を定める法',
    icon: '🏥',
    theme: 'orange',
    badge: '社会保険労務士試験対策',
    description:
      '被用者とその家族の生活を保障する社会保険制度の法律群。現在は健康保険法を収録しています（国民健康保険法・介護保険法・厚生年金保険法などを後から追加できる構成にしています）。',
    scale: '1 法 / 125 条',
    laws: [
      {
        slug: 'kenkou-hoken',
        title: '健康保険法',
        short: '健保法',
        sub: '被用者の医療保険・傷病手当金・高額療養費',
        icon: '🏥',
        theme: 'orange',
        badgeColor: 'var(--orange)',
        lawId: '211AC0000000070',
        lawName: '健康保険法',
        headTitle: '健康保険法 全条文完全解説ガイド',
        searchHint: '例：標準報酬月額、傷病手当金、任意継続',
        description:
          '業務災害以外の疾病・負傷・死亡・出産について保険給付を行う、被用者医療保険の基本法。保険者（協会けんぽ・健保組合）、被保険者と標準報酬、療養の給付、傷病手当金、高額療養費、日雇特例被保険者、費用の負担までを 11 章で扱います。',
      },
    ],
  },
];

export function getCategory(categorySlug) {
  return CATEGORIES.find((c) => c.slug === categorySlug);
}

export function getLaw(categorySlug, lawSlug) {
  const category = getCategory(categorySlug);
  return category ? category.laws.find((l) => l.slug === lawSlug) : undefined;
}

// トップページの見出し用（法域数・収録法令数）
export function getTotals() {
  return {
    categories: CATEGORIES.length,
    laws: CATEGORIES.reduce((n, c) => n + c.laws.length, 0),
  };
}
