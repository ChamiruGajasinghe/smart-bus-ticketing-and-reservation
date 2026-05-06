import './home.css';

export default function Home() {
    return(
        <div className="home-container">
            <div className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        <span>Smart</span> <span className="highlight">Long-Distance</span> <br/> Bus Reservations
                    </h1>
                    <p className="hero-subtitle">
                        Experience seamless island-wide travel. Book your seats instantly, manage your journeys, and pay securely using our centralized digital prepaid wallet.
                    </p>
                    <button className="btn-about">
                        About Us
                    </button>
                </div>
                <div className="hero-image-wrapper">
                    {/* Using a transparent PNG bus image that looks like the mockup */}
                    <img 
                        src="https://www.tatamotors.lk/sites/srilanka/files/styles/webp/public/product/images/LPO_1515_S.jpg.webp?itok=fuzSbGvr" 
                        alt="Bus illustration" 
                        className="hero-image rounded-3xl"
                    />
                </div>
            </div>
            
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-left">
                        <p className="footer-email-label">Email Us</p>
                        <p className="footer-email">support@companyb.lk</p>
                    </div>
                    <div className="footer-right">
                        <h2 className="footer-heading">Need Help with Your Journey?</h2>
                        <p className="footer-text">
                            Our dedicated support team is available 24/7 to assist you. Whether you have questions about wallet top-ups, ticket sectioning, or need to submit a refund request, we are here to ensure your island-wide travel is seamless.
                        </p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="footer-links">
                        <a href="#" className="hover:text-black hover:underline">Help</a>
                        <a href="#" className="hover:text-black hover:underline">Services</a>
                        <a href="#" className="hover:text-black hover:underline">Contact Us</a>
                    </div>
                    <p className="footer-copyright">© 2026 Company B. All rights reserved</p>
                </div>
            </footer>
        </div>
    )
}