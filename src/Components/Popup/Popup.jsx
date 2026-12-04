import { FaFacebook } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { HiMiniXMark } from "react-icons/hi2";

const Popup = ({ Toggle, popup }) => {

    return (
        <>
            {Toggle && (
                <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/30 backdrop-blur-lg">
                    <div className="relative z-50 bg-white p-3 rounded w-[25%] max-[1128px]:w-[35%] max-[800px]:w-[60%] max-[368px]:w-[85%]">
                        {/* Text */}
                        <div className="flex justify-between items-center">
                            <span className="text-2xl font-bold text-neutral-800">Login</span>
                            <button className="text-2xl cursor-pointer" onClick={popup}>
                                <HiMiniXMark />
                            </button> 
                        </div>
                        {/* Inputs */}
                        <input type="email" placeholder="Email..." className="border-gray-500 border rounded p-1 w-[99%] pl-3 mt-4 max-[180px]:placeholder:text-[14px]" />
                        <input type="password" placeholder="Enter Password..." className="border-gray-500 border rounded p-1 w-[99%] pl-3 mt-4 max-[180px]:placeholder:text-[13px]" />
                        {/* Button */}
                        <button className="text-white bg-[#D52D5B] hover:bg-[#aa294d] py-1.5 cursor-pointer w-[99%] rounded mt-5">
                            Login Now
                        </button>
                        {/* Social Icons */}
                        <span className="font-semibold text-center block mt-4">or login with</span>
                        <div className="text-3xl flex items-center justify-center gap-3 cursor-pointer mt-4">
                            <span className="hover:text-blue-500 duration-300"><FaFacebook /></span>
                            <span className="hover:text-[#D52D5B] duration-300"><FaGoogle /></span>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Popup