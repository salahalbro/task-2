import { Link, useNavigate } from "react-router-dom"; 
function Navbar() {
  const navigate = useNavigate()
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <div className="fw-bold">
        Navbar
        </div>
        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link to='/home' className="nav-link active mx-5">Home</Link>
            </li>
            <li className="nav-item">
              <button onClick={()=> navigate(-1)} className="btn btn-outline-dark">Go Back</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
