// import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLoaderData } from "react-router-dom";

function Blog() {
    // const [posts, setPost] = useState([])
    const posts = useLoaderData()

    // useEffect(() => {
    //     // console.log('reder')
    //     fetch(`https://jsonplaceholder.typicode.com/posts`)
    //         .then((response) => response.json())
    //         .then((json) => setPost(json))
    // }, [])
    return (
        <>
            <hr />
            <h2>External Post</h2>
            {posts.map((item, index) => {
                return <Link to={`/blog/${item.id}`}> - {item.title} <br /></Link>
            })}
        </>
    )
}
export default Blog