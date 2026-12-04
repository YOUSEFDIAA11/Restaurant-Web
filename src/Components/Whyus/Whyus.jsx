import { FaBusAlt } from "react-icons/fa";

const cardsData = [
    {
        text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
        span: "⁞",
        icon: <FaBusAlt />
    },
    {
        text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
        span: "⁞",
        icon: <FaBusAlt />
    },
    {
        text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
        span: "⁞",
        icon: <FaBusAlt />
    },
    {
        text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
        span: "⁞",
        icon: <FaBusAlt />
    }
]
const Whyus = () => {
    return (
        <div className="bg-gray-50 pt-30 z-40 relative">
            {/*Text section */}
            <span className="block text-neutral-800 text-2xl font-semibold text-center ">Why Choose Us</span>
            {/*cards section */}
            <div className="justify-center flex items-center pt-15 px-10 pb-30 text-balance max-sm:grid grid-cols-2 max-[340px]:grid-cols-1">
                {cardsData.map((e, i) => {
                    if ((i + 1) % 2 === 0) {
                        return (
                            <div key={i} className=" flex items-center justify-between flex-col max-sm:pt-4 max-[340px]:pb-6">
                                <span className="text-teal-400 text-4xl">{e.icon}</span>
                                <span className="text-teal-400 text-4xl pb-3 pt-1font-semibold">{e.span}</span>
                                <span className="text-gray-600 text-center font-semibold">{e.text}</span>
                            </div>
                        )
                    } else {
                        return (
                            <div key={i} className=" flex items-center justify-between flex-col max-sm:pb-4 max-[340px]:flex-col-reverse">
                                <span className="text-gray-600 text-center font-semibold">{e.text}</span>
                                <span className="text-[#e11d48] text-4xl pb-3 pt-1 font-semibold">{e.span}</span>
                                <span className="text-[#e11d48] text-4xl">{e.icon}</span>
                            </div>
                        )
                    }
                })}
            </div>
        </div>
    )
}

export default Whyus
