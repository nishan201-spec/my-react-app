import React from 'react';

const About = () => {
    return (
        <div>
            <section id="about" style={{ background: '#F8F9FA', padding: '80px 20px', textAlign: 'center' }}>
                <h2>About Me</h2>
                <p style={{ maxWidth: '700px', margin: '20px auto', color: '#212529' }}>
                    Hi, I’m <strong>Md Nishan Ali</strong> — a passionate <strong>Web Developer</strong> who loves building clean, responsive, and modern websites.
                    I specialize in <strong>WordPress, HTML, CSS, Bootstrap, JavaScript, and React</strong>. My goal is to create websites that not only look great but perform flawlessly.
                </p>
                {/* <video src="your-intro-video.mp4" controls style={{ width: '60%', marginTop: '30px', borderRadius: '15px' }}></video> */}
                <img src="../../public/ChatGPT Image Oct 19, 2025, 02_52_14 PM.png" controls style={{ width: '60%', marginTop: '30px', borderRadius: '15px' }} />
            </section>

        </div>
    );
};
export default About;