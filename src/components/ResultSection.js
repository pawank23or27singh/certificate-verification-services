import React, { useState, useEffect } from 'react';
import '../styles/ResultSection.css';
import { verifyOnBlockchain } from '../utils/blockchain';

const ResultSection = ({ result, verificationType }) => {
  const [blockchainStatus, setBlockchainStatus] = useState({
    loading: false,
    verified: false,
    details: null,
    error: null
  });

  useEffect(() => {
    if (result?.isValid && result.data) {
      verifyBlockchain(result.data);
    }
  }, [result]);

  const verifyBlockchain = async (certificateData) => {
    try {
      setBlockchainStatus(prev => ({ ...prev, loading: true }));
      const verification = await verifyOnBlockchain(certificateData);
      
      setBlockchainStatus({
        loading: false,
        verified: verification.success,
        details: verification,
        error: verification.error || null
      });
    } catch (error) {
      setBlockchainStatus({
        loading: false,
        verified: false,
        details: null,
        error: 'Failed to verify on blockchain. Please try again.'
      });
    }
  };

  if (!result) return null;

  return (
    <div className="result-section">
      <h3>Verification Result</h3>
      <div className="result-content">
        {result.isValid ? (
          <div className="result-success">
            <p>✅ Certificate verified successfully!</p>
            <p>This {verificationType === 'legacy' ? 'certificate' : 'QR code'} appears to be legitimate.</p>
            <div className="certificate-details">
              <p><strong>Issuer:</strong> {result.data.issuer}</p>
              <p><strong>Recipient:</strong> {result.data.recipient}</p>
              <p><strong>Date Issued:</strong> {result.data.dateIssued}</p>
              <p><strong>Certificate ID:</strong> {result.data.certificateId}</p>
              
              <div className="blockchain-verification">
                <p><strong>Blockchain Verification:</strong></p>
                {blockchainStatus.loading ? (
                  <div className="verification-loading">
                    <span className="spinner"></span> Verifying on blockchain...
                  </div>
                ) : blockchainStatus.verified ? (
                  <div className="blockchain-success">
                    <span>✅ Verified on Blockchain</span>
                    <div className="blockchain-details">
                      <p><small>Block #: {blockchainStatus.details.blockNumber}</small></p>
                      <p><small>Tx Hash: {blockchainStatus.details.transactionHash}</small></p>
                      <p><small>Verified at: {new Date(blockchainStatus.details.timestamp).toLocaleString()}</small></p>
                    </div>
                  </div>
                ) : (
                  <div className="blockchain-error">
                    <span>⚠️ {blockchainStatus.error || 'Not verified on blockchain'}</span>
                    {blockchainStatus.details?.details && (
                      <p className="error-details"><small>{blockchainStatus.details.details}</small></p>
                    )}
                  </div>
                )}
              </div>
              <button className="btn" onClick={() => window.print()}>Download Verification Report</button>
            </div>
          </div>
        ) : (
          <div className="result-failure">
            <p>⚠️ Potential Issue Detected</p>
            <p>This {verificationType === 'legacy' ? 'certificate' : 'QR code'} could not be verified and may be forged or tampered with.</p>
            
            <div className="issues-found">
              <p><strong>Issues Found:</strong></p>
              <ul>
                {result.data.issues.map((issue, index) => (
                  <li key={index}>{issue}</li>
                ))}
              </ul>
            </div>
            
            <div className="recommendations">
              <p><strong>Recommendations:</strong></p>
              <ul>
                <li>Contact the issuing institution for further verification</li>
                <li>Request a new certificate if possible</li>
                {verificationType === 'digital' && (
                  <li>Verify the QR code was scanned correctly</li>
                )}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultSection;
