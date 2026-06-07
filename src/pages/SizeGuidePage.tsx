import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const posts = [
  { title: "Xlipper Fit Guide", date: "2026-02-04", isNotice: true },
  {
    title: "Xlipper 착용 가이드 - 남성 40대 - Xlipper Max 270",
    date: "2026-06-02",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 남성 30대 - Xlipper Max 280",
    date: "2026-05-07",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 여성 40대 - Xlipper Max 250",
    date: "2026-05-07",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 남성 30대 - Xlipper Max 270",
    date: "2026-04-30",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 남성 40대 - Xlipper Max 260",
    date: "2026-04-28",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 여성 20대 - Xlipper Max 240 ,Whale 230",
    date: "2026-04-22",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 남성 40대 - Xlipper Max 280",
    date: "2026-04-20",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 여성 60대 - Xlipper Signature 260",
    date: "2026-04-14",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 여성 10대 - Xlipper Max 230",
    date: "2026-04-14",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 여성 30대 - Xlipper Whale ,Signature 250",
    date: "2026-03-26",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 여성 30대 - Xlipper Max 230",
    date: "2026-03-19",
    isNotice: false,
  },
  {
    title: "Xlipper 착용 가이드 - 남성 40대 - Xlipper Flozy 270",
    date: "2026-03-19",
    isNotice: false,
  },
];

const thumbnails = [
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/77643a5dbd6db5d70eca8f02b1646a89.png",
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/1a6657a3cf468caab0a79c2b7dd0ad84.png",
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/b30a60cffcde48fbbf801e7cdb85795c.png",
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/54519376b3e526fdfebecb56f02fc748.png",
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/a412ba9ff611ad82c3fee51179fe6867.png",
  "https://c.animaapp.com/mq38aucc9K75Xv/assets/7fa013f42ba901220e01902aef570bc6.png",
];

export const SizeGuidePage = () => {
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
          <span className="text-zinc-600">사이즈 가이드</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          사이즈 가이드
        </h1>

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
                {post.isNotice && (
                  <span className="absolute top-2 left-2 z-10 bg-zinc-900 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                    공지
                  </span>
                )}
                <img
                  src={thumbnails[i % thumbnails.length]}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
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
          {[1, 2, 3].map((p) => (
            <button
              key={p}
              className={`w-8 h-8 border text-sm font-semibold ${p === 1 ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 text-zinc-500 hover:border-zinc-600"}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </SharedPageLayout>
  );
};
