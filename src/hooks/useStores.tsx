import { createContext, useContext } from "react";
import { userStore, type TUserStore } from "../stores/UserStore";

export type RootStore = {
  userStore: TUserStore;
};

const rootStore: RootStore = {
  userStore,
};

const StoresContext = createContext<RootStore | null>(null);

export const StoresProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  return (
    <StoresContext.Provider value={rootStore}>
      {children}
    </StoresContext.Provider>
  );
};

export const useStores = (): RootStore => {
  const context = useContext(StoresContext);
  if (!context) {
    throw new Error("useStores must be used within a StoresProvider");
  }
  return context;
};
