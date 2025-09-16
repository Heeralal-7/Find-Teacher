import React, { useState } from 'react';
import axios from 'axios';
import '../../Assets/Css/Testimonial.css';

const TestimonialForm = () => {
    // FIXED: Renamed the constant to avoid conflict with the browser's URL object
    const API_URL = "YOUR_API_ENDPOINT";

    // State for form fields
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [quote, setQuote] = useState('');
    const [rating, setRating] = useState(0);
    const [imageFile, setImageFile] = useState(null);

    // State for UI feedback
    const [imagePreview, setImagePreview] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // State for interactive star rating
    const [hoverRating, setHoverRating] = useState(0);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            // FIXED: Now correctly references the browser's window.URL object
            setImagePreview(window.URL.createObjectURL(file));
        }
    };

    const resetForm = () => {
        setName('');
        setLocation('');
        setQuote('');
        setRating(0);
        setImageFile(null);
        setImagePreview('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!name || !location || !quote || rating === 0 || !imageFile) {
            setError('All fields, including image and rating, are required.');
            return;
        }

        setLoading(true);

        const formData = new FormData();
        formData.append('name', name);
        formData.append('location', location);
        formData.append('quote', quote);
        formData.append('rating', rating);
        formData.append('image', imageFile);

        try {
            const token = localStorage.getItem("token");
            // UPDATED: Use the newly named constant for the API call
            await axios.post(`${API_URL}/testimonial/create`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'token': token
                }
            });

            setSuccess('Testimonial added successfully!');
            resetForm();

        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred while uploading.');
        } finally {
            setLoading(false);
        }
    };

    // The rest of your JSX remains exactly the same...
    return (
        <div className="admin-form-container">
            <div className="admin-form-card">
                <h2 className="admin-form-header text-center">Add New Testimonial</h2>
                <form onSubmit={handleSubmit}>
                    {/* Image Upload Section */}
                    <div className="image-upload-section">
                        <label htmlFor="imageUpload" className="form-label">Client Image</label>
                        <div className="image-preview-container mb-3">
                            {imagePreview ? (
                                <img src={imagePreview} alt="Client preview" className="image-preview" />
                            ) : (
                                <div className="image-placeholder">
                                    <span>Click to upload</span>
                                </div>
                            )}
                        </div>
                        <input
                            type="file"
                            className="form-control"
                            id="imageUpload"
                            accept="image/png, image/jpeg"
                            onChange={handleImageChange}
                        />
                    </div>

                    {/* Name Input */}
                    <div className="mb-3">
                        <label htmlFor="clientName" className="form-label">Client Name</label>
                        <input
                            type="text"
                            className="form-control"
                            id="clientName"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g., Sarah Johnson"
                        />
                    </div>

                    {/* Location Input */}
                    <div className="mb-3">
                        <label htmlFor="clientLocation" className="form-label">Location</label>
                        <input
                            type="text"
                            className="form-control"
                            id="clientLocation"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="e.g., New York, USA"
                        />
                    </div>

                    {/* Quote Textarea */}
                    <div className="mb-3">
                        <label htmlFor="testimonialQuote" className="form-label">Quote / Message</label>
                        <textarea
                            className="form-control"
                            id="testimonialQuote"
                            rows="4"
                            value={quote}
                            onChange={(e) => setQuote(e.target.value)}
                            placeholder="Write the client's feedback here..."
                        ></textarea>
                    </div>

                    {/* Star Rating Input */}
                    <div className="mb-4">
                        <label className="form-label">Rating</label>
                        <div className="star-rating-input">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <i
                                    key={star}
                                    className={`fa-solid fa-star ${ (hoverRating || rating) >= star ? 'active' : '' }`}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    onClick={() => setRating(star)}
                                ></i>
                            ))}
                        </div>
                    </div>

                    {/* Submit Button & Feedback */}
                    {error && <div className="alert alert-danger">{error}</div>}
                    {success && <div className="alert alert-success">{success}</div>}

                    <div className="d-grid">
                        <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                            {loading ? 'Uploading...' : 'Add Testimonial'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TestimonialForm;