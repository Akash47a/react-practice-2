import { useState } from "react";

function Login() {
  const [same, setSame] = useState(false);
  const [pwd1, setPwd1] = useState("");
  const [pwd2, setPwd2] = useState("");

  function pwd1handle(event) {
    setPwd1(event.target.value);
    console.log(pwd1);
  }
  function pwd2handle(event) {
    setPwd2(event.target.value);
    if (pwd1 == event.target.value) {
      setSame(true);
    } else {
      setSame(false);
    }
  }

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
        rel="stylesheet"
        integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
        crossorigin="anonymous"
      />
      <form className="mt-5" style={{ width: "40%", margin: "auto" }}>
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input type="email" className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            value={pwd1}
            onChange={pwd1handle}
            type="password"
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Re-enter Password</label>
          <input
            value={pwd2}
            onChange={pwd2handle}
            type="password"
            className="form-control"
          />
        </div>
        <div className="mb-3">
          {same ? <p>Password match</p> : <p>Password not match</p>}
        </div>
        <div className="mb-3 form-check">
          <input type="checkbox" className="form-check-input" />
          <label className="form-check-label">I Agree</label>
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </>
  );
}
export default Login;
