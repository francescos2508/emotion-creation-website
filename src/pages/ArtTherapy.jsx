import Button from '../components/Button.jsx';
import Cta from '../components/Cta.jsx';
import Reveal from '../components/Reveal.jsx';
import Shape from '../components/Shape.jsx';
import useSiteConfig from '../hooks/useSiteConfig.js';


function ArtTherapy() {
    const siteConfig = useSiteConfig();
    const p1 = siteConfig.arttherapy?.paragraph1;
    const p2 = siteConfig.arttherapy?.paragraph2;
    const p3 = siteConfig.arttherapy?.paragraph3;
    const timeline = siteConfig.arttherapy?.timeline;
    const cta = siteConfig.arttherapy?.cta;
    return (
        <main>
            <div className='at-title home-title color-haze'>
                <span>{siteConfig.arttherapytitle}</span>
            </div>
            <div className='art-therapy-cont'>
                {timeline && 
                    <div className='timeline-cont'>
                        <div className='timeline'>
                            {timeline.map((elem, index) => {
                                return (
                                    <div className='timeline-item' key={elem.title}>
                                        <span className="timeline-item-number title">
                                            {String(index + 1).padStart(2, '0')}
                                            <div className='doodle-block'><Shape shape={elem.shape} /></div>
                                        </span>
                                        <span className='timeline-item-title title'>{elem.title}</span>
                                        <span className='timeline-item-desc'>{elem.description}</span>
                                    </div>
                                )
                            })}
                            <svg className="timeline-line" viewBox="0 0 100 1000" preserveAspectRatio="none">
                                <path d="M50 0 C58 80 58 170 50 250 C42 330 42 420 50 500 C58 580 58 670 50 750 C42 830 42 920 50 1000" />
                            </svg>
                            <div className="timeline-point point-1" />
                            <div className="timeline-point point-2" />
                            <div className="timeline-point point-3" />
                            <div className="timeline-point point-4" />
                        </div>
                    </div>
                }
                <div className='paragraphs-cont'>
                    <div className='paragraph rose'>
                        {p1.subtitle && 
                            <div className='subtitle title'><span>{p1.subtitle}</span></div>    
                        }
                        {p1.text && 
                            <div className='paragraph-text'><p dangerouslySetInnerHTML={{__html: p1.text}} /></div>    
                        }
                    </div>
                    <div className='paragraph turquoise'>
                        {p2.subtitle && 
                            <div className='subtitle title'><span>{p2.subtitle}</span></div>    
                        }
                        {p2.text && 
                            <div className='paragraph-text'><p dangerouslySetInnerHTML={{__html: p2.text}} /></div>    
                        }
                    </div>
                </div>
                <div className='paragraph-main color-haze'>
                    {p2.subtitle && 
                        <div className='subtitle title'><span>{p3.subtitle}</span></div>    
                    }
                    {p3.text && 
                        <div className='paragraph-text'><p dangerouslySetInnerHTML={{__html: p3.text}} /></div>    
                    }
                </div>
                <Reveal>
                    <Cta />
                </Reveal>
            </div>
        </main>
    );
}

export default ArtTherapy;