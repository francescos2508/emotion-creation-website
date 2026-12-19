import { Link } from 'react-router-dom';
import Button from '../components/Button';
import useSiteConfig from '../hooks/useSiteConfig';
import { LayoutFreeform, Leaf, Paintbrush, Rainbow, School, School2, Shell, Sun, UserRoundGroup, Wand } from 'lucide-react';
import Shape from '../components/Shape';
import Reveal from '../components/Reveal';
import Cta from '../components/Cta';
import { useEffect, useState } from 'react';
import SEO from '../components/SEO';

function Home() {
    const siteConfig = useSiteConfig();
    const slides = siteConfig.homecarousel;
    const [idx, setIdx] = useState(0);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setIdx((prev) => (prev + 1) % slides.length);
        }, 8000);  /* if you change this, then change also the transition in global.css (.hero-slide img) to keep them sychronized */

        return () => clearInterval(interval);
    }, [slides.length]);

    

    return (
        <main className='home'>
            <SEO 
                title="Children's Art Therapy in Barcelona | Regina Ledesma Galicia"
                description="Discover creative art therapy sessions and workshops for children in Barcelona. Explore creativity, expression and connection."
            />

            {/* <div className='home-hero'>
                <img className='hero-background' src={siteConfig.image} />
                <span className='hero-tagline title'>{siteConfig.tagline}</span>
            </div> */}

            <div className='hero-carousel'>
                <div className="hero-track">
                    {slides && slides.map((img, i) => {
                        return (
                            <div className={`hero-slide ${idx === i ? 'active' : ''}`} key={img.src}>
                                <img className='hero-img' src={img.src} />
                                <span className='hero-tagline title'>{img.text}</span>
                            </div>
                        )
                    })}
                    {/* <div className='hero-slide'>
                        <img className='hero-img' src={siteConfig.image} />
                        <span className='hero-tagline title'>{siteConfig.tagline}</span>
                    </div>
                    <div className='hero-slide'>
                        <img className='hero-img' src={siteConfig.gallery[5].src} />
                        <span className='hero-tagline title'>pippo</span>
                    </div> */}
                </div>
            </div>

            <div className='home-art-therapy'>
                <Reveal>
                    <div className='home-title title'>
                        <span>Explore with . . .</span>
                    </div>
                    <div className='art-resume-cont'>
                        <div className='art-resume'>
                            <div className='doodle-block bounce'><Shape shape='paintBrush' /></div>
                            {/* <Paintbrush  /> */}
                            <span>Creativity</span>
                        </div>
                        <div className='art-resume'>
                            <div className='doodle-block bounce'><Shape shape='paintSplash' /></div>
                            {/* <Wand  /> */}
                            <span>Freedom</span>
                        </div>
                        <div className='art-resume'>
                            <div className='doodle-block bounce'><Shape shape='rainbow' /></div>
                            <span>Connection</span>
                        </div>
                    </div>
                </Reveal>
                <Reveal>
                    <Shape shape='flowerSmall' style={{top: 0, left: '5%'}} rotate={true} color='var(--color-primary)' />
                    <Shape shape='flower' style={{bottom: 0, right: '20%'}} rotate={true} color='var(--color-iceland)' />
                    <div className='home-phrase color-haze'>
                        <span className='title'>{siteConfig.home_at.title}</span>
                        <p className='text' dangerouslySetInnerHTML={{__html: siteConfig.home_at.text}} />
                        <Button text={'Why Art Therapy?'} to={'/arttherapy'} />
                    </div>
                </Reveal>
            </div>

            <div className='home-services-divider-top' />
            <div className='home-services'>
                <div className='home-title title'>
                    <span>{siteConfig.servicestitle}</span>
                </div>
                <div className='home-services-cont'>
                    {siteConfig.services && siteConfig.services.map((service) => {
                        return (
                            <div className='home-service-card' key={service.slug}>
                                <div className=''>
                                    <img src={service.coverimage || service.image} alt={service.title} />
                                </div>
                                <span className='title' dangerouslySetInnerHTML={{__html: service.title}} />
                            </div>
                        )
                    })}
                </div>
                <div className='flex-center'>
                    <Button className='button-reverse' text={'Explore'} to={'/services'} />
                </div>
            </div>
            <div className='home-services-divider-bottom' />

            <Reveal>
                <div className='home-about'>
                    <div className='home-title title'>
                        <span>{siteConfig.aboutmetitle}</span>
                    </div>
                    <div className='home-about-cont'>
                        <div className='home-about-img zoom-in'>
                            <img src={siteConfig.homeabout.image} />
                        </div>
                        <div className='home-about-body flex-center color-haze'>
                            <div className='doodle-block'><Shape shape='quote' color='var(--color-accent)' /></div>
                            <div className='intro-mantra title'>
                                <span className='home-mantra' dangerouslySetInnerHTML={{__html: siteConfig.homeabout.phrase}} />
                            </div>
                            <div className='doodle-block' style={{alignSelf: 'flex-end'}}><Shape shape='quoteClose' color='var(--color-accent)' /></div>
                            <Button text={siteConfig.homeabout.buttonText} to={'/about'} />
                        </div>
                    </div>
                </div>
            </Reveal>
            <Reveal>
                <Cta />
            </Reveal>
        </main>
    );
}

export default Home;