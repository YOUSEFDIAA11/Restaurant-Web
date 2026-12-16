import { useParams } from "react-router-dom";

const BlogDetails = () => {
    const { word } = useParams();

    return (
        <div className="mt-30 text-center">
            <h1 className="text-5xl font-bold mb-10">{word}</h1>
            <span className="text-xl text-[#bbbbbb] ">This is {word} page</span>
        </div>
    );
};

export default BlogDetails;