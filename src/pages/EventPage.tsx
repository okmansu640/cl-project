import { useQuery } from "@animaapp/playground-react-sdk";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const FALLBACK_EVENTS = [
  {
    id: "3",
    no: 3,
    title: "퍼스널 체크 서비스 with 엑슬리퍼 (Hustle Pace)",
    author: "엑슬리퍼 Xlipper",
    date: "2026-04-21",
    views: 125,
  },
  {
    id: "2",
    no: 2,
    title: "엑슬리퍼가 사단법인 마음지키미의 캠페인과 함께합니다!",
    author: "엑슬리퍼 Xlipper",
    date: "2026-04-17",
    views: 11,
  },
  {
    id: "1",
    no: 1,
    title: "EVENT🔥엑슬리퍼와 함께한 순간들 공유하고 적립금 받자 !!",
    author: "엑슬리퍼 Xlipper",
    date: "2026-03-05",
    views: 723,
  },
];

export const EventPage = () => {
  const { data: dbEvents, isPending } = useQuery("Event", {
    orderBy: { date: "desc" },
  });

  const events =
    !isPending && dbEvents && dbEvents.length > 0
      ? dbEvents.map((e, i) => ({
          id: e.id,
          no: dbEvents.length - i,
          title: e.title,
          author: e.author,
          date: new Date(e.date).toISOString().slice(0, 10),
          views: e.views,
        }))
      : FALLBACK_EVENTS;

  return (
    <SharedPageLayout>
      <div className="max-w-[1480px] mx-auto px-4 md:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-zinc-400 mb-6">
          <a href="/" className="hover:text-zinc-700">
            홈
          </a>
          <span className="mx-1">{">"}</span>
          <span>게시판</span>
          <span className="mx-1">{">"}</span>
          <span className="text-zinc-600">이벤트</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          이벤트
        </h1>

        {/* Table */}
        <div className="w-full overflow-x-auto">
          {isPending ? (
            <div className="flex justify-center items-center py-16 text-zinc-400 text-sm">
              로딩 중...
            </div>
          ) : (
            <table className="w-full text-sm text-zinc-700 border-t border-zinc-200">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs text-zinc-500">
                  <th className="py-3 px-3 text-center font-semibold w-14">
                    번호
                  </th>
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
                {events.map((ev) => (
                  <tr
                    key={ev.id}
                    className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors cursor-pointer"
                  >
                    <td className="py-4 px-3 text-center text-zinc-400 text-xs">
                      {ev.no}
                    </td>
                    <td className="py-4 px-3">
                      <span className="font-medium hover:text-zinc-500 transition-colors">
                        {ev.title}
                      </span>
                    </td>
                    <td className="py-4 px-3 text-center text-xs text-zinc-400 hidden md:table-cell">
                      {ev.author}
                    </td>
                    <td className="py-4 px-3 text-center text-xs text-zinc-400 hidden md:table-cell">
                      {ev.date}
                    </td>
                    <td className="py-4 px-3 text-center text-xs text-zinc-400 hidden md:table-cell">
                      {ev.views}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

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

        {/* Pagination */}
        <div className="flex justify-center mt-8 gap-1">
          <button className="w-8 h-8 border border-zinc-900 bg-zinc-900 text-white text-sm font-semibold">
            1
          </button>
        </div>
      </div>
    </SharedPageLayout>
  );
};
