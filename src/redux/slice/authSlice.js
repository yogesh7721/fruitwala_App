import { createSlice } from "@reduxjs/toolkit";
import { authApi } from "../apis/authApi";

const authSlice = createSlice({
    name: "authSlice",
    initialState: { userId: null },
    reducers: {},
    extraReducers: builder => builder
        .addMatcher(authApi.endpoints.UserLogin.matchFulfilled, (state, { payload }) => {
            state.userId = payload.userId
        })
        .addMatcher(authApi.endpoints.UserLogout.matchFulfilled, (state, { payload }) => {
            state.userId = null
        })
})

export const { invalidate } = authSlice.actions
export default authSlice.reducer






// import { createSlice } from "@reduxjs/toolkit";
// import { authApi } from "../apis/authApi";

// const authSlice = createSlice({
//     name: "authSlice",
//     initialState: {
//         user: null,
//         userId: null,
//         token: null,
//     },
//     reducers: {
//         logoutUser: (state) => {
//             state.user = null;
//             state.userId = null;
//             state.token = null;
//         },
//     },
//     extraReducers: (builder) => {
//         builder
//             .addMatcher(authApi.endpoints.UserLogin.matchFulfilled, (state, { payload }) => {
//                 console.log("Login payload ===>", payload);

//                 // जर backend ने full user object पाठवलं असेल
//                 if (payload.user) {
//                     state.user = payload.user;
//                     state.userId = payload.user._id;
//                 }
//                 // जर backend ने फक्त userId आणि काही fields दिले असतील
//                 else if (payload.userId) {
//                     state.user = {
//                         _id: payload.userId,
//                         name: payload.name ?? null,
//                         contact: payload.contact ?? null,
//                     };
//                     state.userId = payload.userId;
//                 }

//                 state.token = payload.token ?? null;
//             })
//             .addMatcher(authApi.endpoints.UserLogout.matchFulfilled, (state) => {
//                 state.user = null;
//                 state.userId = null;
//                 state.token = null;
//             });
//     },
// });

// export const { logoutUser } = authSlice.actions;
// export default authSlice.reducer;
