import { Image, Star } from 'lucide-react';
import Carousel from '../components/Carousel.jsx';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import useSiteConfig from '../hooks/useSiteConfig.js';
import Shape from '../components/Shape.jsx';
import Cta from '../components/Cta.jsx';
import SEO from '../components/SEO.jsx';

function Services() {
  const siteConfig = useSiteConfig();
  const doodles = [
    [{shape: 'sun', color: 'var(--color-button)', top: '5%', left: '90%'}, {shape: 'sparkle', color: 'var(--color-primary)', top: '85%', left: '75%'}],
    [{shape: 'smile', color: 'var(--color-mx-green)', top: '90%', left: '5%'}, {shape: 'cloud', color: 'var(--color-muted)', top: '0%', left: '85%'}],
    [{shape: 'spiral', color: 'var(--color-mx-red)', top: '3%', left: '85%'}],
  ];

  return (
    <main>
      <SEO 
        title="Art Therapy Sessions and Workshops for Children | Barcelona"
        description="Explore individual art therapy sessions and small-group creative workshops for children in Barcelona."
      />
      <div className='home-title title'>
        <span>{siteConfig.servicestitle}</span>
      </div>
      <div className='services-cont'>
        {siteConfig.services.map((service, idx) => {
          return (
            <Reveal key={service.title}>
              <div className='service-card'>
                {service.coverimage ? (
                  <div className='service-picture-part'>
                    <div className='service-pic zoom-in' style={{clipPath: `url(#services--${service.slug})`, aspectRatio: '1 / 1'}}>
                        <img className='service-img' src={service.coverimage} />
                    </div>
                  </div>
                ) : (
                  <div className="service-placeholder-cont">
                    <div className="service-placeholder">
                      <Image size={50} strokeWidth={1.5} />
                    </div>
                  </div>
                )}
                <div className='service-info'>
                  <span className='service-title title'>{service.title}</span>
                  <span className='service-desc' dangerouslySetInnerHTML={{__html: service.description}} />
                  {service.infoperpoints && 
                    <ul className='service-list'>
                      {service.infoperpoints.map((info) => <li key={info}><Star size={15} />{info}  </li>)}
                    </ul>
                  }
                </div>
                <div className='doodles-container'>
                  {doodles[idx] && doodles[idx].map((doodle) => {
                    return ( <Shape key={doodle.shape+doodle.top+doodle.left} shape={doodle.shape} color={doodle.color} style={{top: doodle.top, left: doodle.left}} />)
                  })}
                </div>
              </div>
            </Reveal>
        )})}
        <Reveal>
          <Cta title={siteConfig.contactme.title} buttonText={siteConfig.contactme.buttonText} to={'/contact'} />
        </Reveal>
      </div>
    </main>
  );
}

export default Services;