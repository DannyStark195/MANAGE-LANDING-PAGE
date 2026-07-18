import Form from "./Form.jsx"
import logo from "../assets/images/logo-light.svg";
import facebookIcon from "../assets/images/icon-facebook.svg"
import youtubeIcon from "../assets/images/icon-youtube.svg"
import instagramIcon from "../assets/images/icon-instagram.svg"
import twitterIcon from "../assets/images/icon-twitter.svg"
import pinterestIcon from "../assets/images/icon-pinterest.svg"


export default function Footer(){
    return (
        <footer className="text-white bg-neutral-gray-950 py-10 flex justify-center md:px-10">
            <div className="">
                <Form />
                <div className="flex justify-around gap-10">
                    <ul className="flex flex-col gap-3">
                       <li><a href="">Home</a></li>
                       <li><a href="">Pricing</a></li>
                       <li><a href="">Products</a></li>
                       <li><a href="">About Us</a></li>
                    </ul>
                    <ul className="flex flex-col gap-3">
                        <li><a href="">Careers</a></li>
                        <li><a href="">Community</a></li>
                        <li><a href="">Privacy Policy</a></li>
                    </ul>
                </div>
                <div>
                    <div className="flex justify-center gap-4">
                        <a href="" className="md:w-[100px] h-[30px]"><img src={facebookIcon} alt="Facebook link" className="w-full h-full"/></a>
                        <a href="" className="md:w-[100px] h-[30px]"><img src={youtubeIcon} alt="Youtube link" className="w-full h-full"/></a>
                        <a href="" className="md:w-[100px] h-[30px]"><img src={twitterIcon} alt="Twitter link" className="w-full h-full"/></a>
                        <a href="" className="md:w-[100px] h-[30px]"><img src={pinterestIcon} alt="Pintrest link" className="w-full h-full"/></a>
                        <a href="" className="md:w-[100px] h-[30px]"><img src={instagramIcon} alt="Instagram link" className="w-full h-full"/></a>
                    </div>
                    <div className="flex items-center">
                        <img src={logo} alt="logo" />
                    </div>
                </div>
                <p>Copyright 2020. All Rights Reserved</p>
            </div>
        </footer>
    )
}