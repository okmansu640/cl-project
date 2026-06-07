export type InstagramPostProps = {
  ariaLabel: string;
  href: string;
  primaryImageSrc: string;
  secondaryImageSrc: string;
};

export const InstagramPost = (props: InstagramPostProps) => {
  return (
    <div
      role="group"
      aria-label={props.ariaLabel}
      className="caret-transparent shrink-0 h-full min-h-[auto] min-w-[auto] outline-[3px] relative no-underline w-full mr-0"
    >
      <div className="caret-transparent outline-[3px] no-underline overflow-hidden rounded-[15px]">
        <a
          href={props.href}
          className="caret-transparent block outline-[3px] relative no-underline overflow-hidden"
        >
          <img
            src={props.primaryImageSrc}
            className="box-border caret-transparent max-w-full outline-[3px] no-underline align-top w-full"
          />
          <img
            src={props.secondaryImageSrc}
            className="box-border caret-transparent hidden max-w-full outline-[3px] no-underline align-top w-full"
          />
        </a>
      </div>
    </div>
  );
};
