import { useParams } from "react-router-dom";
import useFetch from "./useFetch";

function Post() {
      const { id } = useParams();
  const [post, error] = useFetch("http://localhost:3000/posts/" + id);

  if (!post) {
    return <>{error ? <p>{error}</p> : <p>Loading...</p>}</>;
  }
  return (
    <>
      {post && 
        <div>
          <p>post:{id}</p>
          <h1>{post.title}</h1>
          <h2>{post.post}</h2>
        </div>
      }
    </>
  );
}
export default Post;
