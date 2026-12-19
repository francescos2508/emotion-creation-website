import { Mail, MapPin, Phone } from 'lucide-react';
import { SiInstagram, SiGithub, SiFacebook, SiWhatsapp } from '@icons-pack/react-simple-icons';
import LinkedIn from '../components/Linkedin.jsx';
import useSiteConfig from '../hooks/useSiteConfig.js';
import { useState } from 'react';


function Contact() {
    const siteConfig = useSiteConfig();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [text, setText] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSending(true);
        setStatus('');

        const formData = new FormData(e.target);
        formData.append('access_key', 'd7023eac-54eb-492a-8420-cda90ea00404');
        formData.append('subject', 'New contact request - Art Therapy');
        formData.append('from_name', 'Art Therapy Website');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (response.ok && result.success) {
                setStatus('Email sent successfully!');
                setName('');
                setEmail('');
                setText('');
                e.target.reset();
            } else {
                setStatus('Something went wrong. Please try again.');
            }
        } catch {
            setStatus('Unable to send the email. Please try again.');
        } finally {
            setIsSending(false);
        }
    };

    return (
        <main>
            <SEO 
                title="Contact Regina Ledesma Galicia | Barcelona"
                description="Get in touch with Regina Ledesma Galicia to learn more about children's art therapy sessions and creative workshops in Barcelona."
            />
            <div className='contact-cont color-haze'>
                <div className='contacts'>
                    <span className='contact-title title'>{siteConfig.contactme.title}<br />{siteConfig.contactme.buttonText}</span>
                    <div className='social-cont'>
                        {siteConfig.contact.instagram_link && <a href={siteConfig.contact.instagram_link} className='contact-info' target="_blank" rel="noreferrer">                    
                            <SiInstagram size={30} />
                            {siteConfig.contact.instagram && <span dangerouslySetInnerHTML={{__html: siteConfig.contact.instagram}} />}
                        </a>}
                    </div>
                </div>
                <div className='cont-send-email'>
                    <form className='send-email' onSubmit={handleSubmit}>
                        <div className='input-cont'>
                            <label htmlFor='name'>Your name (required)</label>
                            <input id='name' name='name' type='text' value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>
                        <div className='input-cont'>
                            <label htmlFor='email'>Your email (required)</label>
                            <input id='email' name='email' autoComplete='email' type='email' value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div className='input-cont'>
                            <label htmlFor='body-text'>Your message (required)</label>
                            <textarea id='body-text' name="message" rows={5} value={text} onChange={(e) => setText(e.target.value)} required />
                        </div>
                        {/* Honeypot */}
                        <input type="text" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />
                        <button type="submit" className="button" disabled={isSending}>
                            {isSending ? 'Sending...' : 'Send email'}
                        </button>
                        {status && <p role="status">{status}</p>}
                    </form>
                </div>
            </div>
        </main>
    );
}

export default Contact;