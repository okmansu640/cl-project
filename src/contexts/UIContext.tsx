import { createContext, useContext, useState } from "react";

type UIContextType = {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
};

const UIContext = createContext<UIContextType>({
  menuOpen: false,
  setMenuOpen: () => {},
  searchOpen: false,
  setSearchOpen: () => {},
});

export const UIProvider = ({ children }: { children: React.ReactNode }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <UIContext.Provider
      value={{ menuOpen, setMenuOpen, searchOpen, setSearchOpen }}
    >
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);
