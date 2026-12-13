import { Maximize2, Play } from "lucide-react";

export default function Media({src, mediatype, alt=''}) {
    const imgExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'heic'];
    const videoExtensions = ['mp4', 'mov', 'webm', 'ogg'];
    const posterPath = src.replace(/\.[^.]+$/, '')+'-preview.png';
    const extension = src.split('.').pop().toLowerCase();

    if (imgExtensions.includes(extension) || mediatype === 'img') mediatype = 'img';
    if (videoExtensions.includes(extension) || mediatype === 'video') mediatype = 'video';
        
    return (
        <div className={mediatype === 'video' ? "media video" : 'media'}>
            {mediatype === 'video' ? (
                <video src={src} muted poster={posterPath} />
            ) : (
                <img src={src} alt={alt} />
            )}
            <span className="media-btn">
                {mediatype === 'video' ? <Play className="play-icon" /> : <Maximize2 className="maximize-icon" />}
            </span>
        </div>
    )
}