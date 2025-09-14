import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";


import Pagination from "../../components/Pagination";
import Loading from "../../components/Loading";
function Posts() {
    const [params, setParams] = useSearchParams();
    // const [page, setPage] =  useState(() => params.get("page") ?? 1);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const totalPages = 5;
    const page = +(params.get("page") ?? 1);
    console.log(page)

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts?_limit=20&_page=${page}`)
            .then(res => res.json())
            .then(posts => {
                setPosts(posts);
            })
            .finally(() => setLoading(false))
    }, [page]);

    // useEffect(() => {
    //     setParams({page})
    // }, [page, setParams])

    const handleChangePage = (page)  => {
        setParams({page})
    }
    if (loading) return <Loading />
    return (
        <>
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <Link to={`/posts/${post.id}`}>{post.id}. {post.title}</Link>
                    </li>
                ))}
            </ul>
            <Pagination currentPage = { page } totalPages={ totalPages } onPageChange = { handleChangePage }/>
        </>
    )
}

export default Posts;