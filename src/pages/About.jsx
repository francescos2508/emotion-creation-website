import Button from "../components/Button";
import TypingEffect from "../components/TypingEffect";
import Reveal from "../components/Reveal";
import useSiteConfig from "../hooks/useSiteConfig";
import Shape from "../components/Shape";
import Cta from "../components/Cta";
import SEO from "../components/SEO";


function About() {
  const siteConfig = useSiteConfig();
  const about = siteConfig.about;

  return (
    <main>
      <SEO 
        title="About Regina Ledesma Galicia | Art Therapist"
        description="Meet Regina Ledesma Galicia and discover her approach to art therapy, creativity and emotional expression for children in Barcelona."
      />
      <div className="about-cont">
        <div className="about-text-cont">
          <div className="intro-text">
            <div className="home-title title">
              <span>{siteConfig.aboutmetitle}</span>
            </div>
            <div className="helloiam">
              <span className="title">{about.introduction.helloiam}</span><br />
              <span className="typing-title title"><TypingEffect words={about.introduction.profession} /></span>
            </div>
            <div className="mywork color-haze">
              <p dangerouslySetInnerHTML={{ __html: about.introduction.text2 }} />
            </div>
          </div>
        </div>
        <div className="about-img-cont">
          <div className="doodles-container">
            <Shape shape={'butterfly'}  color='var(--color-asia)' style={{top: '10%', left: '5%', width: '7rem', height: '7rem'}} />
            <Shape shape={'quote'}  color='var(--color-mx-red)' style={{top: '0%', left: '80%', width: '10rem', height: '10rem'}} />
            <Shape shape={'waveVertical'} color='var(--color-mx-green)' style={{top: '70%', left: '75%', width: '10rem', height: '10rem'}} />
          </div>
          <div className="about-img zoom-in">
            <img alt={"Portrait of " + siteConfig.name} src={about.introduction.image} />
          </div>
        </div>
      </div>
      <div className="intro-mantra title color-haze">
        <div className='doodle-block'><Shape shape='quote' color="var(--color-accent)" /></div>
        <span dangerouslySetInnerHTML={{ __html: about.introduction.text }} />
        <div className='doodle-block'><Shape shape='quoteClose' color="var(--color-accent)" /></div>
      </div>
      <div className="about-story-cont">
        <div className="home-title title">
          <span>My journey</span>
        </div>
        <div className='map-cont color-haze'>
          <img src='/icons/map-border.svg' />
        </div>
        <div className="about-story-text-cont">
          {about.paragraphs && about.paragraphs.slice(0,3).map((paragraph) => {
            return (
              <div key={paragraph.id} className="about-paragraph" style={{backgroundColor: `var(--${paragraph.bgName})`}}>
                {paragraph.title && <h2 className="title">{paragraph.title}</h2>}
                <p dangerouslySetInnerHTML={{ __html: paragraph.text }} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="about-cont row-reverse">
        <div className="about-text-cont">
          <div className="intro-text">
            <div className="title">
              <h2 dangerouslySetInnerHTML={{__html: about.paragraphs[3]?.text}} />
            </div>
            <br />
            <div><span dangerouslySetInnerHTML={{__html: about.paragraphs[4]?.text}} /></div>
            <br />
            <div ><span dangerouslySetInnerHTML={{__html: about.paragraphs[5]?.text}} /></div>
          </div>
        </div>
        <div className="about-img-cont zoom-in">
          <div className="doodles-container">
            <Shape shape={'sparkle'} color='var(--color-button)' style={{top: '7%', left: '0%', width: '7rem', height: '7rem'}} />
            <Shape shape={'quote'} color='var(--color-mx-green)' style={{top: '0%', right: '0%', width: '10rem', height: '10rem'}} />
            <Shape shape={'pencilScribble'} color='var(--color-barna)' style={{bottom: '0%', left: '2%', width: '10rem', height: '10rem'}} />
          </div>
          <div className="about-img zoom-in">
            <img alt={"Portrait of " + siteConfig.name} src={about.introduction.image2} />
          </div>
        </div>
      </div>
      <Reveal>
        <Cta className='color-haze bg-mexico' title={siteConfig.contactme.title} buttonText={siteConfig.contactme.buttonText} to={'/contact'} />
      </Reveal>
    </main>
  );
}

export default About;