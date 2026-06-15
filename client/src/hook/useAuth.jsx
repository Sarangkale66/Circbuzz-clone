import { useQuery } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router";
import { getMe } from "../api/auth.api";
import { useEffect } from "react";
import { setUser } from "../slices/userSlice";

const useAuth = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch()
  const navigate = useNavigate();

  const { data } = useQuery({ 
    queryKey: ['me'], 
    queryFn: getMe,
    enabled: pathname !== "/login",
    staleTime: 15 * 60 *60,
    gcTime: 30 * 60 * 60,
    retry : false,
    refetchOnWindowFocus: false
  });

  useEffect(()=>{
    if(!data) return;

    const me = data?.data;
    
    if(me?.data) {
      dispatch(setUser(me?.data))  
    }

    if(me && pathname.startsWith('/admin') && me?.message === 'User Verified') {
      if(me.data.role !== 'SCORER'){ navigate('/admin') } 
      else navigate('/')
    }

  },[data, pathname, dispatch, navigate]);

  return {
    pathname
  }
}

export default useAuth
