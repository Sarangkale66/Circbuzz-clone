import { Outlet } from "react-router"
import Navbar from "../components/Navbar"
import useAuth from "../hook/useAuth"

const AdminLayout = () => {
  const  { pathname } = useAuth();
  
  return (
    <div>
      { pathname!=="/login" && <Navbar/> }
      <Outlet/>
    </div>
  )
}

export default AdminLayout
