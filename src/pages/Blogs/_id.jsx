// import { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
import { useLoaderData } from "react-router-dom";

function SinglePost() {
    const posts = useLoaderData(null)
    // const parems = useParams()
    // const [posts, setPost] = useState(null)
    // useEffect(() => {
    //     // console.log('reder')
    //     fetch(`https://jsonplaceholder.typicode.com/posts/${parems.id}`)
    //         .then((response) => response.json())
    //         .then((json) => setPost(json))
    // }, [])
    return (
        <>
            <h1>{posts?.title}</h1>
            <div>{posts?.body}</div>
        </>
    )
}
export default SinglePost