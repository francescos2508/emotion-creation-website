import Button from '../components/Button.jsx';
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
            {/* <h1>{siteConfig.arttherapytitle}</h1> */}
            <div className='art-therapy-cont'>
                <div className='paragraph-cont'>
                    {p1.subtitle && 
                        <div className='subtitle'><span>{p1.subtitle}</span></div>    
                    }
                    {p1.text && 
                        <div className='paragraph-text'><p dangerouslySetInnerHTML={{__html: p1.text}} /></div>    
                    }
                </div>
                <div className='paragraph-cont'>
                    {p2.subtitle && 
                        <div className='subtitle'><span>{p2.subtitle}</span></div>    
                    }
                    {p2.text && 
                        <div className='paragraph-text'><p dangerouslySetInnerHTML={{__html: p2.text}} /></div>    
                    }
                    <Reveal>
                        <div className='art-resume-cont'>
                            <div className='art-resume'>
                                <div className='doodle-block'><Shape shape='sparkle' /></div>
                                <span>Creative process</span>
                            </div>
                            <div className='art-resume'>
                                <div className='doodle-block'><Shape shape='anatomicalHeart' /></div>
                                <span>Self-discovery</span>
                            </div>
                            <div className='art-resume'>
                                <div className='doodle-block'><Shape shape='house' /></div>
                                <span>Safe space</span>
                            </div>
                        </div>
                    </Reveal>
                    {p3.text && 
                        <div className='paragraph-text'><p dangerouslySetInnerHTML={{__html: p3.text}} /></div>    
                    }
                </div>
                {timeline && 
                    <div className='paragraph-cont'>
                        <div className='timeline'>
                            {/* <svg className="timeline-line" viewBox="0 0 100 1000" preserveAspectRatio="none"><path d="M50 0 C10 100 90 150 50 250 S10 400 50 500 S90 650 50 750 S10 900 50 1000" /></svg> */}
                            {timeline.map((elem, index) => {
                                return (
                                    <div className='timeline-item' key={elem.title}>
                                        <span className="timeline-item-number">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        {/* <div className='timeline-dot' /> */}
                                        <span className='timeline-item-title'>{elem.title}</span>
                                        <span className='timeline-item-desc'>{elem.description}</span>
                                    </div>
                                )
                            })}
                            {/* <div className='timeline-line' /> */}
                            <svg className="timeline-line" viewBox="0 0 100 1000" preserveAspectRatio="none">
                                <path d="M50 0 C58 80 58 170 50 250 C42 330 42 420 50 500 C58 580 58 670 50 750 C42 830 42 920 50 1000" />
                            </svg>
                        </div>
                        <Reveal>
                            <section className="art-therapy-cta cta">
                                <h2>{cta.phrase}</h2>
                                <Button text={cta.buttonText} to="/contact" />
                            </section>
                        </Reveal>
                    </div>
                }
            </div>
        </main>
    );
}

export default ArtTherapy;