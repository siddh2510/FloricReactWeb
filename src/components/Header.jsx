import { Link } from "react-router-dom"

function Header() {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        background: "transparent",
        zIndex: "10",
        padding: "20px 40px"
      }}
    >
      <div>
        <img
          src="https://gfxpartner.com/Frolic/images/logo-light.png"
          alt="logo"
          style={{ height: "44px" }}
        />
      </div>

      <nav>
        <ul
          style={{
            display: "flex",
            gap: "50px",
            listStyle: "none",
            margin: "0",
            paddingRight: "80px",
            fontSize: "22px"
          }}
        >
          <li><Link to="/Home" style={{ color: "white", textDecoration: "none" }}>Home</Link></li>
          <li><Link to="/About" style={{ color: "white", textDecoration: "none" }}>About</Link></li>
          <li><Link to="/Contact" style={{ color: "white", textDecoration: "none" }}>Contact</Link></li>
          <li><Link to="/Explore" style={{ color: "white", textDecoration: "none" }}>Explore</Link></li>
        </ul>
      </nav>

    </header>
  )
}

export default Header