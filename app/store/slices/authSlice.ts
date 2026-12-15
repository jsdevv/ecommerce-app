import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AuthState} from '../../types/index';

const initialState: AuthState = {
    isAuthenticated: false,
    userEmail: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<string>) => {
            state.isAuthenticated = true;
            state.userEmail = action.payload;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.userEmail = null;
        }
    },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;   