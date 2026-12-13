import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";

export default function LightBox({ src, mediatype, onClose, onPrevious, onNext, alt = '' }) {
    if (!src) return null;

    const imgExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'heic'];
    const videoExtensions = ['mp4', 'mov', 'webm', 'ogg'];
    const posterPath = src.replace(/\.[^.]+$/, '')+'-preview.png';
    const extension = src.split('.').pop().toLowerCase();
    if (imgExtensions.includes(extension) || mediatype === 'img') mediatype = 'img';
    if (videoExtensions.includes(extension) || mediatype === 'video') mediatype = 'video';

    const touchStartX = useRef(null);
    const handleTouchStart = (e) => {
        touchStartX.current = e.changedTouches[0].screenX;
    }
    const handleTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const touchEndX = e.changedTouches[0].screenX;
        const distance = touchEndX - touchStartX.current;
        
        const trigger = 50;
        (distance > trigger) ? onPrevious() : (distance < -trigger) ? onNext() : null; 
        touchStartX.current = null;
    }

    useEffect(() => {
        if (!src) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') onPrevious();
            if (e.key === 'ArrowRight') onNext();
        }
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [src, onClose, onPrevious, onNext])

    return (
        <div className="lightbox" onClick={onClose} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            <button onClick={onClose} className="lightbox-close" aria-label="Close lightbox"><X /></button>
            {onPrevious && <button onClick={(e) => {e.stopPropagation(); onPrevious(); }} className="lightbox-prev" aria-label="Previous content"><ChevronLeft /></button>}
            <div className="lightbox-content" key={src} onClick={(e) => e.stopPropagation()}>
                {mediatype === 'video' ? (
                    <video src={src} preload="metadata" muted autoPlay loop controls poster={posterPath} />
                ) : (
                    <img src={src} alt={alt} />
                )}
            </div>
            {onNext && <button onClick={(e) => {e.stopPropagation(); onNext(); }} className="lightbox-next" aria-label="Next content"><ChevronRight /></button>}
        </div>
    )
}