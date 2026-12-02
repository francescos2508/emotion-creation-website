import Button from "./Button";

export default function Cta({title, text, buttonText, to, className}) {
    return (
        <section className={`cta ${className}`}>
            <h2 className="cta-title">{title}</h2>
            {text && <p>{text}</p>}
            <Button text={buttonText} to={to} />
        </section>
    )
}