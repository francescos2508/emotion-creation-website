import { useCallback, useState } from 'react';
import Media from '../components/Media.jsx';
import useSiteConfig from '../hooks/useSiteConfig.js';
import LightBox from '../components/LightBox.jsx';


function Gallery() {
    const siteConfig = useSiteConfig();
    const medias = siteConfig.gallery;
    const [index, setIndex] = useState(null);
    const closeLightBox = useCallback(() => {
        setIndex(null);
    }, []);
    const showNext = useCallback(() => {
        setIndex(prev => (prev + 1) % medias.length);
    }, [medias.length]);
    const showPrevious = useCallback(() => {
        setIndex(prev => (prev - 1 + medias.length) % medias.length);
    }, [medias.length]);

    return (
        <main className='gallery'>
            <SEO 
                title="Art Therapy Activities and Creative Workshops | Barcelonas"
                description="Explore photos of creative activities, art projects and workshops that encourage children's imagination and self-expression."
            />
            <div className='home-title title'><span>Gallery</span></div>
            <div className='gallery-grid'>
                {medias?.map((media, i) => {
                    return (
                        <div className="gallery-item" key={media.src} onClick={() => setIndex(i)}>
                            <Media src={media.src} alt={media.alt} mediatype={media.mediatype} />
                        </div>
                    )
                })}
            </div>
            <LightBox 
                src={index !== null ? medias[index].src : null} 
                mediatype={medias[index]?.mediatype || null}
                alt={medias[index]?.alt || ''}
                onClose={closeLightBox}
                onNext={showNext}    
                onPrevious={showPrevious}    
            />
        </main>
    );
}

export default Gallery;