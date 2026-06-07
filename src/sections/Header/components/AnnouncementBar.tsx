export const AnnouncementBar = () => {
  const items = [
    "가장 편안한 순간을 공유하세요. 100% 당첨 ",
    "11시 이전 결제시 오늘 출발!",
    "가장 편안한 순간을 공유하세요. 100% 당첨 ",
    "11시 이전 결제시 오늘 출발!",
  ];

  return (
    <section className="caret-transparent h-10 outline-[3px] no-underline w-full overflow-hidden relative">
      {/* Close icon */}
      <div className="caret-transparent mix-blend-difference outline-[3px] absolute no-underline translate-y-[-50.0%] right-[9.375px] top-2/4 md:right-8 z-10">
        <img
          src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-1.svg"
          alt="Icon"
          className="box-border caret-transparent inline outline-[3px] no-underline align-baseline w-4"
        />
      </div>

      {/* Scrolling track — doubled items for seamless loop */}
      <div className="flex h-10 w-max animate-marquee">
        {[...items, ...items].map((text, idx) => (
          <div
            key={idx}
            className="caret-transparent text-xs h-10 min-h-[auto] min-w-[auto] outline-[3px] no-underline text-nowrap"
          >
            <a
              href=""
              className="items-center bg-zinc-900 caret-transparent text-white flex text-xs h-10 justify-center outline-[3px] no-underline text-nowrap w-full px-10 md:text-sm md:px-16"
            >
              {text}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
