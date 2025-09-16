import React, { useState, useContext } from 'react';
import { MyContext } from '../../../context/Context';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CreateUserPropertyType = () => {
    const { 
      createPropertyType, 
      createConstructionPhase, 
      loading: contextLoading 
    } = useContext(MyContext);
    
    const [propertyType, setPropertyType] = useState('');
    const [constructionPhase, setConstructionPhase] = useState('');
    const [isSubmittingProperty, setIsSubmittingProperty] = useState(false);
    const [isSubmittingConstruction, setIsSubmittingConstruction] = useState(false);

    const showToast = (type, message) => {
        toast[type](message, {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    };

    const handlePropertySubmit = async (e) => {
        e.preventDefault();
        e.stopPropagation(); // Prevent event bubbling
        
        if (!propertyType.trim()) {
            showToast("warning", "Please enter a property type");
            return;
        }
        
        setIsSubmittingProperty(true);
        try {
            const result = await createPropertyType(propertyType, showToast);
            if (result?.success) {
                setPropertyType('');
            }
        } catch (error) {
            showToast("error", "An unexpected error occurred. Please try again.");
        } finally {
            setIsSubmittingProperty(false);
        }
    };

    const handleConstructionSubmit = async (e) => {
        e.preventDefault();
        e.stopPropagation(); // Prevent event bubbling
        
        if (!constructionPhase.trim()) {
            showToast("warning", "Please enter a construction phase");
            return;
        }
        
        setIsSubmittingConstruction(true);
        try {
            const result = await createConstructionPhase(constructionPhase, showToast);
            if (result?.success) {
                setConstructionPhase('');
            }
        } catch (error) {
            showToast("error", "An unexpected error occurred. Please try again.");
        } finally {
            setIsSubmittingConstruction(false);
        }
    };

    return (
        <div className="container my-5 pt-5">
            <h2 className='text-center fw-semibold' style={{color:"#1D7BA9"}}>
                Create Property Type and Construction Phase
            </h2>
            <div className="row justify-content-center flex-column align-items-center py-5">
                {/* Property Type Form - Completely Separate */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">
                            <h3 className="card-title mb-4 text-primary fs-5">
                                Add New Property Type
                            </h3>
                            <form onSubmit={handlePropertySubmit} id="propertyForm">
                                <div className="mb-4">
                                    <label htmlFor="propertyType" className="form-label fw-medium text-secondary">
                                        Property Type :
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control shadow-none border-bottom border-2 border-top-0 border-start-0 border-end-0 rounded-0 p-2"
                                        id="propertyType"
                                        placeholder="Enter Property Type"
                                        value={propertyType}
                                        onChange={(e) => setPropertyType(e.target.value)}
                                        disabled={isSubmittingProperty || contextLoading}
                                        required
                                    />
                                </div>
                                <div className="d-grid mt-4">
                                    <button 
                                        type="submit" 
                                        form="propertyForm" // Explicitly associate with property form
                                        className="btn btn-primary btn-lg py-2 fw-medium"
                                        disabled={isSubmittingProperty || contextLoading}
                                    >
                                        {(isSubmittingProperty || contextLoading) 
                                            ? 'Creating...' 
                                            : 'Create'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                
                {/* Construction Phase Form - Completely Separate */}
                <div className="col-md-6 mt-5">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">
                            <h3 className="card-title mb-4 text-primary fs-5">
                                Add New Construction Phase
                            </h3>
                            <form onSubmit={handleConstructionSubmit} id="constructionForm">
                                <div className="mb-4">
                                    <label htmlFor="constructionPhase" className="form-label fw-medium text-secondary">
                                        Construction Phase :
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control shadow-none border-bottom border-2 border-top-0 border-start-0 border-end-0 rounded-0 p-2"
                                        id="constructionPhase"
                                        placeholder="Enter Construction Phase"
                                        value={constructionPhase}
                                        onChange={(e) => setConstructionPhase(e.target.value)}
                                        disabled={isSubmittingConstruction || contextLoading}
                                        required
                                    />
                                </div>
                                <div className="d-grid mt-4">
                                    <button 
                                        type="submit" 
                                        form="constructionForm" // Explicitly associate with construction form
                                        className="btn btn-primary btn-lg py-2 fw-medium"
                                        disabled={isSubmittingConstruction || contextLoading}
                                    >
                                        {(isSubmittingConstruction || contextLoading) 
                                            ? 'Creating...' 
                                            : 'Create'}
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

export default CreateUserPropertyType;