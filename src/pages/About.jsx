import Button from "../components/Button";
import TypingEffect from "../components/TypingEffect";
import Reveal from "../components/Reveal";
import useSiteConfig from "../hooks/useSiteConfig";
import Shape from "../components/Shape";

function About() {
  const siteConfig = useSiteConfig();
  // const about = siteConfig.about;
  const about = siteConfig.about2;
  return (
    <main className="about-page">
      <div className="about-cont">
        <div className="about-text-cont">
          <div className="intro-text">
            <div className="home-title title">
              <span>{siteConfig.aboutmetitle}</span>
            </div>
            <div className="helloiam">
              <span className="title">{about.introduction.helloiam}</span><br />
              <span className="typing-title title"><TypingEffect words={about.introduction.profession1} /></span>
            </div>
            <div className="mywork">
              <p dangerouslySetInnerHTML={{ __html: about.introduction.text2 }} />
            </div>
          </div>
        </div>
        <div className="about-img-cont zoom-in">
          <img className="about-img" alt={"Portrait of " + siteConfig.name} src={about.introduction.image} />
        </div>
      </div>
      <div className="intro-mantra title">
        <div className='doodle-block'><Shape shape='quote' /></div>
        <span dangerouslySetInnerHTML={{ __html: about.introduction.text }} />
        <div className='doodle-block'><Shape shape='quote' /></div>
      </div>
      <div className="about-story-cont">
        <div className="home-title title">
          <span>My journey</span>
        </div>
        <div className='map-cont'>
          <img src='/icons/map-border.svg' />
        </div>
        <div className="about-story-text-cont">
          {about.paragraphs && about.paragraphs.slice(0,3).map((paragraph) => {
            return (
              <div key={paragraph.id} className="about-paragraph" style={{backgroundColor: `var(--${paragraph.bgName})`}}>
                {paragraph.title && <h2 className="title">{paragraph.title}</h2>}
                <p key={paragraph.title} dangerouslySetInnerHTML={{ __html: paragraph.text }} />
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
            <div className="title">
              <span dangerouslySetInnerHTML={{__html: about.paragraphs[4]?.text}} />
            </div>
            <br />
            <div className="title">
              <span dangerouslySetInnerHTML={{__html: about.paragraphs[5]?.text}} />
            </div>
          </div>
        </div>
        <div className="about-img-cont zoom-in">
          <img className="about-img" alt={"Portrait of " + siteConfig.name} src={about.introduction.image} />
        </div>
      </div>
      <Reveal>
        <section className="services-cta bg-mexico">
          <h1 className="title">{siteConfig.contactme.title}</h1>
          <Button text={siteConfig.contactme.buttonText} to="/contact" />
        </section>
      </Reveal>
    </main>
  );
}

export default About;