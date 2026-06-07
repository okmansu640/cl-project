export type BannerSlideProps = {
  ariaLabel: string;
  href: string;
  primaryImageSrc: string;
  secondaryImageSrc: string;
};

export const BannerSlide = (props: BannerSlideProps) => {
  return (
    <li
      role="group"
      aria-label={props.ariaLabel}
      className="caret-transparent block shrink-0 h-full list-none min-h-[auto] min-w-[auto] outline-[3px] relative no-underline w-full mr-0"
    >
      <a
        href={props.href}
        className="caret-transparent block outline-[3px] relative no-underline overflow-hidden"
      >
        <div className="caret-transparent outline-[3px] no-underline overflow-hidden rounded-[15px]">
          <img
            src={props.primaryImageSrc}
            className="box-border caret-transparent hidden max-w-full outline-[3px] no-underline align-top w-full md:block"
          />
          <img
            src={props.secondaryImageSrc}
            className="box-border caret-transparent block max-w-full outline-[3px] no-underline align-top w-full md:hidden"
          />
        </div>
        <div className="caret-transparent hidden outline-[3px] absolute text-center no-underline right-[3.75px] top-2/4 md:block md:right-[12.8px]">
          <h2 className="caret-transparent text-zinc-900 hidden text-base font-semibold leading-[22.4px] outline-[3px] no-underline"></h2>
          <p className="caret-transparent text-zinc-900 hidden text-base font-light leading-[22.4px] outline-[3px] no-underline mt-1.5"></p>
          <div className="items-center bg-zinc-900 box-border caret-transparent text-white hidden h-[35px] outline-[3px] no-underline overflow-hidden mt-1.5 rounded-lg">
            <span className="items-center bg-white box-border caret-transparent text-zinc-900 flex text-sm h-[35px] justify-center outline-[3px] no-underline w-full px-3"></span>
          </div>
        </div>
        <div className="caret-transparent block outline-[3px] absolute text-center no-underline left-2/4 bottom-[3.75px] md:hidden md:bottom-[12.8px]">
          <h2 className="caret-transparent text-zinc-900 hidden text-base font-semibold leading-[22.4px] outline-[3px] no-underline"></h2>
          <p className="caret-transparent text-zinc-900 hidden text-base font-light leading-[22.4px] outline-[3px] no-underline mt-1.5"></p>
          <div className="items-center bg-zinc-900 box-border caret-transparent text-white hidden h-[35px] outline-[3px] no-underline overflow-hidden mt-1.5 rounded-lg">
            <span className="items-center bg-white box-border caret-transparent text-zinc-900 flex text-sm h-[35px] justify-center outline-[3px] no-underline w-full px-3"></span>
          </div>
        </div>
      </a>
    </li>
  );
};
