import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handelChange = (e) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  const navigate = useNavigate();
  const handelRegester = (e) => {
    e.preventDefault();
    const username = form.username.trim();
    const email = form.email.trim();
    const password = form.password.trim();
    if (!username || !email || !password) {
      alert("Please fill all the fields");
      return;
    }
    localStorage.setItem("username", JSON.stringify(username));
    localStorage.setItem("email", JSON.stringify(email));
    localStorage.setItem("password", JSON.stringify(password));
    navigate("/");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="col-12 col-md-4 card p-2">
        <form>
          <div className="mb-3">
            <label className="form-label">User Name</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handelChange}
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handelChange}
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handelChange}
              className="form-control"
              id="exampleInputPassword1"
            />
          </div>
          <button
            onClick={handelRegester}
            className="btn btn-primary my-2 col-12"
          >
            Regester
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
