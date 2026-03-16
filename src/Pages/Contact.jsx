function Contact() {
    return (
        <div style={{ backgroundColor: "black", paddingTop: "30px", height: "5vh" }}>

            <div style={{}}>
                <h1 style={{ color: "black", gap: "50px", paddingTop: "150px", marginBottom: "50px", fontSize: "50px", paddingLeft: "50PX" }}>Contact Us</h1>
                <img src="https://gfxpartner.com/Frolic/images/contact-hero.jpg" alt="" style={{ height: "60vh", width: "100%" }} />
            </div>

            <div >
                <p style={{ fontSize: "55px", paddingTop: "100px", paddingLeft: "160px" }}>Office Locations</p>
                <img src="https://gfxpartner.com/Frolic/images/title-seperator.png" alt="" style={{ paddingLeft: "150px", height: "20px", margin: "0px" }} />
                <p style={{ paddingLeft: "150px", fontSize: "25px", gap: "10px", paddingTop: "70px", display: "flex", justifyContent: "space-evenly", alignItems: "center" }}>Pellentesque vestibulum fermentum velit non placerat aecenas in hendrerit justo quisque quis rhoncus exeget semper semlam at lobortis velit. Vestibulum ante ipsum primis in faucibus orcie luctus et ultrices posuere cubilia curae ed dignissim leo lorema intum mauris vestibulum et maecenas vitae urna aced magna facilisis porttitor.</p>


                <div style={{ display: "flex", justifyContent: "space-evenly", alignItems: "center", paddingTop: "50px",paddingBottom:"100px" }}>
                    <div>
                        <img src="https://gfxpartner.com/Frolic/images/contact-icon1.png" alt="" />
                        <p style={{ fontSize: "20px" }}>123 Main Street</p>
                        <p style={{ fontSize: "20px" }}>media@frolic.com</p>
                    </div>

                    <div>
                        <img src="	https://gfxpartner.com/Frolic/images/contact-icon2.png" alt="" />
                        <p style={{ fontSize: "20px" }}>SOCIAL MEDIA</p>
                        <p style={{ fontSize: "20px" }}>media@frolic.com</p>
                    </div>

                    <div>
                        <img src="https://gfxpartner.com/Frolic/images/contact-icon3.png" alt="" />

                        <p style={{ fontSize: "20px" }}>Phone</p>
                        <p style={{ fontSize: "20px" }}>+1 (123) 456-7890</p>
                    </div>
                    <div>
                        <img src="https://gfxpartner.com/Frolic/images/contact-icon2.png" alt="" />
                        <p style={{ fontSize: "20px" }}>Support Contact</p>
                        <p style={{ fontSize: "20px" }}>supportive@frolic.com</p>
                    </div>
                </div>
            </div>

            <footer
                style={{
                    backgroundColor: "#f1e4e4",
                    color: "black",
                    padding: " 60px 80px"
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        flexWrap: "wrap"
                    }}
                >

                    {/* ABOUT US */}
                    <div>
                        <h3>ABOUT US</h3>
                        <p>About us</p>
                        <p>Training & Safety</p>
                        <p>Our Guides</p>
                        <p>Office Team</p>
                        <p>Blog</p>
                    </div>

                    {/* USEFUL INFO */}
                    <div>
                        <h3>USEFUL INFO</h3>
                        <p>Pickup Locations</p>
                        <p>Terms of Payment</p>
                        <p>Privacy Policy</p>
                        <p>Difficulty Levels</p>
                        <p>Where to Find Us</p>
                    </div>

                    {/* CONTACT */}
                    <div>
                        <h3>CONTACT US</h3>
                        <p>GFXPARTNER INC.</p>
                        <p>30 Aarhus, Denmark</p>
                        <p>Phone: 123 456 7890</p>
                        <p>info@gfxpartner.com</p>
                    </div>

                    {/* LANGUAGE */}
                    <div>
                        <h3>LANGUAGE & CURRENCY</h3>
                        <p>English (United States)</p>
                        <p>USD</p>
                    </div>

                </div>
            </footer>
        </div>
    )
}
export default Contact;