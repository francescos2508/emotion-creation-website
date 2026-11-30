import { Image, Star } from 'lucide-react';
import Carousel from '../components/Carousel.jsx';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import useSiteConfig from '../hooks/useSiteConfig.js';
import Shape from '../components/Shape.jsx';

function Services() {
  const siteConfig = useSiteConfig();
  return (
    <main>
      <div className='home-title'>
        <span>{siteConfig.servicestitle}</span>
      </div>
      <div className='services-cont'>
        {siteConfig.services.map((service) => {
          return (
            <Reveal key={service.title}>
              <div className='service-card'>
                {service.image ? (
                  <div className='service-picture-part'>
                    <div className='service-pic zoom-in' style={{clipPath: `url(#services--${service.slug})`, aspectRatio: '1 / 1'}}>
                        <img className='service-img' src={service.coverimage} />
                    </div>
                    {/* <Carousel images={service.images} slideimgs={service.slideimgs}/> */}
                  </div>
                ) : (
                  <div className="service-placeholder-cont">
                    <div className="service-placeholder">
                      <Image size={50} strokeWidth={1.5} />
                    </div>
                  </div>
                )}
                <div className='service-info'>
                  <span className='service-title'>{service.title}</span>
                  <span className='service-desc' dangerouslySetInnerHTML={{__html: service.description}} />
                  {service.infoperpoints && 
                    <ul className='service-list'>
                      {service.infoperpoints.map((info) => <li key={info}><Star size={15} />{info}  </li>)}
                    </ul>
                  }
                  {/* <Button text={siteConfig.seemore} to={`/services/${service.slug}`} /> */}
                </div>
              </div>
            </Reveal>
        )})}
        <Reveal>
          <section className="services-cta">
            <h2>{siteConfig.contactme.title}</h2>
            <p>{siteConfig.contactme.text}</p>
            <Button text={siteConfig.contactme.buttonText} to="/contact" />
          </section>
        </Reveal>
      </div>
    </main>
  );
}

export default Services;