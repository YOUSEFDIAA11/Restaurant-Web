import { SiGooglemaps } from "react-icons/si";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";

const footerCards = [
    {
        title: "map",
        icon: <SiGooglemaps />,
        text1: "#92, 3rd Main, Virgo Nagar, Post,",
        text2: "Seegehalli, Bengaluru, Karnataka 560049"
    },
    {
        title: "email",
        icon: <MdEmail />,
        text1: "hr@goodfood.com",
        text2: "info@goodfood.com"
    },
    {
        title: "phone",
        icon: <FaPhone />,
        text1: "+91 9643224232 - Sales and Services",
        text2: "+91 2345232445 - Whatsapp",
        text3: "+91 9623423436 - Hiring Queries"
    },
]

const Footer = () => {
    return (
        <div className="text-center bg-[#D52D5B] px-20 py-12 font-['Poppins'] text-white mx-15 rounded-tl-3xl rounded-tr-3xl max-[500px]:mx-3">
            {/* Text */}
            <span className="font-semibold flex justify-center items-center text-3xl max-[365px]:text-2xl whitespace-nowrap">Contact Us</span>
            {/* Footer cards */}
            <div className="flex items-center justify-around pt-8 pb-7 max-[1120px]:grid grid-cols-2 max-[850px]:grid-cols-1">
                {footerCards.map((e, i) => {
                    if (e.title === "phone") {
                        return (
                            <div key={i} className="max-[1120px]:mt-16 flex items-center justify-center flex-col">
                                <span className="text-5xl translate-y-4">{e.icon}</span>
                                <div className="text-gray-200 flex flex-col text-center pt-10">
                                    <span>{e.text1}</span>
                                    <span>{e.text2}</span>
                                    <span>{e.text3}</span>
                                </div>
                            </div>
                        )
                    }
                    else {
                        return (
                            <div key={i} className="flex items-center justify-center flex-col max-[850px]:mt-12">
                                <span className="text-5xl pb-7">{e.icon}</span>
                                <div className="text-gray-200 flex flex-col text-center">
                                    <span>{e.text1}</span>
                                    <span>{e.text2}</span>
                                </div>
                            </div>
                        )
                    }
                })}
            </div>
            <hr className="w-full border-t-2 border-gray-200" />
            {/* Bottom Bar */}
            <div className="flex items-center justify-between pt-10 px-4 text-gray-200 max-sm:flex-col">
                <span className="max-sm:mb-4">© Copyright 2023</span>
                <div className="flex gap-4 max-[850px]:flex flex-col">
                    <span>Privacy Policy</span>
                    <span>Terms & Conditions</span>
                </div>
            </div>
        </div>
    )
}

export default Footer
