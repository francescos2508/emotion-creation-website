import { Link } from 'react-router-dom';
import Button from '../components/Button';
import useSiteConfig from '../hooks/useSiteConfig';
import { LayoutFreeform, Leaf, Paintbrush, Rainbow, School, School2, Shell, Sun, UserRoundGroup, Wand } from 'lucide-react';
import Shape from '../components/Shape';
import Reveal from '../components/Reveal';

function Home() {
    const siteConfig = useSiteConfig();

    return (
        <main className='home'>
            <Reveal>
                <div className='hero-section'>
                    <img className='hero-background' src={siteConfig.image} />
                    <h1 className='hero-tagline title'>{siteConfig.tagline}</h1>
                </div>
            </Reveal>
            <div className='home-body'>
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
                    <Shape shape='flowerSmall' position={{top: 0, left: '5%'}}/>
                    <Shape shape='flower' position={{bottom: 0, right: '20%'}}/>
                    <div className='home-phrase-cont home-background'>
                        <div className='home-phrase-pic'>
                            <div className='zoom-in'>
                                <img src='/img/frase-home.webp' />
                            </div>
                        </div>
                        <div className='home-phrase-p'>
                            <h2 className='title'>Accompanying each child to discover new worlds</h2>
                            <p className='text' dangerouslySetInnerHTML={{__html: siteConfig.introduction}} />
                        </div>
                    </div>
                </Reveal>
            </div>
            <Reveal>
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
                                    <span className='home-service-title title' dangerouslySetInnerHTML={{__html: service.title}} />
                                </div>
                            )
                        })}
                    </div>
                    <div className=''>
                        <Button text={'Explore'} to={'/services'} />
                    </div>
                </div>
                <div className='home-services-divider-bottom' />
            </Reveal>
            <Reveal>
                <div className='home-about'>
                    <div className='home-title title'>
                        <span>{siteConfig.aboutmetitle}</span>
                    </div>
                    <div className='home-about-cont'>
                        {/* <div className='map-cont'>
                            <img src='/icons/map-border.svg' />
                            <p style={{textAlign: 'center'}} dangerouslySetInnerHTML={{__html: siteConfig.homeabout.phrase}}/>
                            <Button text={siteConfig.homeabout.buttonText} to={'/about'} />
                        </div> */}
                    </div>
                </div>
            </Reveal>
        </main>
    );
}

export default Home;