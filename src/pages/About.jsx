import Button from "../components/Button";
import TypingEffect from "../components/TypingEffect";
import Reveal from "../components/Reveal";
import useSiteConfig from "../hooks/useSiteConfig";

function About() {
  const siteConfig = useSiteConfig();
  // const about = siteConfig.about;
  const about = siteConfig.about2;
  return (
    <main className="about-page">
      <div className="home-title">
        <span>{siteConfig.aboutmetitle}</span>
      </div>
      <div className="about-cont">
        <div className="about-img-cont">
          <img className="about-img" alt={"Portrait of " + siteConfig.name} src={about.introduction.image} />
        </div>
        <div className="about-text-cont">
          <div className="intro-text">
            <p>{about.introduction.helloiam}</p>
            <h2 className="profession typing-title"><TypingEffect words={[about.introduction.profession1, about.introduction.profession2]} /></h2>
            <div className="intro-mantra">
              <p dangerouslySetInnerHTML={{ __html: about.introduction.text }} />
            </div>
            <p dangerouslySetInnerHTML={{ __html: about.introduction.text2 }} />
          </div>
        </div>
      </div>
      <div className="about-cont">
        <div className="about-img-cont">
          <img className="about-img" alt={"Portrait of " + siteConfig.name} src={siteConfig.about2.introduction.image2} />
        </div>
        <div className="about-text-cont">
          
          <div className="body-text">
            {siteConfig.about2.paragraphs && siteConfig.about2.paragraphs.slice(0,2).map((paragraph) => {
              return (
                <div key={paragraph.id} className="about-paragraph">
                  {paragraph.title && <h3>{paragraph.title}</h3>}
                  <p key={paragraph.title} dangerouslySetInnerHTML={{ __html: paragraph.text }} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="about-cont">
        <div className="about-img-cont">
          <img className="about-img" alt={"Portrait of " + siteConfig.name} src={siteConfig.about2.introduction.image3} />
        </div>
        <div className="about-text-cont">
          
          <div className="body-text">
            {siteConfig.about2.paragraphs && siteConfig.about2.paragraphs.slice(2).map((paragraph) => {
              return (
                <div key={paragraph.id} className="about-paragraph">
                  {paragraph.title && <h3>{paragraph.title}</h3>}
                  <p key={paragraph.title} dangerouslySetInnerHTML={{ __html: paragraph.text }} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}

export default About;