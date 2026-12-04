import leaf from '../../assets/leaf.png'
import lemon from '../../assets/lemon.png'
import kiwi from '../../assets/kiwi.png'
import apple from '../../assets/apple.png'
import tomato from '../../assets/tomato.png'
import { FaArrowRight } from "react-icons/fa";
const Healthy = () => {
    return (

        <div className="px-8 relative min-h-212.5 max-sm:min-h-240 overflow-x-hidden mt-20">

            {/* part one */}
            <div className="absolute top-0 left-0 w-full flex justify-between items-center">
                <img src={leaf} alt="Leaf" className="w-40 h-auto -translate-y-5 max-sm:-translate-x-15" />

                <span className="z-40 text-3xl font-semibold text-zinc-800 whitespace-nowrap absolute left-1/2 -translate-x-1/2 max-sm:text-[18px]">
                    Taste the Healthy Difference
                </span>

                <img src={lemon} alt="Lemon" className="w-50 h-auto translate-y-8 max-sm:translate-x-12 " />
            </div>

            {/* part two */}
            <span className="text-balance absolute top-60 ml-8 left-10 right-10 font-semibold text-zinc-600 max-sm:text-sm max-sm:left-2 max-sm:right-2">
                We know that <span className="text-[#e83667]">time</span> is the greatest value in the modern world. Our healthy meal plan delivery
                service Good Food in Miami is the answer for those who want to eat healthily, saving time
                for buying food and preparing delicious, healthy meals.
            </span>

            {/* part three */}
            <div className="absolute top-110 left-70 w-full flex justify-center items-center gap-10 max-sm:mt-10 max-[1424px]:left-0">
                <img src={kiwi} alt="Kiwi" className="w-40 h-auto max-sm:absolute bottom-16" />
                <span className="text-balance ml-10 font-semibold text-zinc-600 translate-y-6 max-sm:text-sm max-sm:translate-y-0 text-left">
                    We know that <span className="text-[#e83667]">time</span> is the greatest value in the modern world. Our healthy meal plan delivery
                    service Good Food in Miami is the answer for those who want to eat healthily, saving time
                    for buying food and preparing delicious, healthy meals.
                </span>
            </div>

            {/* part four */}
            <div className="absolute bottom-0 left-0 w-full flex items-center justify-between max-sm:bottom-50">
                <img src={tomato} alt="Tomato" className="w-45 sm:w-65 -translate-y-7 max-sm:absolute max-sm:left-0 max-[540px]:-translate-x-15" />

                <div className="z-40 flex items-center group max-sm:absolute max-sm:left-1/2 max-sm:-translate-x-1/2">
                    <button className="text-md text-white bg-[#e83667] p-1.5 cursor-pointer whitespace-nowrap">
                        Choose Your Meal Plan
                    </button>
                    <button className="group-hover:translate-x-3 duration-300 text-md text-white bg-[#BB2C51] p-2.5 cursor-pointer -translate-x-0.5">
                        <FaArrowRight />
                    </button>
                </div>

                <img src={apple} alt="Apple" className="w-40 sm:w-50 -translate-y-2 max-sm:absolute max-sm:right-0 max-[540px]:translate-x-15" />
            </div>

        </div>

    )
}

export default Healthy
