import {
    FaUser,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaGoogle,
    FaFacebook,
} from "react-icons/fa";

import { useState } from "react";

const Login = () => {
    const [toggle, setToggle] = useState(false);
    const Icon = toggle ? FaEyeSlash : FaEye;

    const [erorrToggle, setErorrToggle] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (password.trim() === "" || email.trim() === "") {
            setErorrToggle(true)
        }else{
            setErorrToggle(false)
        }
    };

    return (
        <form
            onSubmit={handleLogin}
            className="rounded-2xl flex justify-center items-center flex-col shadow-2xl max-w-160 p-14 px-15 bg-[#f7fdfb] mx-auto mt-25 mb-20"
        >
            <h1 className="text-[#064E3B] text-5xl font-bold">Login</h1>
            <span className="text-[#6B7280] text-[18px] mt-3">Access your account</span>

            <div className="flex flex-col w-[95%] mt-8 gap-4 text-[#6B7280]">
                <div className="flex items-center rounded-full border border-[#6B7280] px-6">
                    <FaUser className="text-xl" />
                    <input
                        type="email"
                        placeholder="Username or Email"
                        className="flex-1 p-3 outline-none"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="flex items-center rounded-full border border-[#6B7280] px-6">
                    <FaLock className="text-xl" />
                    <input
                        type={toggle ? "text" : "password"}
                        placeholder="Password"
                        className="flex-1 p-3 outline-none"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <Icon
                        onClick={() => setToggle(!toggle)}
                        className="text-2xl cursor-pointer"
                    />
                </div>
            </div>

            <div className={`${erorrToggle? "block"  :"hidden"} bg-[#FEE2E2] text-[#DC2626] border border-[#FECACA] p-3 w-[95%] rounded-full mt-5 duration-300`}>
                Email or Password can't be empty string
            </div>
            <div className="flex justify-around gap-40 items-center w-full mt-6">
                <div className="flex gap-2">
                    <input type="checkbox" className="w-4.5 accent-[#E83667] cursor-pointer" />
                    <span className="text-[#064E3B] font-semibold">Remember Me</span>
                </div>
                <span className="text-[#E83667] font-semibold cursor-pointer">Forgot Password?</span>
            </div>

            <button
                type="submit"
                className="text-2xl font-semibold bg-[#E83667] cursor-pointer w-full mt-5 text-white p-3 rounded-full hover:bg-[#BB2C51]"
            >
                Login
            </button>

            <div className="flex items-center gap-5 my-6 w-full">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-gray-500">OR</span>
                <div className="flex-1 h-px bg-gray-300"></div>
            </div>

            <span className="text-lg text-gray-500">Login with</span>

            <div className="text-3xl flex items-center justify-center gap-3 cursor-pointer mt-4">
                <span className="hover:text-blue-500 duration-300"><FaFacebook /></span>
                <span className="hover:text-[#D52D5B] duration-300"><FaGoogle /></span>
            </div>
        </form>
    );
};

export default Login;