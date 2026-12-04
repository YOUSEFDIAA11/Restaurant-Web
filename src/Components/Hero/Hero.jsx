import HeroBg from "../../assets/heroBg.png";
import HeroImg from "../../assets/hero.png";
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
    return (
        <div
            style={{ backgroundImage: `url(${HeroBg})` }}
            className="flex flex-col-reverse max-sm:h-237.5 sm:flex-row h-160 bg-cover bg-center bg-no-repeat items-center justify-center"
        >
            {/**Text section**/}
            <div className="w-full translate-y-10 sm:w-1/2 flex flex-col items-center justify-center">
                <div className="text-left ml-10 min-[1200px]:ml-20">
                    <h1 className="text-4xl min-[1200px]:text-5xl pb-11">Fresh & Healthy Meal Plan <br /><span className="text-teal-400 font-['Ephesis',cursive] text-7xl">Delivery</span> in Miami</h1>
                    <span className="text-lg ">Delicious Meals Delivered to Your Door From $132.95 per<br /> week</span>

                    <div className="mt-7 flex items-center group">
                        <button className="text-md text-white bg-[#e83667] p-1.5 cursor-pointer">Choose Your Meal Plan</button>
                        <button className="group-hover:translate-x-3 duration-300 text-md text-white  bg-[#BB2C51] p-2.5 cursor-pointer"><FaArrowRight /></button>
                    </div>
                </div>
            </div>
            {/* Hero Image Section */}
            <div className="w-full max-sm:-translate-y-20 sm:w-1/2">
                <img src={HeroImg} alt="Hero Image" className="w-[95%] h-auto translate-y-20" />
            </div>
        </div>
    );
};

export default Hero;