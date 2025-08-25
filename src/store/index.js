import { configureStore } from '@reduxjs/toolkit';

import xxReducer from './modules/xxSlice';

const store = configureStore({
    reducer: {
        xxx: xxReducer,
    },
});

export default store;
