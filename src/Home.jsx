import useFetch from "./useFetch";
import { useNavigate } from "react-router-dom";

function Home() {
    const Navigate=useNavigate()
  const [posts, error] = useFetch("http://localhost:3000/posts");
  if (!posts) {
    return <>{error ? <p>{error}</p> : <p>Loading...</p>}</>;
  }
  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous"/>
      <div className="container ">
        <div className=" d-flex row justify-content-center align-items-center m-3">
            {posts && posts.map((post)=>{
                return(
                    <div key={post.id} className="card  m-3" style={{width:'18rem'}} onClick={()=>Navigate('/post/'+post.id)}>
                        <div className="card-body">
                            <h5 className="card-title">{post.title}</h5>
                        </div>
                    </div>
                )
            })}
        </div>
      </div>
    </>
  );
}
export default Home;
