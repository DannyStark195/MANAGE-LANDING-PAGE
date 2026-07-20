import NavBar from "./NavBar.jsx"
import logo from "../assets/images/logo.svg";
function Header(){
    return (
        <header className="relative flex justify-between py-10 container mx-auto max-w-6xl px-3">
            <div className="flex items-center">
                <img src={logo} alt="logo" />
            </div>
            <NavBar />
        </header>
    )
}

export default Header