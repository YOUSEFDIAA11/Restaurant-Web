import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const Blog = () => {

    const [Links, setLinks] = useState([]);
    useEffect(() => {
        fetch("https://www.pickrandom.app/api/v1/word?count=20&utm_source=chatgpt.com")
            .then(res => res.json())
            .then(data => setLinks(data.results.slice(0, 6)));
    }, []);

    return (
        <div className="mt-30 grid grid-cols-3 gap-20 px-16 max-[1135px]:grid-cols-2 max-[786px]:grid-cols-1">
            {Links.map((link, index) => {
                return (
                    <div key={index} className="flex flex-col p-12 pb-24 text-2xl text-center shadow-xl relative border-t-6 rounded-2xl border-t-[#20D5B7] cursor-pointer">
                        <span>{link}</span>
                        <Link to={`/blog/${link}`} className=" bg-[#e83667] hover:bg-[#c62d58]  text-white absolute mt-6 py-3 rounded-b-2xl transition duration-300 text-xl bottom-0 left-0 w-full justify-center items-center flex">View Link</Link>
                    </div>
                )
            })}
        </div>
    )
}

export default Blog
