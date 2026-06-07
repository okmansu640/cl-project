export type CategoryShortcutItemProps = {
  ariaLabel: string;
  href: string;
  primaryImageSrc: string;
  secondaryImageSrc: string;
  label: string;
  className: string;
};

export const CategoryShortcutItem = (props: CategoryShortcutItemProps) => {
  return (
    <li
      role="group"
      aria-label={props.ariaLabel}
      className={`list-none flex-shrink-0 ${props.className}`}
    >
      <a
        href={props.href}
        className="flex flex-col items-center no-underline group"
      >
        <div className="w-[72px] h-[72px] md:w-[100px] md:h-[100px] rounded-full bg-zinc-100 flex items-center justify-center overflow-hidden transition-transform duration-200 group-hover:scale-105">
          <img
            src={props.primaryImageSrc}
            className="hidden w-[60px] h-[60px] md:block md:w-[80px] md:h-[80px] object-contain"
            alt={props.label}
          />
          <img
            src={props.secondaryImageSrc}
            className="block w-[52px] h-[52px] object-contain md:hidden"
            alt={props.label}
          />
        </div>
        <p className="text-zinc-900 text-[11px] font-light leading-tight text-center mt-2 md:text-sm md:mt-3">
          {props.label}
        </p>
      </a>
    </li>
  );
};
