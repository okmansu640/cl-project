import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const BrandFeature = ({
  tag,
  title,
  subtitle,
  body,
  reverse = false,
}: {
  tag: string;
  title: string;
  subtitle: string;
  body: string;
  reverse?: boolean;
}) => (
  <section className={`py-16 md:py-24 ${reverse ? "bg-zinc-50" : "bg-white"}`}>
    <div className="max-w-5xl mx-auto px-4 md:px-8">
      <div
        className={`flex flex-col gap-10 md:flex-row md:items-center ${reverse ? "md:flex-row-reverse" : ""}`}
      >
        <div className="flex-1">
          <span className="inline-block text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-3">
            {tag}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 leading-snug mb-3">
            {title}
          </h2>
          <p className="text-base font-medium text-zinc-600 mb-4">{subtitle}</p>
          <p className="text-sm text-zinc-500 leading-relaxed">{body}</p>
          <a
            href="/product/list"
            className="inline-block mt-6 px-6 py-2.5 border border-zinc-900 text-sm font-semibold text-zinc-900 hover:bg-zinc-900 hover:text-white transition-colors"
          >
            자세히 보기
          </a>
        </div>
        <div className="flex-1 bg-zinc-100 rounded-lg h-56 md:h-72 flex items-center justify-center">
          <img
            src="https://c.animaapp.com/mq38aucc9K75Xv/assets/77643a5dbd6db5d70eca8f02b1646a89.png"
            alt={title}
            className="h-full w-full object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  </section>
);

export const BrandPage = () => {
  return (
    <SharedPageLayout>
      {/* Hero */}
      <section className="bg-zinc-900 text-white py-20 md:py-32 text-center px-4">
        <p className="text-xs font-semibold tracking-widest uppercase text-zinc-400 mb-4">
          Our Story
        </p>
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
          Xlipper is different
        </h1>
        <p className="max-w-2xl mx-auto text-zinc-300 text-sm md:text-base leading-relaxed">
          정밀하게 완성된 설계, 선별된 소재, 세심한 디테일.
          <br />
          엑슬리퍼는 단순한 슬리퍼가 아닙니다 — 발 건강을 위한 정밀 기능성
          제품입니다.
        </p>
      </section>

      <BrandFeature
        tag="Technology"
        title="Balanced Impact Formula"
        subtitle="충격을 균형 있게 분산하는 인체공학 기술"
        body="엑슬리퍼의 Balanced Impact Formula는 발의 충격을 균형 있게 흡수하고 아치를 지지하는 인체공학적 기술입니다. 장시간 서 있거나 걷는 환경에서도 발 피로를 최소화하고, 족저근막에 가해지는 부담을 과학적으로 줄여줍니다. 체중 분산 설계로 발 전체에 고른 압력이 가해지도록 최적화되었습니다."
        reverse={false}
      />

      <BrandFeature
        tag="Brand"
        title="Premium functional EVA slipper, Xlipper"
        subtitle="고객의 고민에서 출발한 프리미엄 기능성 슬리퍼"
        body="엑슬리퍼는 고기능성 EVA 슬리퍼 전문 브랜드로, 고객의 발 고민에 귀 기울이는 것에서 시작했습니다. 합리적인 가격에 최고의 퀄리티를 제공하기 위해 국내 기술력으로 완성한 설계와 엄선된 소재를 사용합니다. 고객 만족이 곧 브랜드의 철학입니다."
        reverse={true}
      />

      <BrandFeature
        tag="Materials"
        title="Xlipper&#39;s safe anti-slip finish"
        subtitle="검증된 소재와 안전한 미끄럼 방지 마감"
        body="엑슬리퍼는 '우리 가족이 신는다'는 마음으로 소재를 선정합니다. 미끄럼 방지 마감 처리에 사용되는 모든 재료는 안전성이 검증된 것만을 사용하며, 내구성 또한 철저히 테스트합니다. 미끄럼 방지 처리는 실내외 어디서든 안정적인 착화감을 제공합니다."
        reverse={false}
      />

      <BrandFeature
        tag="Design"
        title="Special design for foot health"
        subtitle="발 건강을 위한 특별한 설계"
        body="엑슬리퍼의 모든 제품은 발 건강을 최우선으로 설계됩니다. 편안함과 회복을 동시에 추구하며, 아치 지지·충격 흡수·발볼 여유 공간 등 발 건강에 직결되는 요소들을 세심하게 반영합니다. 일상 속 착용만으로도 피로 회복과 발 건강 유지에 도움을 줍니다."
        reverse={true}
      />

      {/* CTA */}
      <section className="bg-zinc-900 text-white py-16 text-center px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          지금 엑슬리퍼를 경험해보세요
        </h2>
        <p className="text-zinc-400 text-sm mb-8">
          발 건강을 위한 최선의 선택, 엑슬리퍼와 함께하세요.
        </p>
        <a
          href="/product/list"
          className="inline-block px-8 py-3 bg-white text-zinc-900 text-sm font-bold hover:bg-zinc-100 transition-colors"
        >
          전체 상품 보기
        </a>
      </section>
    </SharedPageLayout>
  );
};
