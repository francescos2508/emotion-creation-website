import { useEffect, useState } from 'react';

export default function TypingEffect({ words }) {
    const wordList = Array.isArray(words) ? words : [words];

    const fullText = wordList.join('\n');

    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        let delay = isDeleting ? 50 : 100;

        if (!isDeleting && text === fullText) {
            delay = 2000;
        }

        if (isDeleting && text === '') {
            delay = 500;
        }

        const timer = setTimeout(() => {
            if (!isDeleting && text === fullText) {
                setIsDeleting(true);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
            } else if (isDeleting) {
                setText(prev => prev.slice(0, -1));
            } else {
                setText(fullText.slice(0, text.length + 1));
            }
        }, delay);

        return () => clearTimeout(timer);
    }, [text, isDeleting, fullText]);

    return (
        <span className="typing-effect">
            {text}
            <span className="typing-marker">|</span>
        </span>
    );
}