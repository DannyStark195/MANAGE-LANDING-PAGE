import NavBar from "./NavBar.jsx"
import logo from "../assets/images/logo.svg";
function Header(){
    return (
        <header className="flex justify-between py-10">
            <div className="flex items-center">
                <img src={logo} alt="logo" />
            </div>
            <NavBar />
        </header>
    )
}

export default Header