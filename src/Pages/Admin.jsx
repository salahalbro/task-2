import Navbar from "../Components/Navbar";
import Sidbar from "../Components/Sidbar";

function Admin() {
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div className="mt-2 d-flex justify-content-between">
        <div>
          <Sidbar />
        </div>
        <div className="container text-center">
          <h2 className="bg-body-tertiary py-2">Welcome Back, Admin</h2>
        </div>
      </div>
    </div>
  );
}

export default Admin;
