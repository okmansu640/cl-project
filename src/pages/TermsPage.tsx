import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

export const TermsPage = () => {
  return (
    <SharedPageLayout>
      <div className="max-w-[800px] mx-auto px-4 md:px-8 py-10">
        <nav className="text-xs text-zinc-400 mb-6">
          <a href="/" className="hover:text-zinc-700">
            홈
          </a>
          <span className="mx-1">{">"}</span>
          <span className="text-zinc-600">이용약관</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          이용약관
        </h1>

        <div className="prose prose-sm max-w-none text-zinc-600 leading-relaxed space-y-6">
          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              제1조 (목적)
            </h2>
            <p>
              이 약관은 주식회사 코어메이커스(이하 "회사")가 운영하는 엑슬리퍼
              쇼핑몰(이하 "몰")에서 제공하는 인터넷 관련 서비스(이하 "서비스")를
              이용함에 있어 사이버몰과 이용자의 권리‧의무 및 책임사항을 규정함을
              목적으로 합니다.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              제2조 (정의)
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                "몰"이란 회사가 재화 또는 용역을 이용자에게 제공하기 위하여
                컴퓨터 등 정보통신설비를 이용하여 재화 또는 용역을 거래할 수
                있도록 설정한 가상의 영업장을 말합니다.
              </li>
              <li>
                "이용자"란 "몰"에 접속하여 이 약관에 따라 "몰"이 제공하는
                서비스를 받는 회원 및 비회원을 말합니다.
              </li>
              <li>
                "회원"이라 함은 "몰"에 회원등록을 한 자로서, 계속적으로 "몰"이
                제공하는 서비스를 이용할 수 있는 자를 말합니다.
              </li>
              <li>
                "비회원"이라 함은 회원에 가입하지 않고 "몰"이 제공하는 서비스를
                이용하는 자를 말합니다.
              </li>
            </ul>
          </section>
          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              제3조 (약관의 명시와 설명 및 개정)
            </h2>
            <p>
              회사는 이 약관의 내용과 상호 및 대표자 성명, 영업소 소재지 주소,
              전화번호, 모사전송번호, 전자우편주소, 사업자등록번호, 통신판매업
              신고번호, 개인정보관리책임자 등을 이용자가 쉽게 알 수 있도록
              서비스화면의 초기 서비스화면에 게시합니다. 다만, 약관의 내용은
              이용자가 연결화면을 통하여 볼 수 있도록 할 수 있습니다.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              제4조 (서비스의 제공 및 변경)
            </h2>
            <p>회사는 다음과 같은 업무를 수행합니다.</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>재화 또는 용역에 대한 정보 제공 및 구매계약의 체결</li>
              <li>구매계약이 체결된 재화 또는 용역의 배송</li>
              <li>기타 회사가 정하는 업무</li>
            </ul>
          </section>
          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              제5조 (구매신청)
            </h2>
            <p>
              이용자는 몰에서 다음 또는 이와 유사한 방법에 의하여 구매를
              신청하며, 회사는 이용자가 구매신청을 함에 있어서 다음의 각 내용을
              알기 쉽게 제공하여야 합니다.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>재화 등의 검색 및 선택</li>
              <li>
                성명, 주소, 전화번호, 전자우편주소(또는 이동전화번호) 등의 입력
              </li>
              <li>
                약관내용, 청약철회권이 제한되는 서비스, 배송료‧설치비 등의
                비용부담과 관련한 내용에 대한 확인
              </li>
              <li>
                이 약관에 동의하고 위 3호의 사항을 확인하거나 거부하는 표시
              </li>
              <li>
                재화 등의 구매신청 및 이에 관한 확인 또는 회사의 확인에 대한
                동의
              </li>
              <li>결제방법의 선택</li>
            </ul>
          </section>
          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              제6조 (계약의 성립)
            </h2>
            <p>
              회사는 제5조와 같은 구매신청에 대하여 다음 각호에 해당하면
              승낙하지 않을 수 있습니다. 다만, 미성년자와 계약을 체결하는
              경우에는 법정대리인의 동의를 얻지 못하면 미성년자 본인 또는
              법정대리인이 계약을 취소할 수 있다는 내용을 고지하여야 합니다.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              제7조 (청약철회 등)
            </h2>
            <p>
              회사와 재화 등의 구매에 관한 계약을 체결한 이용자는 전자상거래
              등에서의 소비자보호에 관한 법률 제13조 제2항에 따른 계약내용에
              관한 서면을 받은 날(그 서면을 받은 때보다 재화 등의 공급이 늦게
              이루어진 경우에는 재화 등을 공급받거나 재화 등의 공급이 시작된
              날을 말합니다)부터 7일 이내에는 청약철회를 할 수 있습니다.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              제8조 (개인정보보호)
            </h2>
            <p>
              회사는 이용자의 개인정보 수집시 서비스제공을 위하여 필요한
              범위에서 최소한의 개인정보를 수집합니다. 회사는 회원가입시
              구매계약이행에 필요한 정보를 미리 수집하지 않습니다.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">부칙</h2>
            <p>본 약관은 2024년 1월 1일부터 적용됩니다.</p>
            <p className="mt-2 text-zinc-400 text-xs">
              주식회사 코어메이커스 | 대표: 김정해 | 사업자등록번호:
              698-87-03014
            </p>
          </section>
        </div>
      </div>
    </SharedPageLayout>
  );
};
