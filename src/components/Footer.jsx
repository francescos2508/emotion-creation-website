import { SiFacebook, SiGithub, SiInstagram, SiWhatsapp } from "@icons-pack/react-simple-icons";
import { Mail, Phone, Copyright } from "lucide-react";
import LinkedIn from "./Linkedin";
import useSiteConfig from "../hooks/useSiteConfig";

export default function Footer() {
    const siteConfig = useSiteConfig();

    return (
        <div className='footer'>
            <div className="footer-cont">
                <div className="footer-name">
                    {siteConfig.name+' - '+siteConfig.profession}
                </div>
                <div className="footer-body">
                    <div className='social-cont'>
                        {siteConfig.contact.instagram_link && <a href={siteConfig.contact.instagram_link} className='contact-info' target="_blank" rel="noreferrer">                    
                            <SiInstagram size={25} />
                        </a>}
                        {siteConfig.contact.whatsapp_link && <a href={siteConfig.contact.whatsapp_link} className='contact-info' target="_blank" rel="noreferrer">
                            <SiWhatsapp size={25} />
                        </a>}
                    </div>
                    {siteConfig.contact.email && <a href={'mailto:'+siteConfig.contact.email} target='_blank' rel='noreferrer' className="contact-info">
                        <Mail size={20} /> 
                        {siteConfig.contact.email}
                    </a>}
                </div>
                <div className="footer-foot">
                    <div className="copyright">
                        <Copyright size={20} />
                        <span>2026 Emotion & Creation · Regina Ledesma Galicia</span>
                    </div>
                    <div className="powered-by">
                        <span>Built by Francesco Saramin</span>
                    </div>
                </div>
            </div>
        </div>
    )
}