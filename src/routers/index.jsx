import { createBrowserRouter } from "react-router-dom";
// import (createBrowserRouter)
import RoutLayout from "../layouts/RootLayout";
import HomePage from "../pages";
import About from "../pages/About";
import Blog from "../pages/Blogs";
import SinglePost from "../pages/Blogs/_id";
import ErrorPage from "../component/ErrorPage";
import { posts, postsByID } from "../api/loaders";
export const router = createBrowserRouter([
    {
        path: '/',
        element: <RoutLayout/>,
        errorElement :<ErrorPage/>,
        children: [
            {
                path: "/",
                element: <HomePage/>
            },
            {
                path: "/about",
                element: <About/>
            },
            {
                path: "/blog",
                element: <Blog/>,
                loader: posts
            },
            {
                path: "/blog/:id",
                element: <SinglePost/>,
                loader: postsByID
            },
        ]
    },
    
])
