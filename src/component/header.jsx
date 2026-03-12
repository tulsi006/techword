function Header() {
  return (
    <nav style={navStyle}>
      <h2 style={{color:"white"}}>My new Website</h2>

      <div>
        <a href="#home" style={linkStyle}>Home</a>
        <a href="#about" style={linkStyle}>About</a>
        <a href="#contact" style={linkStyle}>Contact</a>
      </div>
    </nav>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "20px",
  background: "#222",
  position: "sticky",
  top: 0
};

const linkStyle = {
  color: "white",
  marginLeft: "20px",
  textDecoration: "none",
  fontSize: "18px"
};

export default Header;