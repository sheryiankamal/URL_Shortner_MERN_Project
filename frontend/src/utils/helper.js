import { redirect } from '@tanstack/react-router';
import { getCurrUser } from '../api/User.api.js';
import { login } from '../store/slice/authSlice.js';

export const checkAuth= async({context})=>{
   
   try{
     const {queryClient, store} = context;
     const user =await queryClient.ensureQueryData({
        queryKey: ['currentUser'],
        queryFn: getCurrUser,
     });
     if(!user) return false;
     store.dispatch(login(user));
     const {isAuthenticated}= store.getState().auth;
     if(!isAuthenticated) return false;
     return true;

   }catch(e){
     return redirect({to: '/auth'});
   }
}