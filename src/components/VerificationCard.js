import React from 'react';
import '../styles/VerificationCard.css';

const VerificationCard = ({ title, description, buttonText, onClick }) => {
  return (
    <div className="verification-card" onClick={onClick}>
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="btn">{buttonText}</button>
    </div>
  );
};

export default VerificationCard;
