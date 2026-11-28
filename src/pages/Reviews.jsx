import useSiteConfig from '../hooks/useSiteConfig.js';

const ReviewCard = ({name, text, date, className}) => {
    return (
        <div className={className}>
            <div className='review-body'>
                "{text}"
            </div>
            <div className='review-name'>
                - {name} {date && ' | '+date}
            </div>
        </div>
    )
}

function Reviews() {
    const siteConfig = useSiteConfig();
    return (
        <main>
            <h2>What people say about me...</h2>
            <div className='reviews-cont'>
                {siteConfig.reviews.map((review) => {
                    return <ReviewCard key={review.id} className='card-review' text={review.text} name={review.name} date={review.date} />
                })}
            </div>
        </main>
    );
}

export default Reviews;