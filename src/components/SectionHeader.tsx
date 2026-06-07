export type SectionHeaderProps = {
  variant: string;
  title: string;
  subtitle: string;
  linkHref: string;
  linkText: string;
  imageSrc: string;
  imageAlt: string;
};

export const SectionHeader = (props: SectionHeaderProps) => {
  if (props.variant === "best") {
    return (
      <div className="caret-transparent outline-[3px] no-underline pb-6">
        <h2 className="caret-transparent text-zinc-900 text-lg font-semibold leading-[25.2px] outline-[3px] text-center no-underline md:text-2xl md:leading-[33.6px]">
          {props.title}
          <span className="caret-transparent text-zinc-600 block text-sm font-light leading-[19.6px] outline-[3px] no-underline mt-1 md:text-base md:leading-[22.4px]">
            {props.subtitle}
          </span>
        </h2>
        <span className="caret-transparent text-zinc-600 hidden text-sm font-light leading-[19.6px] outline-[3px] text-center no-underline mt-1 md:text-base md:leading-[22.4px]">
          <img
            src={props.imageSrc}
            alt={props.imageAlt}
            className="box-border caret-transparent inline text-sm leading-[19.6px] max-w-full outline-[3px] no-underline md:text-base md:leading-[22.4px]"
          />
        </span>
      </div>
    );
  }

  if (props.variant === "review") {
    return (
      <div className="caret-transparent outline-[3px] no-underline pb-6">
        <div className="caret-transparent outline-[3px] text-center no-underline">
          <h2 className="caret-transparent text-zinc-900 text-2xl font-semibold leading-[33.6px] outline-[3px] no-underline">
            {props.title}
          </h2>
          <span className="caret-transparent text-zinc-500 block text-base font-light leading-[22.4px] outline-[3px] no-underline mt-1">
            {props.subtitle}
          </span>
        </div>
      </div>
    );
  }

  if (props.variant === "instagram") {
    return (
      <div
        title="slide"
        className="caret-transparent outline-[3px] no-underline pb-6"
      >
        <h2 className="caret-transparent text-zinc-900 text-lg font-semibold leading-[25.2px] outline-[3px] text-center no-underline md:text-2xl md:leading-[33.6px]">
          {props.title}
        </h2>
        <a
          href={props.linkHref}
          className="caret-transparent text-zinc-500 block text-sm font-light leading-[19.6px] outline-[3px] text-center no-underline mt-1 md:text-base md:leading-[22.4px]"
        >
          {props.linkText}
        </a>
      </div>
    );
  }

  return (
    <div className="caret-transparent outline-[3px] no-underline pb-6">
      <h2 className="caret-transparent text-zinc-900 text-lg font-semibold leading-[25.2px] outline-[3px] text-center no-underline md:text-2xl md:leading-[33.6px]">
        {props.title}
      </h2>
      <p className="caret-transparent text-zinc-700 text-sm font-light leading-[19.6px] outline-[3px] text-center no-underline mt-1 md:text-base md:leading-[22.4px]">
        {props.subtitle}
      </p>
    </div>
  );
};
