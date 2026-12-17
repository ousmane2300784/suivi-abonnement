import { create } from "zustand";

const useSubscriptionStore = create((set) => ({

  subscriptions: [],

  addSubscription: (sub) =>
    set((state) => ({
      subscriptions: [
        ...state.subscriptions,
        sub
      ]
    }))

}));
