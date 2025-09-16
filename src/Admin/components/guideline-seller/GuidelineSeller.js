import React, { useState, useEffect, useContext } from 'react';
import { MyContext } from '../../../context/Context';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const GuidelineSeller = () => {
  const { 
    createGuideline, 
    updateGuidelineField,
    getGuideline,
    loading,
    saving
  } = useContext(MyContext);
  
  const [formData, setFormData] = useState({
    INTRODUCTION: '',
    DISCLOSURE: '',
    SECTIONALTITLEPROPERTY: '',
    FREEHOLDPROPERTY: '',
    CLUSTERPROPERTY: '',
    GENERALDOCUMENTS: '',
    ISSUESTOCONSIDER: '',
    VATRegistration: '',
    ApprovedBuildingPlans: '',
    HomeOwnersAssociation: '',
    FixturesandFittings: '',
    SpecialPowerofAttorney: '',
    NationalCreditActNCA: '',
    CancellationFiguresMortgageBond: '',
    NoExistingMortgageBond: '',
    RatesClearanceCertificates: '',
    Eskom: '',
    ComplianceCertificates: '',
    RiskandInsurance: '',
    Maintenance: '',
    COSTS: '',
    CONVEYANCER: '',
    CAPITALGAINSTAX: ''
  });
  
  const [fieldSaving, setFieldSaving] = useState({});

  // Load existing guideline
  // useEffect(() => {
  //   const fetchGuideline = async () => {
  //     try {
  //       const data = await getGuideline();
  //       if (data) {
  //         // Convert backend array format to string for form inputs
  //         const transformedData = {};
  //         Object.keys(data).forEach(key => {
  //           if (Array.isArray(data[key]) && data[key].length > 0) {
  //             transformedData[key] = data[key][0];
  //           } else {
  //             transformedData[key] = data[key] || '';
  //           }
  //         });
  //         setFormData(transformedData);
  //       }
  //     } catch (error) {
  //       toast.error(`Error loading guideline: ${error.message || 'Server error'}`);
  //     }
  //   };
    
  //   fetchGuideline();
  // }, [getGuideline]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleFieldSave = async (fieldName) => {
    setFieldSaving(prev => ({ ...prev, [fieldName]: true }));
    try {
      // Convert to array format expected by backend
      const value = [formData[fieldName]];
      await updateGuidelineField(fieldName, value);
      toast.success(`${fieldName} saved successfully!`);
    } catch (error) {
      toast.error(`Error saving ${fieldName}: ${error.message || 'Server error'}`);
    } finally {
      setFieldSaving(prev => ({ ...prev, [fieldName]: false }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Convert form data to backend format (array of strings)
      const dataToSend = {};
      Object.keys(formData).forEach(key => {
        dataToSend[key] = [formData[key]];
      });
      
      await createGuideline(dataToSend);
      toast.success('All guidelines saved successfully!');
    } catch (error) {
      toast.error(`Error: ${error.message || 'Failed to save guidelines'}`);
    }
  };

  return (
    <div className="container-fluid py-5 mt-5">
      {/* Header */}
      <div style={{backgroundColor: '#6366f1'}} className="text-white p-3">
        <h4 className="mb-0">
          <i className="fas fa-question-circle me-2"></i>
          Guideline Seller Management
        </h4>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit}>
        <div className="container-fluid p" style={{backgroundColor: '#f8f9fa'}}>
          <div className="row justify-content-center">
            <div className="col-12 col-xl-10">
              
              {/* INTRODUCTION */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="INTRODUCTION" className="form-label fw-bold">
                      INTRODUCTION
                    </label>
                    <textarea
                      id="INTRODUCTION"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about INTRODUCTION..."
                      value={formData.INTRODUCTION}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('INTRODUCTION')}
                    disabled={fieldSaving['INTRODUCTION'] || saving}
                  >
                    {fieldSaving['INTRODUCTION'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* DISCLOSURE */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="DISCLOSURE" className="form-label fw-bold">
                      DISCLOSURE
                    </label>
                    <textarea
                      id="DISCLOSURE"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about DISCLOSURE..."
                      value={formData.DISCLOSURE}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('DISCLOSURE')}
                    disabled={fieldSaving['DISCLOSURE'] || saving}
                  >
                    {fieldSaving['DISCLOSURE'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* SECTIONAL TITLE PROPERTY */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="SECTIONALTITLEPROPERTY" className="form-label fw-bold">
                      SECTIONAL TITLE PROPERTY
                    </label>
                    <textarea
                      id="SECTIONALTITLEPROPERTY"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about SECTIONAL TITLE PROPERTY..."
                      value={formData.SECTIONALTITLEPROPERTY}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('SECTIONALTITLEPROPERTY')}
                    disabled={fieldSaving['SECTIONALTITLEPROPERTY'] || saving}
                  >
                    {fieldSaving['SECTIONALTITLEPROPERTY'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* FREEHOLD PROPERTY */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="FREEHOLDPROPERTY" className="form-label fw-bold">
                      FREEHOLD PROPERTY
                    </label>
                    <textarea
                      id="FREEHOLDPROPERTY"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about FREEHOLD PROPERTY..."
                      value={formData.FREEHOLDPROPERTY}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('FREEHOLDPROPERTY')}
                    disabled={fieldSaving['FREEHOLDPROPERTY'] || saving}
                  >
                    {fieldSaving['FREEHOLDPROPERTY'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* CLUSTER PROPERTY */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="CLUSTERPROPERTY" className="form-label fw-bold">
                      CLUSTER PROPERTY
                    </label>
                    <textarea
                      id="CLUSTERPROPERTY"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about CLUSTER PROPERTY..."
                      value={formData.CLUSTERPROPERTY}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('CLUSTERPROPERTY')}
                    disabled={fieldSaving['CLUSTERPROPERTY'] || saving}
                  >
                    {fieldSaving['CLUSTERPROPERTY'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* GENERAL DOCUMENTS */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="GENERALDOCUMENTS" className="form-label fw-bold">
                      GENERAL DOCUMENTS
                    </label>
                    <textarea
                      id="GENERALDOCUMENTS"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about GENERAL DOCUMENTS..."
                      value={formData.GENERALDOCUMENTS}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('GENERALDOCUMENTS')}
                    disabled={fieldSaving['GENERALDOCUMENTS'] || saving}
                  >
                    {fieldSaving['GENERALDOCUMENTS'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* ISSUES TO CONSIDER */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="ISSUESTOCONSIDER" className="form-label fw-bold">
                      ISSUES TO CONSIDER
                    </label>
                    <textarea
                      id="ISSUESTOCONSIDER"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about ISSUES TO CONSIDER..."
                      value={formData.ISSUESTOCONSIDER}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('ISSUESTOCONSIDER')}
                    disabled={fieldSaving['ISSUESTOCONSIDER'] || saving}
                  >
                    {fieldSaving['ISSUESTOCONSIDER'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* VAT Registration */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="VATRegistration" className="form-label fw-bold">
                      VAT Registration
                    </label>
                    <textarea
                      id="VATRegistration"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about VAT Registration..."
                      value={formData.VATRegistration}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('VATRegistration')}
                    disabled={fieldSaving['VATRegistration'] || saving}
                  >
                    {fieldSaving['VATRegistration'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Approved Building Plans */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="ApprovedBuildingPlans" className="form-label fw-bold">
                      Approved Building Plans
                    </label>
                    <textarea
                      id="ApprovedBuildingPlans"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about Approved Building Plans..."
                      value={formData.ApprovedBuildingPlans}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('ApprovedBuildingPlans')}
                    disabled={fieldSaving['ApprovedBuildingPlans'] || saving}
                  >
                    {fieldSaving['ApprovedBuildingPlans'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Sectional Title / Home Owners Association Special Levies */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="HomeOwnersAssociation" className="form-label fw-bold">
                      Sectional Title / Home Owners Association Special Levies
                    </label>
                    <textarea
                      id="HomeOwnersAssociation"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about Sectional Title / Home Owners Association Special Levies..."
                      value={formData.HomeOwnersAssociation}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('HomeOwnersAssociation')}
                    disabled={fieldSaving['HomeOwnersAssociation'] || saving}
                  >
                    {fieldSaving['HomeOwnersAssociation'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Fixtures and Fittings */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="FixturesandFittings" className="form-label fw-bold">
                      Fixtures and Fittings
                    </label>
                    <textarea
                      id="FixturesandFittings"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about Fixtures and Fittings..."
                      value={formData.FixturesandFittings}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('FixturesandFittings')}
                    disabled={fieldSaving['FixturesandFittings'] || saving}
                  >
                    {fieldSaving['FixturesandFittings'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Special Power of Attorney */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="SpecialPowerofAttorney" className="form-label fw-bold">
                      Special Power of Attorney
                    </label>
                    <textarea
                      id="SpecialPowerofAttorney"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about Special Power of Attorney..."
                      value={formData.SpecialPowerofAttorney}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('SpecialPowerofAttorney')}
                    disabled={fieldSaving['SpecialPowerofAttorney'] || saving}
                  >
                    {fieldSaving['SpecialPowerofAttorney'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* National Credit Act (NCA) */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="NationalCreditActNCA" className="form-label fw-bold">
                      National Credit Act (NCA)
                    </label>
                    <textarea
                      id="NationalCreditActNCA"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about National Credit Act (NCA)..."
                      value={formData.NationalCreditActNCA}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('NationalCreditActNCA')}
                    disabled={fieldSaving['NationalCreditActNCA'] || saving}
                  >
                    {fieldSaving['NationalCreditActNCA'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Consequences of Calling for Cancellation Figures on a Mortgage Bond */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="CancellationFiguresMortgageBond" className="form-label fw-bold">
                      Consequences of Calling for Cancellation Figures on a Mortgage Bond
                    </label>
                    <textarea
                      id="CancellationFiguresMortgageBond"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about Consequences of Calling for Cancellation Figures on a Mortgage Bond..."
                      value={formData.CancellationFiguresMortgageBond}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('CancellationFiguresMortgageBond')}
                    disabled={fieldSaving['CancellationFiguresMortgageBond'] || saving}
                  >
                    {fieldSaving['CancellationFiguresMortgageBond'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* No Existing Mortgage Bond */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="NoExistingMortgageBond" className="form-label fw-bold">
                      No Existing Mortgage Bond
                    </label>
                    <textarea
                      id="NoExistingMortgageBond"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about No Existing Mortgage Bond..."
                      value={formData.NoExistingMortgageBond}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('NoExistingMortgageBond')}
                    disabled={fieldSaving['NoExistingMortgageBond'] || saving}
                  >
                    {fieldSaving['NoExistingMortgageBond'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Rates Clearance Certificates */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="RatesClearanceCertificates" className="form-label fw-bold">
                      Rates Clearance Certificates
                    </label>
                    <textarea
                      id="RatesClearanceCertificates"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about Rates Clearance Certificates..."
                      value={formData.RatesClearanceCertificates}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('RatesClearanceCertificates')}
                    disabled={fieldSaving['RatesClearanceCertificates'] || saving}
                  >
                    {fieldSaving['RatesClearanceCertificates'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Eskom */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="Eskom" className="form-label fw-bold">
                      Eskom
                    </label>
                    <textarea
                      id="Eskom"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about Eskom..."
                      value={formData.Eskom}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('Eskom')}
                    disabled={fieldSaving['Eskom'] || saving}
                  >
                    {fieldSaving['Eskom'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Compliance Certificates */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="ComplianceCertificates" className="form-label fw-bold">
                      Compliance Certificates
                    </label>
                    <textarea
                      id="ComplianceCertificates"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about Compliance Certificates..."
                      value={formData.ComplianceCertificates}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('ComplianceCertificates')}
                    disabled={fieldSaving['ComplianceCertificates'] || saving}
                  >
                    {fieldSaving['ComplianceCertificates'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Risk and Insurance */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="RiskandInsurance" className="form-label fw-bold">
                      Risk and Insurance
                    </label>
                    <textarea
                      id="RiskandInsurance"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about Risk and Insurance..."
                      value={formData.RiskandInsurance}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('RiskandInsurance')}
                    disabled={fieldSaving['RiskandInsurance'] || saving}
                  >
                    {fieldSaving['RiskandInsurance'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Alterations / Maintenance */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="Maintenance" className="form-label fw-bold">
                      Alterations / Maintenance
                    </label>
                    <textarea
                      id="Maintenance"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about Alterations / Maintenance..."
                      value={formData.Maintenance}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('Maintenance')}
                    disabled={fieldSaving['Maintenance'] || saving}
                  >
                    {fieldSaving['Maintenance'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* COSTS */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="COSTS" className="form-label fw-bold">
                      COSTS
                    </label>
                    <textarea
                      id="COSTS"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about COSTS..."
                      value={formData.COSTS}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('COSTS')}
                    disabled={fieldSaving['COSTS'] || saving}
                  >
                    {fieldSaving['COSTS'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* CONVEYANCER */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="CONVEYANCER" className="form-label fw-bold">
                      CONVEYANCER
                    </label>
                    <textarea
                      id="CONVEYANCER"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about CONVEYANCER..."
                      value={formData.CONVEYANCER}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('CONVEYANCER')}
                    disabled={fieldSaving['CONVEYANCER'] || saving}
                  >
                    {fieldSaving['CONVEYANCER'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* CAPITAL GAINS TAX */}
              <div className="row mb-4">
                <div className="col-md-8">
                  <div className="form-group">
                    <label htmlFor="CAPITALGAINSTAX" className="form-label fw-bold">
                      CAPITAL GAINS TAX
                    </label>
                    <textarea
                      id="CAPITALGAINSTAX"
                      className="form-control shadow-none"
                      rows="4"
                      placeholder="Enter information about CAPITAL GAINS TAX..."
                      value={formData.CAPITALGAINSTAX}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <div className="col-md-4 d-flex align-items-end gap-2">
                  <button 
                    type="button"
                    className="btn btn-primary py-3"
                    onClick={() => handleFieldSave('CAPITALGAINSTAX')}
                    disabled={fieldSaving['CAPITALGAINSTAX'] || saving}
                  >
                    {fieldSaving['CAPITALGAINSTAX'] ? 'Saving...' : 'Save Field'}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <div className="row mb-4">
                <div className="col-12 text-end">
                  <button 
                    type="submit" 
                    className="btn btn-success px-5 py-3"
                    disabled={loading || saving}
                  >
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Saving All...
                      </>
                    ) : 'Save All Guidelines'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default GuidelineSeller;