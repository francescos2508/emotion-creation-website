import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import { useState } from "react";
import './Carousel.css';
import { createPortal } from "react-dom";

export default function Carousel( {images = [], slideimgs = 1} ) {
    const [index, setIndex] = useState(0);
    const [cmdShow, setCmdShow] = useState(false);
    const [bigImage, setBigImage] = useState(null);

    if (images.length === 0) return null;
    
    const pages = [];

    for (let i = 0; i < images.length; i += slideimgs) {
        pages.push(images.slice(i, i + slideimgs));
    }

    const changeIndex = (direction) => {
        setIndex((current) => (current + direction + pages.length) % pages.length);
    }
    const showCommands = () => setCmdShow(true);
    const hideCommands = () => setCmdShow(false);

    return (
        <div className="carousel" style={{ "--slideimgs": slideimgs }} onMouseEnter={showCommands} onMouseLeave={hideCommands}>
            <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
                {/* {images.map((image) => (
                    <div className="carousel-slide" key={image}>
                        <img src={image} alt="" onMouseEnter={showCommands} onMouseLeave={hideCommands} />
                    </div>
                ))} */}
                {pages.map((page, i) => (
                    <div className="carousel-page" key={i}>
                        {page.map((image) => (
                            <div className="carousel-slide" key={image}>
                                <img src={image} alt="" onClick={() => setBigImage(image)} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
            {/* <img className={direction === 1 ? 'carousel-img slide-right' : 'carousel-img slide-left'} src={images[index]} style={{'--direction': direction}} /> */}

            {pages.length > 1 && 
                <div className="carousel-commands" style={{opacity: cmdShow ? '1' : '0'}} onMouseEnter={showCommands} onMouseLeave={hideCommands}>
                    <button type="button" className="carousel-arrow carousel-prev" onClick={() => changeIndex(-1)} aria-label="Previous page">
                        <ChevronLeft aria-hidden="true" />
                    </button>

                    <div className="carousel-index">
                        {pages.map((img, i) => {
                            return (
                                <button type="button" key={i} className={i === index ? "carousel-dot active" : "carousel-dot"} onClick={() => setIndex(i)} aria-label={`Go to page ${i + 1}`} aria-current={i === index ? "true" : undefined} />
                            )
                        })}
                    </div>

                    <button type="button" className="carousel-arrow carousel-next" onClick={() => changeIndex(1)} aria-label="Next page">
                        <ChevronRight aria-hidden="true" />
                    </button>
                </div>
            }
            {bigImage && createPortal(
                <div className="carousel-lightbox" onClick={() => setBigImage(null)} role="dialog" aria-modal="true" aria-label="Image preview">
                    <div className="carousel-lightbox-cmd">
                        <a href={bigImage} download onClick={(e) => e.stopPropagation()} className="carousel-download" aria-label="Download image">
                            <Download size={30}/>
                        </a>
                        <button type="button" className="carousel-close" onClick={() => setBigImage(null)} aria-label="Close image">
                            <X size={30}/>
                        </button>
                    </div>
                    <img src={bigImage} onClick={(e) => e.stopPropagation()}/>
                </div>,
                document.body)}
        </div>
    )
}