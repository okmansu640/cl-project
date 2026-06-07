import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

export const PrivacyPage = () => {
  return (
    <SharedPageLayout>
      <div className="max-w-[800px] mx-auto px-4 md:px-8 py-10">
        <nav className="text-xs text-zinc-400 mb-6">
          <a href="/" className="hover:text-zinc-700">
            홈
          </a>
          <span className="mx-1">{">"}</span>
          <span className="text-zinc-600">개인정보처리방침</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          개인정보처리방침
        </h1>

        <div className="text-zinc-600 leading-relaxed space-y-6 text-sm">
          <p>
            주식회사 코어메이커스(이하 "회사")는 개인정보 보호법에 따라 이용자의
            개인정보 보호 및 권익을 보호하고 개인정보와 관련한 이용자의 고충을
            원활하게 처리할 수 있도록 다음과 같은 처리방침을 두고 있습니다.
          </p>

          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              1. 개인정보의 처리목적
            </h2>
            <p>
              회사는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는
              개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용
              목적이 변경되는 경우에는 개인정보 보호법 제18조에 따라 별도의
              동의를 받는 등 필요한 조치를 이행할 예정입니다.
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                회원가입 및 관리: 회원 가입의사 확인, 회원제 서비스 제공에 따른
                본인 식별·인증, 회원자격 유지·관리
              </li>
              <li>
                재화 또는 서비스 제공: 물품배송, 서비스 제공, 계약서·청구서
                발송, 콘텐츠 제공, 맞춤서비스 제공
              </li>
              <li>
                고충처리: 민원인의 신원 확인, 민원사항 확인, 사실조사를 위한
                연락·통지, 처리결과 통보
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              2. 개인정보의 처리 및 보유기간
            </h2>
            <p>
              회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터
              개인정보를 수집 시에 동의받은 개인정보 보유·이용기간 내에서
              개인정보를 처리·보유합니다.
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                회원 가입 및 관리: 회원 탈퇴 시까지 (단, 관계 법령 위반에 따른
                수사·조사 등이 진행 중인 경우에는 해당 수사·조사 종료 시까지)
              </li>
              <li>
                전자상거래에서의 계약·청약철회, 대금결제, 재화 등 공급기록: 5년
              </li>
              <li>소비자의 불만 또는 분쟁처리에 관한 기록: 3년</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              3. 처리하는 개인정보의 항목
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                필수항목: 이름, 아이디, 비밀번호, 이메일, 휴대폰번호, 주소
              </li>
              <li>선택항목: 생년월일, 성별</li>
              <li>
                자동수집항목: 서비스 이용기록, 접속 로그, 쿠키, 접속 IP 정보
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              4. 개인정보의 제3자 제공
            </h2>
            <p>
              회사는 정보주체의 개인정보를 개인정보의 처리목적에서 명시한 범위
              내에서만 처리하며, 정보주체의 동의, 법률의 특별한 규정 등 개인정보
              보호법 제17조에 해당하는 경우에만 개인정보를 제3자에게 제공합니다.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              5. 개인정보 보호책임자
            </h2>
            <div className="bg-zinc-50 rounded p-4 text-sm">
              <p className="font-semibold text-zinc-700 mb-1">
                개인정보 보호책임자
              </p>
              <p>성명: 주식회사 코어메이커스</p>
              <p>이메일: coremakers@coremakers.kr</p>
              <p className="mt-2 text-xs text-zinc-400">
                정보주체께서는 회사의 서비스를 이용하시면서 발생한 모든 개인정보
                보호 관련 문의, 불만처리, 피해구제 등에 관한 사항을 개인정보
                보호책임자에게 문의하실 수 있습니다.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-bold text-zinc-800 mb-2">
              6. 개인정보처리방침 변경
            </h2>
            <p>
              이 개인정보처리방침은 시행일로부터 적용되며, 법령 및 방침에 따른
              변경내용의 추가, 삭제 및 정정이 있는 경우에는 변경사항의 시행 7일
              전부터 공지사항을 통하여 고지할 것입니다.
            </p>
            <p className="mt-2 text-zinc-400 text-xs">시행일: 2024년 1월 1일</p>
          </section>
        </div>
      </div>
    </SharedPageLayout>
  );
};
