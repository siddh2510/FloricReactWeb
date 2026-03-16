function Explore() {
  return (
    <div>

      {/* HERO SECTION */}
      <div
        style={{
          backgroundImage:
            "url('https://gfxpartner.com/Frolic/images/tour-image.jpg')",
          height: "60vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: "50px",
          fontWeight: "bold"
        }}
      >
        Take a Walk on the Green Side
      </div>

      {/* TOUR BOOKING SECTION */}
      <div style={{ padding: "60px", display: "flex", gap: "40px" }}>

        <div style={{ flex: 2 }}>
          <h1>FROM SKAGEN</h1>
          <h2>Take a Walk on the Green Side</h2>

          <h2>
            Arci varius natoque penatibus et magnis dis turient montes nascetur
           
          </h2>
          <h2> ridiculus mus cras eleifend tellus sed congue.</h2>

          <h3><b>Tour Code:</b> WS-3597</h3>

          <button
            style={{
              padding: "15px 30px",
              backgroundColor: "black",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            BOOK TOUR
          </button>
        </div>

        {/* PRICE CARD */}
        <div
          style={{
            flex: 1,
            border: "1px solid #ddd",
            padding: "30px",
            textAlign: "center"
          }}
        >
          <h3>Tour Date</h3>
          <h4>August 29</h4>

          <h3>Passengers</h3>
          <p>2</p>

          <h2 style={{ color: "green" }}>Price: $102.18</h2>
        </div>
      </div>

      {/* TOUR OVERVIEW */}
      <div style={{ padding: "60px", background: "#f5f5f5", backgroundImage:
            "url('https://gfxpartner.com/Frolic/images/quote-bg01.jpg')",
          height: "60vh",
          backgroundSize: "cover",
          backgroundPosition: "center" }}>
        <h1>Tour Overview</h1>

        <h3>
          Orci varius natoque penatibus et magnis dis turient montes nascetur
          ridiculus mus. Cras eleifend tellus sed congue ectetur velit turpis
          faucibus odio eget volutpat odio lectus eu erat.
        </h3>

        <h3>
          Pellentesque vestibulum fermentum velit non placerat aecenas in
          hendrerit justo quisque quis rhoncus exeget semper semlam at lobortis
          velit.
        </h3>
      </div>

      {/* TOUR DETAILS */}
      <div
        style={{
          padding: "60px",
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "30px"
        }}
      >
        <div>
          <h3>AVAILABLE</h3>
          <p>ALL YEAR</p>
        </div>

        <div>
          <h3>DURATION</h3>
          <p>9-10 HOURS</p>
        </div>

        <div>
          <h3>GROUP SIZE</h3>
          <p>UP TO 15</p>
        </div>

        <div>
          <h3>DIFFICULTY</h3>
          <p>MODERATE</p>
        </div>
      </div>

     
      {/* CUSTOMER REVIEWS */}
      <div style={{ padding: "60px" }}>
        <h1>Customer Reviews</h1>

        <div style={{ display: "flex", gap: "30px" }}>

          <div style={{ border: "1px solid #ddd", padding: "20px" }}>
            <h3>JACK, USA</h3>
            <p>
              A truly amazing experience! Lorem ipsum dolor sit amet consectetur
              adipiscing elit.
            </p>
          </div>

          <div style={{ border: "1px solid #ddd", padding: "20px" }}>
            <h3>KATE, GER</h3>
            <p>
              A truly amazing experience! Lorem ipsum dolor sit amet consectetur
              adipiscing elit.
            </p>
          </div>

          <div style={{ border: "1px solid #ddd", padding: "20px" }}>
            <h3>JANE, AUS</h3>
            <p>
              A truly amazing experience! Lorem ipsum dolor sit amet consectetur
              adipiscing elit.
            </p>
          </div>

        </div>
      </div>

      

    </div>
  )
}

export default Explore