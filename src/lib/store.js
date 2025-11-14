import { create } from "zustand";

const useAppStore = create((set) => ({
  isLogin: false,
  setIsLogin: (isLogin) => set({ isLogin }),

  //   foo: false,
  //   setFoo: (foo) => set({ foo }),

  //   bar: false,
  //   setBar: (bar) => set({ bar }),
}));

export default useAppStore;
