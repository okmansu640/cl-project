import { useState } from "react";
import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const NOTICES = [
  {
    id: 8,
    title: "[필독] EVA 소재 제품 변형/변색 관련 안내 (고온 보관 주의)",
    date: "2026-05-20",
    views: 312,
    isNotice: true,
  },
  {
    id: 7,
    title: "[공지] 2026년 설 연휴 배송 및 고객센터 휴무 안내",
    date: "2026-01-20",
    views: 489,
    isNotice: true,
  },
  {
    id: 6,
    title: "[안내] 구매 후기 작성 시 적립금 지급 안내",
    date: "2025-12-05",
    views: 276,
    isNotice: false,
  },
  {
    id: 5,
    title: "[공지] 개인정보처리방침 개정 안내 (2025.11.01 시행)",
    date: "2025-10-28",
    views: 134,
    isNotice: false,
  },
  {
    id: 4,
    title: "[배송 안내] 택배사 변경 안내 (로젠택배 → 한진택배 병행 운영)",
    date: "2025-09-10",
    views: 208,
    isNotice: false,
  },
  {
    id: 3,
    title: "[필독] 교환/반품 처리 기준 및 절차 안내",
    date: "2025-08-01",
    views: 591,
    isNotice: false,
  },
  {
    id: 2,
    title: "[공지] 엑슬리퍼 공식 인스타그램 오픈 안내",
    date: "2025-07-15",
    views: 177,
    isNotice: false,
  },
  {
    id: 1,
    title: "[공지] 엑슬리퍼 공식 쇼핑몰 오픈 안내",
    date: "2025-06-01",
    views: 834,
    isNotice: false,
  },
];

export const NoticePage = () => {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <SharedPageLayout>
      <div className="max-w-[1480px] mx-auto px-4 md:px-8 py-10">
        <nav className="text-xs text-zinc-400 mb-6 flex items-center gap-1">
          <Link to="/" className="hover:text-zinc-700">
            홈
          </Link>
          <span>{">"}</span>
          <span>게시판</span>
          <span>{">"}</span>
          <span className="text-zinc-600">공지사항</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          공지사항
        </h1>

        <table className="w-full text-sm text-zinc-700 border-t border-zinc-200">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50 text-xs text-zinc-500">
              <th className="py-3 px-3 text-center font-semibold w-14">번호</th>
              <th className="py-3 px-3 text-left font-semibold">제목</th>
              <th className="py-3 px-3 text-center font-semibold w-32 hidden md:table-cell">
                작성자
              </th>
              <th className="py-3 px-3 text-center font-semibold w-28 hidden md:table-cell">
                작성일
              </th>
              <th className="py-3 px-3 text-center font-semibold w-16 hidden md:table-cell">
                조회
              </th>
            </tr>
          </thead>
          <tbody>
            {NOTICES.map((n) => (
              <>
                <tr
                  key={n.id}
                  onClick={() => setOpenId(openId === n.id ? null : n.id)}
                  className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors cursor-pointer"
                >
                  <td className="py-4 px-3 text-center">
                    {n.isNotice ? (
                      <span className="inline-block bg-zinc-900 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        공지
                      </span>
                    ) : (
                      <span className="text-zinc-400 text-xs">{n.id}</span>
                    )}
                  </td>
                  <td className="py-4 px-3">
                    <span className="font-medium hover:text-zinc-500 transition-colors">
                      {n.title}
                    </span>
                    {openId === n.id && (
                      <span className="ml-2 text-zinc-300 text-xs">▲</span>
                    )}
                  </td>
                  <td className="py-4 px-3 text-center text-xs text-zinc-400 hidden md:table-cell">
                    엑슬리퍼 Xlipper
                  </td>
                  <td className="py-4 px-3 text-center text-xs text-zinc-400 hidden md:table-cell">
                    {n.date}
                  </td>
                  <td className="py-4 px-3 text-center text-xs text-zinc-400 hidden md:table-cell">
                    {n.views}
                  </td>
                </tr>
                {openId === n.id && (
                  <tr
                    key={`${n.id}-detail`}
                    className="border-b border-zinc-100 bg-zinc-50"
                  >
                    <td
                      colSpan={5}
                      className="px-6 py-6 text-sm text-zinc-600 leading-relaxed"
                    >
                      <p className="font-semibold text-zinc-900 mb-3">
                        {n.title}
                      </p>
                      <p>안녕하세요, 엑슬리퍼 Xlipper 입니다.</p>
                      <p className="mt-2">
                        본 공지사항의 상세 내용을 확인해주시기 바랍니다.
                        문의사항이 있으신 경우 카카오톡 채널 또는
                        고객센터(070-8211-1914)로 연락주시기 바랍니다.
                      </p>
                      <p className="mt-4 text-xs text-zinc-400">감사합니다.</p>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>

        {/* Search */}
        <div className="border-t border-zinc-200 pt-6 mt-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="flex gap-1">
              {["일주일", "한달", "세달", "전체"].map((t) => (
                <button
                  key={t}
                  className="px-2.5 py-1.5 border border-zinc-300 text-zinc-500 hover:border-zinc-600 hover:text-zinc-700 transition-colors"
                >
                  {t}
                </button>
              ))}
            </div>
            <select className="border border-zinc-300 text-zinc-500 px-2 py-1.5 text-xs">
              {["제목", "내용", "글쓴이"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="검색"
              className="border border-zinc-300 px-3 py-1.5 text-xs w-36 outline-none focus:border-zinc-600"
            />
            <button className="px-4 py-1.5 bg-zinc-900 text-white text-xs font-semibold">
              찾기
            </button>
          </div>
        </div>

        <div className="flex justify-center mt-8 gap-1">
          <button className="w-8 h-8 border border-zinc-900 bg-zinc-900 text-white text-sm font-semibold">
            1
          </button>
        </div>
      </div>
    </SharedPageLayout>
  );
};
