import { FaUser } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";
import {Link} from "react-router-dom"
const navData = [
    {
        name: "Home",
        path: "/"
    },
    {
        name: "Blog",
        path: "/blog"
    },
    {
        name: "Login",
        path: "/login"
    },
    {
        name: "Categories",
        path: "/categories"
    }
]

const dropDownNav = [
    {
        name: "Vegetables",
    },
    {
        name: "Fruits",
    },
    {
        name: "Grains",
    }
]

const Navbar = ({popup}) => {
    return (
        <div className='relative z-50 flex text-center justify-between items-center px-4 sm:px-10 lg:px-50 py-4 bg-white shadow-xl'>
            {/* Logo */}
            < span className='text-3xl font-bold text-black'>Logo</span>
            {/* Nav Links */}
            <div className="flex items-center gap-8">
                <nav className='hidden min-[824px]:flex '>
                    <ul className='flex gap-12 text-black text-xl font-semibold py-3 px-4'>
                        {navData.map((item, index) => (
                            <li key={index} className={`relative ${item.name === "Categories" ? "group" : ""}`}>
                                <Link to={item.path} className="hover:text-[#e83667]">
                                    {item.name === "Categories" ? (
                                        <div className="flex items-center group">
                                            {item.name} <FaCaretDown className="text-2xl transition-transform duration-300 group-hover:rotate-180 translate-y-px" />
                                        </div>

                                    ) : (
                                        item.name
                                    )}
                                </Link>
                                {item.name === "Categories" && (
                                    <ul className=" text-left absolute top-full left-0 w-48 bg-white shadow-md rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible duration-300">
                                        {dropDownNav.map((dropItem, index) => (
                                            <li
                                                key={index}
                                                className="py-2 px-6 hover:bg-pink-100 cursor-pointer"
                                            >
                                                {dropItem.name}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
                {/* Button */}
                <button onClick={() => popup()} className='text-white bg-[#20D5B7] hover:bg-[#1da894]
                    py-2 px-3 sm:px-4 rounded text-2xl
                    flex items-center gap-2 whitespace-nowrap
                    cursor-pointer transition duration-300'>
                    <FaUser /> My Account
                </button>
            </div>
        </div>
    )
}

export default Navbar
