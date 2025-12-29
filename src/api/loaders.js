export const posts = () =>{
    return  fetch(`https://jsonplaceholder.typicode.com/posts/`)
}

export const postsByID = ({ params }) => {
    return fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`)
}