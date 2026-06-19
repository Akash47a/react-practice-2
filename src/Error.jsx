import { Link } from "react-router-dom"
function Error(){

    return(
        <>
            <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
        rel="stylesheet"
        integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
        crossorigin="anonymous"/>
            <h2>Error 404 Not Found </h2>
            <Link className="btn btn-danger" to="/" >Home</Link>
        </>
    )
}
export default Error