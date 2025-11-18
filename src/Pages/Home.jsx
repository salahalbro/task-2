import Navbar from "../Components/Navbar";

function Home() {
  const user = JSON.parse(localStorage.getItem('username'))
  return (
    <div>
      <Navbar/>
      <h2>Home Page</h2>
      <h2>Welcome Back, {user} </h2>
    </div>
  );
}

export default Home;
