import React, { useState, useContext } from 'react';
import { MyContext } from '../../../context/Context';

const AddServiceType = () => {
    const { createConsultService } = useContext(MyContext);
    const [serviceType, setServiceType] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!serviceType.trim()) return;
        
        setIsSubmitting(true);
        try {
            const result = await createConsultService(serviceType);
            if (result && result.success) {
                alert('Service created successfully!');
                setServiceType(''); // Reset form
            } else {
                alert(result?.message || 'Failed to create service');
            }
        } catch (error) {
            alert('An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container my-5 pt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">
                            <h3 className="card-title mb-4 text-primary fs-5">
                                Add New Legal Service Type
                            </h3>
                            
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label htmlFor="serviceType" className="form-label fw-medium text-secondary">
                                        Legal Service Type :
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control shadow-none border-bottom border-2 border-top-0 border-start-0 border-end-0 rounded-0 p-2"
                                        id="serviceType"
                                        placeholder="Enter Legal Service Type"
                                        value={serviceType}
                                        onChange={(e) => setServiceType(e.target.value)}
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

export default AddServiceType;