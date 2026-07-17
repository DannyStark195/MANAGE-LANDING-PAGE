import Form from "./Form.jsx"
import logo from "../assets/images/logo-light.svg";

export default function Footer(){
    return (
        <footer className="bg-neutral-gray-950 px-3 py-6 flex justify-center md:px-10">
            <div className="">
                <div className="flex items-center">
                    <img src={logo} alt="logo" />
                </div>
                <Form />
            </div>
        </footer>
    )
}