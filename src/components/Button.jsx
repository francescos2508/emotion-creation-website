import { Link } from 'react-router-dom';

export default function Button({ text, to, className = '' }) {

    return (
        <Link to={to} className={`button ${className}`}>
            <span>{text}</span>
        </Link>
    )
}