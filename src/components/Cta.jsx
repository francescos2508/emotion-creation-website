import useSiteConfig from "../hooks/useSiteConfig";
import Button from "./Button";


export default function Cta({title, text, buttonText, to, className}) {
    const siteConfig = useSiteConfig();
    if (!title) title = siteConfig.contactme?.title;
    if (!buttonText) buttonText = siteConfig.contactme?.buttonText;
    if (!to) to = siteConfig.contactme?.to || '/contact';
    if (!className) className = 'color-haze bg-mexico';

    return (
        <section className={`cta flex-center ${className}`}>
            <h2 className="cta-title title">{title}</h2>
            {text && <p>{text}</p>}
            <Button text={buttonText} to={to} />
        </section>
    )
}