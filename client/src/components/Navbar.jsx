import { useSelector } from "react-redux"
import { NavLink } from "react-router"

const Navbar = () => {
  const user = useSelector((state)=> state.user);
  return (
    <nav className="py-5 px-10 w-full flex items-center justify-between bg-red-100">
      <div className="flex gap-10">
        <NavLink className={({ isActive }) => isActive ? "underline" : "" } to={"/"}>Home</NavLink>
        <NavLink className={({ isActive }) => isActive ? "underline" : "" } to={"/login"}>Login</NavLink>
        <NavLink className={({ isActive }) => isActive ? "underline" : "" } to={"/admin"}>Admin</NavLink>
      </div>
      <div className="h-10 w-10 rounded-full overflow-hidden bg-white">
        <img src={user.picture || "https://px.pixxo.io/test/user.png"} alt="me" className="object-fit h-full w-full" />
      </div>
    </nav>
  )
}

export default Navbar;
