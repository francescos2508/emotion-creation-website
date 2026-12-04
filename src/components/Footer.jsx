import { SiFacebook, SiGithub, SiInstagram, SiWhatsapp } from "@icons-pack/react-simple-icons";
import { Mail, Phone, Copyright } from "lucide-react";
import LinkedIn from "./Linkedin";
import useSiteConfig from "../hooks/useSiteConfig";
import Shape from "./Shape";
import { Link, NavLink } from "react-router-dom";

export default function Footer() {
    const siteConfig = useSiteConfig();

    return (
        // <div className='footer'>
        //     <div className="footer-cont">
        //         <div className="footer-name">
        //             {siteConfig.name+' - '+siteConfig.profession}
        //         </div>
        //         <div className="footer-body">
        //             <div className='social-cont'>
        //                 {siteConfig.contact.instagram_link && <a href={siteConfig.contact.instagram_link} className='contact-info' target="_blank" rel="noreferrer">                    
        //                     <SiInstagram size={25} />
        //                 </a>}
        //                 {siteConfig.contact.whatsapp_link && <a href={siteConfig.contact.whatsapp_link} className='contact-info' target="_blank" rel="noreferrer">
        //                     <SiWhatsapp size={25} />
        //                 </a>}
        //             </div>
        //             {siteConfig.contact.email && <a href={'mailto:'+siteConfig.contact.email} target='_blank' rel='noreferrer' className="contact-info">
        //                 <Mail size={20} /> 
        //                 {siteConfig.contact.email}
        //             </a>}
        //         </div>
        //         <div className="footer-foot">
        //             <div className="copyright">
        //                 <Copyright size={20} />
        //                 <span>2026 Emotion & Creation · Regina Ledesma Galicia</span>
        //             </div>
        //             <div className="powered-by">
        //                 <span>Built by Francesco Saramin</span>
        //             </div>
        //         </div>
        //     </div>
        // </div>
        <div className="footer">
            <div className="footer-body">
                <div className="footer-brand">
                    <span className="footer-name title">
                        {siteConfig.name}
                    </span>
                    <br />
                    <span className="footer-profession">
                        {siteConfig.profession}
                    </span>
                    <br />
                    <div className="doodle-block"><Shape shape={'heart'} style={{width: '4rem', height: '4rem', transform: 'rotate(-10deg)'}} color="var(--background)" /></div>
                </div>

                <div className="footer-contact">
                    <div className="doodle-block" style={{marginLeft: '60%'}}><Shape shape={'balloon'} style={{width: '4rem', height: '4rem', transform: 'rotate(10deg)'}} color="var(--background)" /></div>
                    <div className='social-cont'>
                        {siteConfig.contact.instagram_link && <a href={siteConfig.contact.instagram_link} className='contact-info' target="_blank" rel="noreferrer">
                            <SiInstagram size={25} />
                            {siteConfig.contact.instagram && <span>{siteConfig.contact.instagram}</span>}
                        </a>}
                        {siteConfig.contact.whatsapp_link && <a href={siteConfig.contact.whatsapp_link} className='contact-info' target="_blank" rel="noreferrer">
                            <SiWhatsapp size={25} />
                        </a>}
                    </div>
                    {siteConfig.contact.email && <a href={'mailto:' + siteConfig.contact.email} target='_blank' rel='noreferrer' className="contact-info">
                        <Mail size={25} />
                        {siteConfig.contact.email}
                    </a>}
                </div>

                <div className="navigation">
                    <ul className='footer-navlist'>
                        {siteConfig.navigation.map((item) => (
                            <li key={item.path}>
                                <Link to={item.path} className='footer-navlink' >
                                    <span>{item.label}</span>
                                    <span>→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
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
    )
}