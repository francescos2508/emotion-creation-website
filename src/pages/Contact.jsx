import { Mail, MapPin, Phone } from 'lucide-react';
import { SiInstagram, SiGithub, SiFacebook, SiWhatsapp } from '@icons-pack/react-simple-icons';
import LinkedIn from '../components/Linkedin.jsx';
import useSiteConfig from '../hooks/useSiteConfig.js';
import { useState } from 'react';


function Contact() {
    const siteConfig = useSiteConfig();
    const [email, setEmail] = useState('');
    const [text, setText] = useState('');
    const handleSubmit = () => {
        alert('not developerd yet');
    }

    return (
        <main>
            <div className='contact-cont color-haze'>
                <div className='contacts'>
                    <span className='contact-title title'>Curious about art therapy?<br />Let's talk.</span>
                    <div className='social-cont'>
                        {siteConfig.contact.instagram_link && <a href={siteConfig.contact.instagram_link} className='contact-info' target="_blank" rel="noreferrer">                    
                            <SiInstagram size={30} />
                            {siteConfig.contact.instagram && <span dangerouslySetInnerHTML={{__html: siteConfig.contact.instagram}} />}
                        </a>}
                        {/* {siteConfig.contact.whatsapp_link && <a href={siteConfig.contact.whatsapp_link} className='contact-info' target="_blank" rel="noreferrer">
                            <SiWhatsapp size={30} />
                        </a>} */}
                    </div>
                </div>
                <div className='cont-send-email'>
                    <form className='send-email' onSubmit={handleSubmit}>
                        <div className='input-cont'>
                            <label htmlFor='email'>Your email (required)</label>
                            <input id='email' name='email' autoComplete='email' type='email' value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div className='input-cont'>
                            <label htmlFor='body-text'>Your message (required)</label>
                            <textarea id='body-text' rows={5} value={text} onChange={(e) => setText(e.target.value)} required />
                        </div>
                        {/* Honeypot */}
                        <input type="text" name="botcheck" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />
                        <button className='button'>Send email</button>
                    </form>
                </div>
            </div>
        </main>
    );
}

export default Contact;