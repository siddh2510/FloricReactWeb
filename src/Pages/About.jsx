function About(){
    return(
        <div style={{
        backgroundImage: "url('https://gfxpartner.com/Frolic/images/slide02.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        margin: "0",
        padding: "0",
        position: "relative"
      }}>
      
    

      <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column",paddingTop:"200px"}}>
        <p style={{color:"white",fontSize:"72px",padding:"0px",margin:"0px"}}>The Most Awarded Adventure</p>
        <p style={{color:"white",fontSize:"72px",padding:"0px",margin:"25px"}}>Tour Company in Europe</p>
        <img src="https://gfxpartner.com/Frolic/images/title-seperator.png" alt="" />
        <p style={{color:"white",fontSize:"24px",paddingTop:"65px",margin:"0px"}}>Lorem ipsum dolor sit amet consectetur adipiscing elit. In erat est viverra fringilla</p>
        <p style={{color:"white",fontSize:"24px",paddingTop:"10px",margin:"0px"}}>euismod in fermentum sed augue nullam consectetur ligula id elementum.</p>
        <button style={{backgroundColor:"orange",border:"2px solid white",color:"white",fontSize:"18px",padding:"10px 20px",marginTop:"25px"}}>Learn More</button>
      </div>
      
        </div>
    )
}
export default About;