# AcademiaVerify

AcademiaVerify is a modern certificate verification web application built with React. It provides a polished experience for users to verify academic or professional certificates through a simple, secure, and visually rich interface.

## Features

- Responsive landing page for certificate verification services
- Certificate verification flow with two methods:
  - Legacy certificate upload
  - Digital certificate / QR-based verification
- Modern UI with animated sections and testimonials
- Blockchain-inspired verification logic for demo purposes

## Project Structure

- src/pages/Home.js - Landing page and main marketing experience
- src/pages/Verify.js - Verification flow page
- src/components/ - Reusable UI components for upload, results, and cards
- src/styles/ - CSS files for layout and page-specific styling
- src/utils/blockchain.js - Mock blockchain verification helpers

## Technologies Used

- React
- React Router DOM
- Framer Motion
- React Icons
- CSS Modules-style custom CSS files

## Installation

1. Navigate to the project folder:
   ```bash
   cd "p:\sih\sih proto"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and visit:
   ```text
   http://localhost:3000
   ```

## Usage

- Open the home page to explore the product overview
- Click "Verify Now" to begin the certificate verification process
- Choose a verification method and upload the certificate file or proceed with the digital flow

## Notes

This project currently uses simulated verification logic for demonstration purposes. In a production environment, you would replace the mock logic with real OCR, QR validation, or blockchain API integrations.

## License

This project is for demonstration and educational purposes.
