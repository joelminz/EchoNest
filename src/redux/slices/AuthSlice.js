import { createSlice } from "@reduxjs/toolkit"


const initialState= {
    name:'',
    email:'',
    password:'',
    user:null,
    error:null,
    loading:false,
    success:false
}

const authSlice= createSlice(
    {
        name:'auth',
        initialState,
        reducers:{
            loginStart:(state)=>{
                state.loading=true;
                state.error= null;
            },
            loginSuccess:(state, action)=>{
                state.error= false;
                state.success= true;
                state.user= action.payload;
                state.loading= false;
            },    
            loginFailure:(state, action)=>{
                state.error= action.payload;
                state.success= false;
                state.loading= false;

            },
            registerStart:(state)=>{
                state.loading= true;
                state.error= null;
            },
            registerSuccess:(state, action)=>{
                state.error=null;
                state.user= action.payload;
                state.success= true;
                state.loading= false;
            },
            registerFailure:(state, action)=>{
                state.error= action.payload;
                state.success= false;
                state.loading= false;
            }
        }
    }
)
export const {loginStart, loginSuccess, loginFailure, registerStart, registerSuccess, registerFailure}= authSlice.actions
export default authSlice.reducer