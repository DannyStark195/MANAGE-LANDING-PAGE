import Form from "./Form.jsx"
import logo from "../assets/images/logo-light.svg";
import facebookIcon from "../assets/images/icon-facebook.svg"
import youtubeIcon from "../assets/images/icon-youtube.svg"
import instagramIcon from "../assets/images/icon-instagram.svg"
import twitterIcon from "../assets/images/icon-twitter.svg"
import pinterestIcon from "../assets/images/icon-pinterest.svg"


export default function Footer(){
    return (
        <footer className="relative text-white bg-neutral-gray-950 pt-10 pb-6 flex flex-col justify-center md:px-10">
            <div className="lg:flex lg:flex-row-reverse lg:justify-evenly">
                <Form />
                <div className="flex justify-evenly gap-20 mb-10">
                    <ul className="flex flex-col gap-4 text-sm">
                       <li><a href="" className="hover:text-primary-orange transition-colors duration-300">Home</a></li>
                       <li><a href="" className="hover:text-primary-orange transition-colors duration-300">Pricing</a></li>
                       <li><a href="" className="hover:text-primary-orange transition-colors duration-300">Products</a></li>
                       <li><a href="" className="hover:text-primary-orange transition-colors duration-300">About Us</a></li>
                    </ul>
                    <ul className="flex flex-col gap-4">
                        <li><a href="" className="hover:text-primary-orange transition-colors duration-300">Careers</a></li>
                        <li><a href="" className="hover:text-primary-orange transition-colors duration-300">Community</a></li>
                        <li><a href="" className="hover:text-primary-orange transition-colors duration-300">Privacy Policy</a></li>
                    </ul>
                </div>
                <div className="flex flex-col justify-between items-center h-[100px] lg:flex-col-reverse">
                    <div className="flex justify-center gap-8 lg:gap-4">
                        <a href="" className="md:w-[100px] h-[30px] md:w-auto md:h-auto"><img src={facebookIcon} alt="Facebook link" className="w-full h-full"/></a>
                        <a href="" className="md:w-[100px] h-[30px] md:w-auto md:h-auto"><img src={youtubeIcon} alt="Youtube link" className="w-full h-full"/></a>
                        <a href="" className="md:w-[100px] h-[30px] md:w-auto md:h-auto"><img src={twitterIcon} alt="Twitter link" className="w-full h-full"/></a>
                        <a href="" className="md:w-[100px] h-[30px] md:w-auto md:h-auto"><img src={pinterestIcon} alt="Pintrest link" className="w-full h-full"/></a>
                        <a href="" className="md:w-[100px] h-[30px] md:w-auto md:h-auto"><img src={instagramIcon} alt="Instagram link" className="w-full h-full"/></a>
                    </div>
                    <div className="flex items-center">
                        <img src={logo} alt="logo" />
                    </div>
                </div>
            </div>
            <p className="text-gray-400 text-sm text-center mt-11 lg:absolute right-[18%]">Copyright 2020. All Rights Reserved</p>
            <div className="text-gray-400 text-[0.65rem] text-center mt-4  md:w-full">
                Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank" className="hover:text-primary-orange transition-colors duration-200">Frontend Mentor</a>.
                <span className="block mt-1 lg:inline"> Coded by <a href="https://github.com/DannyStark195" className="hover:text-primary-orange transition-colors duration-200">Danny Stark</a>.</span>
            </div>
        </footer>
    )
}