import logo from "../assets/logo.png";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact us</li>
        <li>Blogs</li>
        <li>Tutorial</li>
      </ul>
    </nav>
  );
}

export default Navbar;
