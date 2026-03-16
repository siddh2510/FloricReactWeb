function First() {
  return (
    <div
      style={{
        backgroundImage: "url('https://gfxpartner.com/Frolic/images/slide01.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        margin: "0",
        padding: "0",
        position: "relative"
      }}
    >

      {/* Hero Text */}
      <div
        className="slide1"
        style={{
          paddingLeft: "140px",
          paddingTop: "120px"
        }}
      >
        <p
          style={{
            fontSize: "85px",
            color: "white",
            fontFamily: "cursive",
            margin: "0"
          }}
        >
          Your Adventure
        </p>

        <p
          style={{
            fontSize: "85px",
            color: "white",
            fontFamily: "cursive",
            margin: "5px"
          }}
        >
          Travel Experts In
        </p>

        <p
          style={{
            fontSize: "85px",
            color: "white",
            fontFamily: "cursive",
            margin: "5px"
          }}
        >
          Europe !
        </p>
      </div>

      {/* Bottom Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          marginTop: "200px",
          fontSize: "23px"
        }}
      >

        <div>
          <p style={{ color: "white", margin: "0" }}>WHO WE ARE</p>
          <h3 style={{ color: "white", margin: "8px" }}>OUR PASSION</h3>
        </div>

        <div style={{ borderLeft: "1px solid white", height: "100px" }}></div>

        <div>
          <p style={{ color: "white", margin: "0" }}>NORTHEN LIGHTS</p>
          <h3 style={{ color: "white", margin: "8px" }}>SPECIAL OFFER</h3>
        </div>

        <div style={{ borderLeft: "1px solid white", height: "100px" }}></div>

        <div>
          <p style={{ color: "white", margin: "0" }}>BEST SELLING</p>
          <h3 style={{ color: "white", margin: "10px" }}>ICE CLIMBING</h3>
        </div>

        <div style={{ borderLeft: "1px solid white", height: "100px" }}></div>

        <div>
          <p style={{ color: "white", margin: "0" }}>THE FAMOUS</p>
          <h3 style={{ color: "white", margin: "10px" }}>HIKING TRILLS</h3>
        </div>

      </div>

    </div>
  )
}

export default First