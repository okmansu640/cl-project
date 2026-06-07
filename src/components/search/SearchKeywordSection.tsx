export type SearchKeywordSectionProps = {
  title: string;
  contentWrapperClassName: string;
  listClassName: string;
  variant: string;
  href: string;
  emptyText: string;
};

export const SearchKeywordSection = (props: SearchKeywordSectionProps) => {
  return (
    <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] no-underline w-full mx-auto px-[9.375px] md:px-8">
      <div className="caret-transparent outline-[3px] no-underline mb-6">
        <h2 className="caret-transparent text-zinc-900 text-lg font-semibold leading-[25.2px] outline-[3px] no-underline">
          {props.title}
        </h2>
      </div>
      <div className={props.contentWrapperClassName}>
        <ul className={props.listClassName}>
          {props.variant === "popular" ? (
            <li className="items-center caret-transparent list-none min-h-[auto] min-w-[auto] outline-[3px] no-underline gap-x-2 flex gap-y-2 before:accent-auto before:items-center before:caret-transparent before:text-red-700 before:flex before:text-sm before:not-italic before:normal-nums before:font-normal before:h-4 before:justify-center before:tracking-[normal] before:leading-[14px] before:list-outside before:list-none before:min-h-[auto] before:min-w-[auto] before:outline-[3px] before:pointer-events-auto before:text-start before:no-underline before:indent-[0px] before:normal-case before:visible before:w-4 before:border-separate before:font-pretendard">
              <a
                href={props.href}
                className="caret-transparent text-zinc-900 block text-sm leading-[19.6px] min-h-[auto] min-w-[auto] outline-[3px] no-underline"
              >
                <span className="caret-transparent outline-[3px] no-underline"></span>
              </a>
            </li>
          ) : props.variant === "recent" ? (
            <li className="items-center caret-transparent list-none min-h-[auto] min-w-[auto] outline-[3px] no-underline grid grid-cols-[1fr_14px] rounded-[15px]">
              {props.emptyText}
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  );
};
