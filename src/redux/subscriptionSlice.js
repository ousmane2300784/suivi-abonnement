import { createSlice } from "@reduxjs/toolkit";

const subscriptionSlice = createSlice({

  name: "subscription",

  initialState: {
    subscriptions: []
  },

  reducers: {

    addSubscription: (state, action) => {
      state.subscriptions.push(action.payload);
    },

    deleteSubscription: (state, action) => {
      state.subscriptions =
        state.subscriptions.filter(
          item => item.id !== action.payload
        );
    }

  }

});

export const {
  addSubscription,
  deleteSubscription
} = subscriptionSlice.actions;

export default subscriptionSlice.reducer;
