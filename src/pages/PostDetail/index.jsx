import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import styles from "./PostDetail.module.scss";
import Loading from "../../components/Loading";

function PostDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);

        // Fetch post detail
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then(res => {
                if (!res.ok) {
                    if (res.status === 404) {
                        navigate("/posts", { replace: true });
                    }
                    throw new Error("Post not found");
                }
                return res.json();
            })
            .then(data => setPost(data))
            .catch(err => console.log(err));

        // Fetch comments
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
            .then(res => res.json())
            .then(data => setComments(data))
            .catch(err => console.log(err))
            .finally(() => setLoading(false));

    }, [id, navigate]);

    if (loading) return <Loading />;
    if (!post) return null;

    return (
        <div className={styles.container}>
            <div className={styles.post}>
                <h1>{post.title}</h1>
                <p>{post.body}</p>
                <p><strong>User ID:</strong> {post.userId}</p>
            </div>

            <hr />
            <h2>Comments</h2>
            <div className={styles.comments}>
                {comments.map(comment => (
                    <div key={comment.id} className={styles.commentCard}>
                        <p className={styles.commentName}><strong>{comment.name}</strong></p>
                        <p className={styles.commentEmail}>{comment.email}</p>
                        <p className={styles.commentBody}>{comment.body}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PostDetail;
