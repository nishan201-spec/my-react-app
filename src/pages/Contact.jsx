import React from 'react';

const Contact = () => {
    return (
        <div>
            <section id="contact" style={{ padding: '80px 20px', background: 'linear-gradient(135deg, #182848, #4B6CB7)', color: 'white', textAlign: 'center' }}>
                <h2>Contact Me</h2>
                <p>Let’s build something amazing together! 🚀</p>
                <form style={{ maxWidth: '500px', margin: '30px auto', textAlign: 'left' }}>
                    <input type="text" placeholder="Your Name" style={{ width: '100%', padding: '12px', margin: '10px 0', borderRadius: '5px', border: 'none' }} />
                    <input type="email" placeholder="Your Email" style={{ width: '100%', padding: '12px', margin: '10px 0', borderRadius: '5px', border: 'none' }} />
                    <textarea placeholder="Your Message" style={{ width: '100%', padding: '12px', margin: '10px 0', borderRadius: '5px', border: 'none' }}></textarea>
                    <button type="submit" style={{ background: '#6DD5FA', color: '#182848', padding: '12px 25px', border: 'none', borderRadius: '25px', fontWeight: 600, width: '100%' }}>Send Message</button>
                </form>
                <div style={{ marginTop: '20px' }}>
                    <a href="https://www.linkedin.com/in/mdnishanali?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" style={{ color: '#6DD5FA', margin: '0 10px' }}>LinkedIn</a> |
                    <a href="https://github.com/nishan201-spec" style={{ color: '#6DD5FA', margin: '0 10px' }}>GitHub</a> |
                    <a href="https://wa.me/message/Z5B2MEY5KJKVE1" style={{ color: '#6DD5FA', margin: '0 10px' }}>WhatsApp</a>
                  </div>
            </section>
        </div>
    );
};

export default Contact;