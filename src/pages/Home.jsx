import React from 'react';

const Home = () => {
    return (
        <div>
            <section className="hero" style={{ background: 'linear-gradient(135deg, #4B6CB7, #182848)', color: 'white', textAlign: 'center', padding: '100px 20px' }}>
                <img src="../../public/FB_IMG_1760867108132.jpg" alt="Md Nishan Ali - Web Developer" style={{ width: '150px', height: '150px', borderRadius: '50%', marginBottom: '20px' }} />
                <h1>Md Nishan Ali</h1>
                <h2>Web Developer & Designer</h2>
                <p>Building modern, responsive, and user-friendly websites with WordPress & React.</p>
                <div style={{ marginTop: '30px' }}>
                    <a href="#portfolio" style={{ background: '#6DD5FA', padding: '12px 25px', borderRadius: '25px', color: '#182848', fontWeight: 600, textDecoration: 'none' }}>View Portfolio</a>
                    <a href="#contact" style={{ border: '2px solid #6DD5FA', padding: '12px 25px', borderRadius: '25px', color: '#6DD5FA', marginLeft: '15px', textDecoration: 'none' }}>Hire Me</a>
                </div>
            </section>

        </div>
    );
};

export default Home;