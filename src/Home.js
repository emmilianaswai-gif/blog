import { useEffect, useState } from "react";
import Bloglist from "./Bloglist";


const Home = () => {
    const [blogs, setBlogs] = useState([
        { id: 1, title: "The Silent Echo", author: "Elena Rostova", body: "A gripping psychological thriller set in the frozen tundra of Siberia, where a linguist discovers an ancient language that shouldn't exist." },
        { id: 2, title: "Echoes of the Cosmos", author: "Marcus Vance", body: "An accessible journey through astrophysics and quantum mechanics, exploring how the universe's earliest moments still shape our daily reality." },
        { id: 3, title: "Beneath Neon Skies", author: "Aris Thorne", body: "In a sprawling cyberpunk metropolis, a low-level data courier accidentally downloads a corporate secret that could spark a city-wide revolution." },
        { id: 4, title: "The Alchemist's Daughter", author: "Julian Blackwood", body: "A historical fantasy following a young woman in 17th-century London who must decode her late father's journals to stop a supernatural plague." },
        { id: 5, title: "Digital Nomad", author: "Sarah Jenkins", body: "A practical guide and memoir detailing the philosophy, challenges, and ultimate freedom of building a remote career while traveling the globe." },
        { id: 6, title: "The id: 6, Art of Mindful Coding", author: "Kenji Sato", body: "An exploration of how intentionality, focus, and clean code principles can drastically reduce burnout and improve software development workflows." }
    ])

    const handleDelete = (id) => {
        const newBlog = blogs.filter(blog => blog.id !== id )
        setBlogs(newBlog)
    }

    useEffect(() => {
        console.log('useEffect is running');
         
    })

    return (
        <div className="home-contents">
            <Bloglist blogs={blogs} title='All Blogs' handleDelete={handleDelete}/>
        </div>
    );
}

export default Home;