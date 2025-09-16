import React, { useState, useContext } from 'react';
import { MyContext } from '../../../context/Context';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const City = () => {
    const { createCities } = useContext(MyContext);
    const [city, setCityName] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await createCities(city);
            if (response.success) {
                toast.success('City created successfully!');
                setCityName('');
            } else {
                toast.error(response.message || 'Failed to create city.');
            }
        } catch (error) {
            toast.error('An unexpected error occurred.');
            console.error('API call error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container my-5 pt-5">
            <ToastContainer />
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">
                            <h3 className="card-title mb-4 text-primary fs-5">
                                Add New City
                            </h3>
                            
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label htmlFor="city" className="form-label fw-medium text-secondary">
                                        City Name:
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control shadow-none border-bottom border-2 border-top-0 border-start-0 border-end-0 rounded-0 p-2"
                                        id="city"
                                        placeholder="Enter City Name"
                                        value={city}
                                        onChange={(e) => setCityName(e.target.value)}
                                        disabled={isSubmitting}
                                        required
                                    />
                                </div>
                                
                                <div className="d-grid mt-4">
                                    <button 
                                        type="submit" 
                                        className="btn btn-primary btn-lg py-2 fw-medium"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? 'Creating...' : 'Create'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default City;