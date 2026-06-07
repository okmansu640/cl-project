export type PromoPopupSlideProps = {
  ariaLabel: string;
  href: string;
  primaryImageSrc: string;
  secondaryImageSrc: string;
  contentClassName: string;
  contentTextClassName: string;
  title: string;
  description: string;
  linkContainerClassName: string;
  linkText: string;
  linkTextClassName: string;
  secondaryContentClassName: string;
  secondaryTitle: string;
  secondaryDescription: string;
  secondaryLinkText: string;
  secondaryLinkTextClassName: string;
};

export const PromoPopupSlide = (props: PromoPopupSlideProps) => {
  return (
    <div
      role="group"
      aria-label={props.ariaLabel}
      className="caret-transparent shrink-0 h-full min-h-[auto] min-w-[auto] outline-[3px] relative no-underline w-[336px] md:w-[498px]"
    >
      <a
        href={props.href}
        className="caret-transparent outline-[3px] no-underline"
      >
        <div className="caret-transparent outline-[3px] no-underline">
          <img
            src={props.primaryImageSrc}
            className="box-border caret-transparent hidden max-w-full outline-[3px] no-underline align-top md:block"
          />
          <img
            src={props.secondaryImageSrc}
            className="box-border caret-transparent block max-w-full outline-[3px] no-underline align-top md:hidden"
          />
        </div>
        <div
          className={`caret-transparent hidden outline-[3px] absolute no-underline md:block ${props.contentClassName}`}
        >
          <h2
            className={`caret-transparent text-lg font-semibold leading-[21.6px] outline-[3px] no-underline mb-3 md:text-2xl md:leading-[28.8px] ${props.contentTextClassName}`}
          >
            {props.title}
          </h2>
          <p
            className={`caret-transparent text-sm leading-[19.6px] outline-[3px] no-underline mb-6 md:text-lg md:leading-[25.2px] ${props.contentTextClassName}`}
          >
            {props.description}
          </p>
          <div
            className={`items-center box-border caret-transparent text-white h-[35px] outline-[3px] no-underline overflow-hidden rounded-lg ${props.linkContainerClassName}`}
          >
            <p
              className={`items-center bg-white box-border caret-transparent flex text-sm h-[35px] justify-center leading-[16.8px] outline-[3px] no-underline w-full px-3 ${props.linkTextClassName}`}
            >
              {props.linkText}
            </p>
          </div>
        </div>
        <div
          className={`caret-transparent block outline-[3px] absolute no-underline md:hidden ${props.secondaryContentClassName}`}
        >
          <h2
            className={`caret-transparent text-lg font-semibold leading-[21.6px] outline-[3px] no-underline mb-3 md:text-2xl md:leading-[28.8px] ${props.contentTextClassName}`}
          >
            {props.secondaryTitle}
          </h2>
          <p
            className={`caret-transparent text-sm leading-[19.6px] outline-[3px] no-underline mb-6 md:text-lg md:leading-[25.2px] ${props.contentTextClassName}`}
          >
            {props.secondaryDescription}
          </p>
          <div
            className={`items-center box-border caret-transparent text-white h-[35px] outline-[3px] no-underline overflow-hidden rounded-lg ${props.linkContainerClassName}`}
          >
            <p
              className={`items-center bg-white box-border caret-transparent flex text-sm h-[35px] justify-center leading-[16.8px] outline-[3px] no-underline w-full px-3 ${props.secondaryLinkTextClassName}`}
            >
              {props.secondaryLinkText}
            </p>
          </div>
        </div>
      </a>
    </div>
  );
};
