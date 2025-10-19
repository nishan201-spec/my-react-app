

const Portfolio = () => {
    return (
        <div>
            <section id="portfolio" style={{ background: '#F8F9FA', padding: '80px 20px', textAlign: 'center' }}>
                <h2>My Projects</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', maxWidth: '900px', margin: '30px auto' }}>
                    <div style={{ background: 'white', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', padding: '20px' }}>
                        <img src="../../public/photo/ChatGPT Image Oct 17, 2025, 06_07_53 PM.png" alt="WordPress Portfolio Project" style={{ width: '100%', borderRadius: '8px' }} />
                        <h3>Personal Portfolio Website</h3>
                        <p>Responsive portfolio website built with WordPress and custom CSS.</p>
                        <a href="#" style={{ color: '#4B6CB7' }}>View Live →</a>
                    </div>

                    <div style={{ background: 'white', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', padding: '20px' }}>
                        <img src="../../public/photo/ChatGPT Image Oct 19, 2025, 02_21_10 PM.png" alt="Business Website" style={{ width: '100%', borderRadius: '8px' }} />
                        <h3>Business Landing Page</h3>
                        <p>Clean business homepage built with React & Bootstrap CSS.</p>
                        <a href="#" style={{ color: '#4B6CB7' }}>View Live →</a>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Portfolio;
