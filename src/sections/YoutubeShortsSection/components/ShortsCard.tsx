export type ShortsCardProps = {
  ariaLabel: string;
  href: string;
  firstImageSrc: string;
  secondImageSrc: string;
  cardVariantClassName: string;
  mediaWrapperClassName: string;
  iframeSrc?: string;
};

export const ShortsCard = (props: ShortsCardProps) => {
  return (
    <div
      role="group"
      aria-label={props.ariaLabel}
      className="caret-transparent shrink-0 h-full min-h-[auto] min-w-[auto] outline-[3px] relative no-underline w-full mr-0"
    >
      <a
        href={props.href}
        className="caret-transparent block outline-[3px] no-underline w-full z-[2]"
      >
        <div className="caret-transparent outline-[3px] relative no-underline overflow-hidden pb-[177%]">
          <div className="items-center caret-transparent flex outline-[3px] absolute no-underline overflow-hidden rounded-[15px] inset-0">
            <div
              className={`caret-transparent min-h-[auto] min-w-[auto] outline-[3px] no-underline overflow-hidden rounded-[15px] ${props.cardVariantClassName}`}
            >
              <div className={`${props.mediaWrapperClassName} relative z-0`}>
                <img
                  src={props.firstImageSrc}
                  className="box-border caret-transparent hidden max-w-full outline-[3px] no-underline align-top w-full md:block"
                />
                <img
                  src={props.secondImageSrc}
                  className="box-border caret-transparent block max-w-full outline-[3px] no-underline align-top w-full md:hidden"
                />
              </div>
              {props.iframeSrc ? (
                <iframe
                  src={props.iframeSrc}
                  className="caret-black h-auto outline-0 static transform-none align-middle w-auto left-auto top-auto md:aspect-auto md:caret-transparent md:h-[calc(100%_+_100px)] md:outline-[3px] md:overscroll-x-auto md:overscroll-y-auto md:absolute md:snap-align-none md:snap-normal md:snap-none md:no-underline md:decoration-auto md:underline-offset-auto md:translate-x-[-50.0%] md:translate-y-[-50.0%] md:align-baseline md:w-[calc(100%_+_100px)] md:z-10 md:[mask-position:0%] md:scroll-m-0 md:scroll-p-[auto] md:left-2/4 md:top-2/4"
                ></iframe>
              ) : null}
            </div>
          </div>
        </div>
      </a>
    </div>
  );
};
