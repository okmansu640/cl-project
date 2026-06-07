import { useUI } from "@/contexts/UIContext";

export const MenuButton = () => {
  const { menuOpen, setMenuOpen } = useUI();
  return (
    <div className="items-center caret-transparent flex outline-[3px] no-underline md:[align-items:normal] md:block">
      <button
        aria-label="Main Menu"
        onClick={() => setMenuOpen(!menuOpen)}
        className="bg-transparent caret-transparent flex text-[13.3333px] min-h-[auto] min-w-[auto] outline-[3px] text-center no-underline p-0 md:min-h-0 md:min-w-0"
      >
        <img
          src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-2.svg"
          alt="Icon"
          className="box-border caret-transparent text-zinc-900 h-[25px] outline-[3px] no-underline align-baseline w-[25px]"
        />
      </button>
    </div>
  );
};
