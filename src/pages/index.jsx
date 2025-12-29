import { useState, useEffect  } from "react"
import Article from "../component/Article"
import Search from "../component/Search"
import postsData from "../posts.json"
import js from "@eslint/js"
function HomePage() {
    const [posts, setPost] = useState(postsData)
    const [totalPosts, setTotalPost] = useState(postsData.length)
    const [externalPosts, setExternalPost] = useState([])
    const onSearch = (value) => {
        const filter = postsData.filter((item) =>
            item.title.toLowerCase().includes(value.toLowerCase())
        )
        setPost(filter)
        setTotalPost(filter.length)
    }
    useEffect (() => {
        // console.log('reder')
        fetch(`https://jsonplaceholder.typicode.com/posts`)
        .then((response) => response.json())
        .then((json) => setExternalPost(json))
    }, [])
    
    return (
        <>
            <h1>Sampel Blok</h1>
            <Search onSearch={onSearch} totalPosts={totalPosts} />
            {posts.map(({ title, tags, date, isNew }) => (
                // <Article title={title} tags={tags} date={date} />,
                <Article {... { title, tags, date, isNew }} />
            ))}
            
        </>
    )
}
export default HomePage