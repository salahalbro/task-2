import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const handelChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handelLogin = (e) => {
    e.preventDefault();
    const username = form.username.trim()
    const password = form.password.trim()
    if(!username || !password){ 
      alert("Please fill all the fields")
      return
    }
    if(username === "Admin" && password === "111"){ 
      navigate('/admin')
      return
    }
    const userlocal = JSON.parse(localStorage.getItem('username'))
    const passwordlocal = JSON.parse(localStorage.getItem('password'))
    if(username === userlocal && password === passwordlocal){
      navigate('/home')
    }else{
      alert("Your Username or Password is wrong")
    }
  };
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="col-12 col-md-4 card p-2">
        <form>
          <div className="d-flex justify-content-center align-items-center py-3">
            <i className="fas fa-user-lock fa-6x text-primary"></i>
          </div>
          <div className="mb-3">
            <label className="form-label">User Name</label>
            <input
              type="text"
              name="username"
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
              onChange={handelChange}
              className="form-control"
              id="exampleInputPassword1"
            />
          </div>
          <p>
            If you don't have Account click <Link to="/register">her.</Link>
          </p>

          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="exampleCheck1"
            />
            <label className="form-check-label mx-2">Forgot Password</label>
          </div>
          <button onClick={handelLogin} className="btn btn-primary my-2 col-12">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
