import { Outlet, useLocation } from "react-router"
import Navbar from "../components/Navbar"
import { useQuery } from "@tanstack/react-query"
import { getMe } from "../api/auth.api"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { setUser } from "../slices/userSlice"

const AppLayout = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch()

  const { data } = useQuery({ 
    queryKey: ['me'], 
    queryFn: getMe,
    enabled: pathname !== "/login",
    retry : false,
    refetchOnWindowFocus: false
  });

  useEffect(()=>{
    if(data && data?.data?.data) {
      dispatch(setUser(data?.data?.data))
    }
  })

  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  )
}

export default AppLayout
