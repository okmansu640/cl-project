import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const sections = [
  {
    title: "회원가입",
    items: [
      "홈페이지 상단의 '회원가입' 버튼을 클릭합니다.",
      "이름, 아이디, 비밀번호, 이메일, 휴대폰번호 등 필수 정보를 입력합니다.",
      "이용약관 및 개인정보처리방침에 동의합니다.",
      "가입 완료 후 이메일 인증을 통해 회원가입이 완료됩니다.",
    ],
  },
  {
    title: "로그인 / 아이디·비밀번호 찾기",
    items: [
      "홈페이지 상단의 '로그인' 버튼을 클릭합니다.",
      "아이디와 비밀번호를 입력한 후 '로그인'을 클릭합니다.",
      "아이디를 잊으신 경우 '아이디 찾기'를 통해 가입 시 입력한 이메일로 확인할 수 있습니다.",
      "비밀번호를 잊으신 경우 '비밀번호 찾기'를 통해 재설정할 수 있습니다.",
    ],
  },
  {
    title: "주문 방법",
    items: [
      "원하시는 상품 페이지에서 사이즈, 색상 등 옵션을 선택합니다.",
      "'장바구니 담기' 또는 '바로구매'를 클릭합니다.",
      "배송지 정보 및 결제 수단을 입력합니다.",
      "주문 내용을 확인한 후 '결제하기'를 클릭합니다.",
      "평일 오전 11시 이전 결제 완료 시 당일 출고됩니다.",
    ],
  },
  {
    title: "배송 안내",
    items: [
      "배송은 로젠택배 또는 한진택배로 진행됩니다.",
      "평일 오전 11시 이전 결제 완료 건에 한해 당일 출고됩니다.",
      "배송기간은 출고 후 1~3 영업일이 소요됩니다 (도서산간 지역 제외).",
      "배송 조회는 주문 내역에서 확인하실 수 있습니다.",
    ],
  },
  {
    title: "교환 및 반품",
    items: [
      "교환 및 반품은 상품 수령 후 14일 이내 신청 가능합니다.",
      "고객센터(070-8211-1914) 또는 카카오톡 채널로 먼저 문의해주세요.",
      "교환 배송비 7,000원 / 반품 배송비 9,000원 고객 부담입니다.",
      "단순 변심, 사이즈 오차, 모니터 색상 차이 등은 반품/교환 불가 사유일 수 있습니다.",
    ],
  },
  {
    title: "결제 수단",
    items: [
      "신용카드 / 체크카드",
      "무통장 입금 (국민은행 556601-01-491718 / 예금주: 코어메이커스)",
      "카카오페이, 네이버페이 등 간편결제",
      "실시간 계좌이체",
    ],
  },
  {
    title: "고객센터",
    items: [
      "전화: 070-8211-1914",
      "운영시간: MON~FRI AM10:00 ~ PM05:00",
      "점심시간: PM12:30 ~ PM01:30",
      "토·일·공휴일 휴무",
      "카카오톡 채널: https://pf.kakao.com/_zbUxfn",
    ],
  },
];

export const GuidePage = () => {
  return (
    <SharedPageLayout>
      <div className="max-w-[800px] mx-auto px-4 md:px-8 py-10">
        <nav className="text-xs text-zinc-400 mb-6">
          <a href="/" className="hover:text-zinc-700">
            홈
          </a>
          <span className="mx-1">{">"}</span>
          <span className="text-zinc-600">이용안내</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          이용안내
        </h1>

        <div className="space-y-8">
          {sections.map((sec, i) => (
            <section
              key={i}
              className="border border-zinc-200 rounded-lg overflow-hidden"
            >
              <div className="bg-zinc-900 text-white px-5 py-3">
                <h2 className="text-sm font-semibold">{sec.title}</h2>
              </div>
              <ul className="px-5 py-4 space-y-2">
                {sec.items.map((item, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2 text-sm text-zinc-600"
                  >
                    <span className="shrink-0 mt-0.5 w-4 h-4 rounded-full bg-zinc-100 text-zinc-500 text-[10px] font-bold flex items-center justify-center">
                      {j + 1}
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </SharedPageLayout>
  );
};
