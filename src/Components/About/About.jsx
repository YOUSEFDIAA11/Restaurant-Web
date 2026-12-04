import wave from "../../assets/vector-wave.png";
import bg from "../../assets/polygon.png";
import { FaUser } from "react-icons/fa";
const About = ({ popup }) => {
    return (
        <div className="relative">
            {/* wav image */}
            <img src={wave} alt="wave" className="w-full relative z-40 pointer-events-none" />
            {/* About section */}

            {/* background */}
            <img src={bg} alt="bg" className="absolute z-0 -top-20 w-full  max-sm:w-[160%] max-sm:max-w-none h-[120%] max-[500px]:w-[300%] pointer-events-none" />

            {/* Text */}
            <div className="mt-20 px-20 relative max-[700px]:px-10 max-[400px]:px-2.5">
                <span className=" pointer-events-none text-4xl text-white  text-center 
            block font-semibold -translate-y-22 whitespace-nowrap ">About Us</span>
                <div className="bg-white/75 px-10 py-8 -translate-y-10 flex items-center justify-center flex-col ">
                    <p className="pointer-events-none text-pretty text-gray-600 font-semibold">Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga
                        doloribus blanditiis culpa ipsa autem! Quas in ut cumque quo,
                        eum ab ea inventore voluptatum at dignissimos repellat placeat
                        quaerat veniam fugit? Quasi quidem, saepe tenetur quam nihil
                        velit nobis eum ad hic odio mollitia itaque consectetur eaque unde
                        cumque possimus reprehenderit quas beatae praesentium consequatur?
                        Eum magni doloremque repudiandae obcaecati necessitatibus soluta
                        doloribus quos temporibus aperiam, at harum earum, commodi, eligendi
                        omnis fugiat error exercitationem ullam labore culpa aliquam possimus
                        pariatur? Atque repudiandae beatae animi ducimus voluptate minima temporibus
                        neque libero dolore ipsam, accusamus omnis ullam id aspernatur, quas fuga esse.</p>
                    <button
                        type="button"
                        onClick={popup}
                        className="
                        mt-15 flex items-center justify-center gap-2
                        rounded bg-[#e83667] px-2 py-2
                    text-white whitespace-nowrap cursor-pointer
                        transition-colors duration-300 hover:bg-[#c7305b]"
                    >
                        <FaUser className="shrink-0" />
                        My Account
                    </button>
                </div>
            </div>
        </div>
    )
}

export default About