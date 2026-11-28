import { useParams, Navigate } from "react-router-dom";
import useSiteConfig from "../hooks/useSiteConfig";
import { Star } from "lucide-react";
import Shape from "../components/Shape";
import Reveal from "../components/Reveal";
import Button from "../components/Button";
import Carousel from "../components/Carousel";

export default function ServicePage() {
    const { slug } = useParams();
    const siteConfig = useSiteConfig();
    const service = siteConfig.services?.find(x => x.slug === slug);

    if (!service) {
        return <Navigate to="/404" replace />;
    }

    return (
        <main>
            <div className='single-service'>
                <div className='single-service-pic'>
                    <img className='single-service-img' src={service.coverimage} />
                </div>
                <div className='single-service-info'>
                    <span className='single-service-title'>{service.title}</span>
                    {service.infoperpoints && 
                        <ul className='single-service-list'>
                        {service.infoperpoints.map((info) => <li key={info}><Star size={15} />{info}<div className='nothing' /></li>)}
                        </ul>
                    }
                </div>
            </div>
            <Reveal>
                <div className="single-service-description-cont">
                    <div className="doodles-container">
                        <Shape shape='star' position={{left: '20%', top: 0}}/>
                        <Shape shape='cloud' position={{right: '30%', bottom: '20%'}}/>
                        <Shape shape='wave' position={{left: '0%', bottom: '35%'}}/>
                        <Shape shape='sun' position={{right: '5%', top: '15%'}}/>
                    </div>
                    <div className="single-service-description">
                        <div className="left-part">
                            <span dangerouslySetInnerHTML={{__html: service.description}} />
                        </div>
                        <div className="right-part">
                            <img src={service.image} />
                        </div>
                    </div>
                </div>
            </Reveal>
            <Reveal>
                <section className="services-cta">
                    <h2>{siteConfig.contactme.title}</h2>
                    <p>{siteConfig.contactme.text}</p>
                    <Button text={siteConfig.contactme.buttonText} to="/contact" />
                </section>
            </Reveal>
        </main>
    );
}