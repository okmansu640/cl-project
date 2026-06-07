import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const posts = [
  {
    title: "스트레칭 조이 대표님이 알려주시는 웨일 착용법 !!",
    date: "2026-05-22",
  },
  { title: "육상선수가 Pick! 한 발회복템 엑슬리퍼", date: "2026-05-22" },
  {
    title: "17년 경력의 물리치료사가 선택한 단 하나의 신발 엑슬리퍼",
    date: "2026-05-21",
  },
  { title: "전문가들이 선택한 리커버리의 기준 엑슬리퍼", date: "2026-05-21" },
  {
    title: "현직 간호사들이 적극 추천하는 편안한 신발. 엑슬리퍼",
    date: "2026-05-21",
  },
  { title: "필라테스 대표 원장님의 선택 ! 엑슬리퍼", date: "2026-05-21" },
  { title: "주짓수 선수들이 먼저 선택한 이유, 엑슬리퍼", date: "2026-05-21" },
  {
    title: "왕복 1시간 출퇴근 직장인 추천신발은 !!? 엑슬리퍼",
    date: "2026-05-21",
  },
  { title: "태권도 선수들이 신는 신발은 ? 엑슬리퍼", date: "2026-05-21" },
  { title: "간호사가 추천하는 인생 간호화는!? 엑슬리퍼", date: "2026-05-21" },
];

const thumbnails = [
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/b30a60cffcde48fbbf801e7cdb85795c.png",
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/77643a5dbd6db5d70eca8f02b1646a89.png",
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/54519376b3e526fdfebecb56f02fc748.png",
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/1a6657a3cf468caab0a79c2b7dd0ad84.png",
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/a412ba9ff611ad82c3fee51179fe6867.png",
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/7fa013f42ba901220e01902aef570bc6.png",
];

export const CrewPage = () => {
  return (
    <SharedPageLayout>
      <div className="max-w-[1480px] mx-auto px-4 md:px-8 py-10">
        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-2 pb-4 border-b border-zinc-200">
          Xlipper crew
        </h1>
        <p className="text-sm text-zinc-500 mb-8">
          엑슬리퍼를 선택한 전문가들의 이야기
        </p>

        {/* View toggle */}
        <div className="flex gap-2 mb-6 text-xs">
          <button className="px-3 py-1.5 border border-zinc-900 bg-zinc-900 text-white font-semibold">
            이미지형
          </button>
          <button className="px-3 py-1.5 border border-zinc-300 text-zinc-500 hover:border-zinc-600 hover:text-zinc-700 transition-colors">
            리스트형
          </button>
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
          {posts.map((post, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg bg-zinc-100 aspect-square mb-2">
                <img
                  src={thumbnails[i % thumbnails.length]}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
              <p className="text-xs font-semibold text-zinc-800 leading-snug mb-1 line-clamp-2">
                {post.title}
              </p>
              <p className="text-[11px] text-zinc-400">{post.date}</p>
            </div>
          ))}
        </div>

        {/* Search bar */}
        <div className="border-t border-zinc-200 pt-6">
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
