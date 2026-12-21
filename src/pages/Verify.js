import React, { useState } from 'react';
import VerificationCard from '../components/VerificationCard';
import UploadArea from '../components/UploadArea';
import ResultSection from '../components/ResultSection';
import '../styles/Verify.css';

const Verify = () => {
  const [verificationType, setVerificationType] = useState(null);
  const [verificationResult, setVerificationResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerificationTypeSelect = (type) => {
    setVerificationType(type);
    setVerificationResult(null);
  };

  const handleFileUpload = (file) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const isLegit = Math.random() > 0.3;
      setVerificationResult({
        isValid: isLegit,
        data: {
          issuer: 'Sample University',
          recipient: 'Ankit Kumar',
          dateIssued: 'January 15, 2023',
          certificateId: `CERT-${Math.random().toString(36).substr(2, 10).toUpperCase()}`,
          issues: isLegit ? [] : [
            'Signature does not match issuer records',
            'Certificate number not found in database'
          ]
        }
      });
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="verify-page">
      <div className="container">
        <div className="section-title">
          <h2>Choose Verification Method</h2>
          <p>Select how you want to verify your certificate</p>
        </div>

        {!verificationType ? (
          <div className="verification-options">
            <VerificationCard 
              title="Legacy Certificate"
              description="Upload a scanned copy of your paper certificate for verification using OCR technology."
              buttonText="Upload Certificate"
              onClick={() => handleVerificationTypeSelect('legacy')}
            />
            <VerificationCard 
              title="Digital Certificate"
              description="Verify digital certificates using QR code scanning and blockchain verification."
              buttonText="Scan QR Code"
              onClick={() => handleVerificationTypeSelect('digital')}
            />
          </div>
        ) : (
          <>
            <button 
              className="btn btn-back" 
              onClick={() => setVerificationType(null)}
            >
              ← Back to Verification Methods
            </button>
            
            <UploadArea 
              type={verificationType}
              onFileUpload={handleFileUpload}
              isLoading={isLoading}
            />

            {verificationResult && (
              <ResultSection 
                result={verificationResult} 
                verificationType={verificationType} 
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Verify;
