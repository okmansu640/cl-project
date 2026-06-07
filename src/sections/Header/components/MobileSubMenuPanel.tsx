export type MobileSubMenuPanelItem = {
  href: string;
  label: string;
  variant: string;
};

export type MobileSubMenuPanelProps = {
  rootVariant: string;
  spacingVariant: string;
  title?: string;
  items: MobileSubMenuPanelItem[];
};

export const MobileSubMenuPanel = (props: MobileSubMenuPanelProps) => {
  return (
    <div
      className={`caret-transparent outline-[3px] no-underline ${props.rootVariant === "open" ? "bg-white h-full absolute w-full z-[999] left-full top-0" : ""}`}
    >
      <div className="caret-transparent h-full outline-[3px] no-underline w-full">
        <div className="caret-transparent outline-[3px] no-underline">
          <div
            className={`box-border caret-transparent outline-[3px] no-underline ${
              props.spacingVariant === "desktopOffset"
                ? "pt-0 px-[9.375px] md:pt-[50px] md:px-8"
                : "pt-[50px] px-[9.375px] md:px-8"
            }`}
          >
            <div className="items-center caret-transparent text-zinc-900 flex text-base justify-center leading-4 outline-[3px] relative text-center no-underline w-full py-4 after:accent-auto after:caret-transparent after:text-zinc-900 after:block after:text-base after:not-italic after:normal-nums after:font-normal after:h-2 after:tracking-[normal] after:leading-4 after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-center after:no-underline after:indent-[0px] after:normal-case after:translate-y-[-4.5px] after:rotate-[135deg] after:visible after:w-2 after:border-zinc-900 after:mr-1 after:border-b after:border-separate after:border-r after:left-0 after:top-2/4 after:font-pretendard">
              {props.title ? (
                <span className="caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] no-underline">
                  {props.title}
                </span>
              ) : null}
            </div>
            <div className="caret-transparent outline-[3px] no-underline">
              <div className="caret-transparent outline-[3px] no-underline">
                <ul className="caret-transparent outline-[3px] no-underline pl-0">
                  {props.items.map((item) => (
                    <li
                      key={`${item.href}-${item.label}`}
                      className={`${
                        item.variant === "section"
                          ? "caret-transparent list-none outline-[3px] relative no-underline"
                          : item.variant === "productActive"
                            ? "caret-transparent list-none outline-[3px] no-underline hidden"
                            : "caret-transparent list-none outline-[3px] no-underline"
                      }`}
                    >
                      <a
                        href={item.href}
                        className={`${
                          item.variant === "section"
                            ? "caret-transparent text-zinc-900 inline-block text-sm leading-[19.6px] outline-[3px] no-underline py-2"
                            : "caret-transparent outline-[3px] no-underline hidden"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
