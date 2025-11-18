function Sidbar() {
  return (
    <div className="card text-center px-3 bg-body-tertiary">
      <div>
        <h3>Sidebar</h3>
      </div>
      <div>
        <input type="search" />
      </div>
      <ul className="list-unstyled">
        <li style={{ cursor: "pointer" }}className="my-2">All pages</li>
        <li style={{ cursor: "pointer" }}>Reports</li>
        <li style={{ cursor: "pointer" }} className="my-2">Uesers</li>
      </ul>
    </div>
  );
}

export default Sidbar;
