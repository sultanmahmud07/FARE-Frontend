"use client"
import React, { useState } from 'react';
import { FaTimes, FaStar } from 'react-icons/fa';

const ReviewPopup = ({ onClose }) => {
    const [rating, setRating] = useState(0);
    const [reviewText, setReviewText] = useState('');

    const handleStarClick = (star) => {
        setRating(star);
    };

    const handleSubmit = () => {
        // Add your logic to handle form submission
        // You can use 'rating' and 'reviewText' state values
        // Reset state and close the popup afterward
        setRating(0);
        setReviewText('');
        onClose();
    };

    return (
        <div className="popup-overlay">
            <div className="popup">
                <div className="popup-header">
                    <h2>SUBMIT A REVIEW</h2>
                    <button className="close-btn" onClick={onClose}>
                        <FaTimes />
                    </button>
                </div>
                <div className="popup-content">
                    <div className="star-row">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <FaStar
                                key={star}
                                className={rating >= star ? 'star-filled' : ''}
                                onClick={() => handleStarClick(star)}
                            />
                        ))}
                    </div>
                    <div className="textarea-row">
            <textarea
                placeholder="Write your review here..."
                value={reviewText}
                className=''
                onChange={(e) => setReviewText(e.target.value)}
            />
                    </div>
                    <div className="submit-row">
                        <button className="submit-btn" onClick={handleSubmit}>
                            Submit
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReviewPopup;
