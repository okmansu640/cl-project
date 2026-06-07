export type HeroSlideProps = {
  ariaLabel: string;
  href: string;
  primaryImageUrl: string;
  secondaryImageUrl: string;
  youtubeVideoUrl: string;
  vimeoVideoUrl: string;
  title: string;
  description: string;
  buttonText: string;
  position: "left" | "right" | "center";
  textAlign: "left" | "right" | "center";
  isActive: boolean;
  total: number;
};

const positionClass: Record<string, string> = {
  left: "items-start left-[8%]",
  right: "items-end right-[8%]",
  center: "items-center left-0 right-0 text-center mx-auto",
};

export const HeroSlide = (props: HeroSlideProps) => {
  const pos = positionClass[props.position] ?? positionClass.right;
  const textAlign =
    props.textAlign === "left"
      ? "text-left"
      : props.textAlign === "center"
        ? "text-center"
        : "text-right";

  return (
    <div
      role="group"
      aria-label={props.ariaLabel}
      style={{ width: `${100 / props.total}%` }}
      className="relative overflow-hidden flex-shrink-0"
    >
      <a href={props.href || undefined} className="block no-underline">
        <img
          src={props.primaryImageUrl}
          alt={props.title}
          className="hidden w-full align-top md:block"
        />
        <img
          src={props.secondaryImageUrl}
          alt={props.title}
          className="block w-full align-top md:hidden"
        />
      </a>

      {/* Text + Button overlay */}
      <div
        className={`absolute top-0 bottom-0 flex flex-col justify-center w-auto max-w-[40%] z-10 px-2 md:px-0 ${pos}`}
      >
        <div
          className={`transition-all duration-700 ${
            props.isActive
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          } ${textAlign}`}
        >
          <h2 className="text-white font-bold drop-shadow-lg text-[11px] leading-tight mb-1 md:text-2xl md:mb-3 md:leading-snug">
            {props.title}
          </h2>
          <p className="text-white/90 font-light drop-shadow text-[9px] leading-tight mb-2 md:text-sm md:mb-5">
            {props.description}
          </p>
          {props.buttonText && (
            <a
              href={props.href || undefined}
              className="inline-block bg-white/90 hover:bg-white text-zinc-900 font-semibold rounded-full transition-colors text-[8px] px-2 py-0.5 md:text-sm md:px-6 md:py-2.5"
            >
              {props.buttonText}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
