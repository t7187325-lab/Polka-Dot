function ReviewCard({ review }) {
    const { author, rating, comment, date } = review;

    return (
        <div className="review-card">
            <div className="review-header">
                <span className="review-author">{author}</span>
                <span className="review-stars">{"★".repeat(rating)}{"☆".repeat(5 - rating)}</span>
            </div>
            <p className="review-comment">{comment}</p>
            {date && <span className="review-date">
                {new Date(date).toLocaleDateString()}</span>
            }
        </div>
    );
}

export default ReviewCard;