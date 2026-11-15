import { Link } from "react-router-dom";
import { asset } from "../../lib/asset";
import { ProcessFlow } from "./ProcessFlow";

export function PaperworkPage() {
  return (
    <>
      <div className="automation-hero">
        <div className="automation-hero-content">
          <div className="automation-title">Automated Delivery Order Paperwork Upload</div>
          <div className="automation-subtitle">Transforming manual processes into efficient, automated workflows</div>
        </div>
      </div>
      <div className="division">
        <h2>The Problem: Manual Bottleneck in Order Confirmation</h2>
        <div className="description">
          At the laboratory supply center where I worked, over 80 orders are processed daily. Each order requires manually uploading signed delivery orders to our system for account charging. This repetitive, error-prone task consumed approximately <strong>3.5 hours daily</strong> for administrative staff, impacting efficiency and billing accuracy.
        </div>
        <h2>My Solution</h2>
        <h3>Intelligent Document Automation</h3>
        <div className="description">
          I developed a Python-based automation solution to streamline this critical process. Leveraging <strong>Optical Character Recognition (OCR)</strong>, <strong>Selenium</strong> for web automation, and <strong>Pandas</strong> for data management, this script transforms a tedious manual workflow into a rapid, accurate operation.
        </div>
        <div className="automation-img-group">
          <img src={asset("images/DN_upload_automation/Paper.jpg")} alt="Delivery Order" className="automation-img" />
          <img
            src={asset("images/DN_upload_automation/ocr recording.gif")}
            alt="Delivery Order Animation"
            className="automation-img automation-img--fill"
          />
        </div>
        <h3>Key Features:</h3>
        <ul className="feature-list">
          <li><strong>Smart Document Processing:</strong> OCR scans physical delivery orders, and custom logic ensures <strong>99% accuracy</strong> in renaming documents with correct order numbers.</li>
          <li><strong>Automated System Interaction:</strong> The script automatically navigates our internal system, finds the relevant order page, and uploads the corresponding delivery order.</li>
          <li><strong>Proactive Error Handling:</strong> It identifies and skips problematic orders, ensuring only valid transactions proceed.</li>
          <li><strong>Comprehensive Logging:</strong> The script meticulously logs every step of the process into a detailed Excel file for transparency and debugging.</li>
          <li><strong>User-Friendly Deployment:</strong> Packaged as a standalone program, it runs on local computers without any pre-installation.</li>
        </ul>
        <ProcessFlow />
        <div className="tech-icon-container">
          {[
            ["fab fa-python", "Python"],
            ["fas fa-globe", "Selenium"],
            ["fas fa-table", "Pandas"],
            ["fas fa-file-alt", "OCR"],
            ["fas fa-file-excel", "Logging"],
          ].map(([icon, label]) => (
            <div className="tech-icon" key={label}>
              <i className={icon} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="impact-section">
        <h2>Impact: Significant Time & Efficiency Gains</h2>
        <div className="description">This automation delivered substantial improvements, directly impacting productivity and operational costs:</div>
        <ul className="feature-list">
          <li><strong>92% Time Savings:</strong> Processing 60-70 orders now takes <strong>just 15 minutes</strong>, down from 3.5 hours. This frees up nearly half a day for administrative staff.</li>
          <li><strong>99% Accuracy:</strong> Drastically reduced manual corrections and re-uploads, leading to cleaner data and fewer billing discrepancies.</li>
          <li><strong>Improved Data Integrity:</strong> Automated checks minimize downstream errors, ensuring reliable order confirmation.</li>
          <li><strong>Enhanced Productivity:</strong> Eliminates a repetitive task, boosting team efficiency and job satisfaction.</li>
        </ul>
        <div className="svg-container">
          <svg width="600" height="200" viewBox="0 0 600 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Time savings chart">
            <rect x="50" y="50" width="200" height="100" fill="#ffecb3" rx="10" ry="10" />
            <text x="150" y="30" className="bar-label">Before Automation</text>
            <text x="150" y="90" className="time-text">3.5 hrs</text>
            <text x="150" y="120" className="bar-label">(Manual)</text>
            <line x1="250" y1="100" x2="350" y2="100" stroke="#607d8b" strokeWidth="3" markerEnd="url(#arrowhead-impact)" />
            <defs>
              <marker id="arrowhead-impact" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#607d8b" />
              </marker>
            </defs>
            <rect x="350" y="50" width="200" height="100" fill="#c8e6c9" rx="10" ry="10" />
            <text x="450" y="30" className="bar-label">After Automation</text>
            <text x="450" y="90" className="time-text">15 min</text>
            <text x="450" y="120" className="bar-label">(Automated)</text>
            <text x="300" y="185" className="savings-text">92% Time Savings!</text>
          </svg>
        </div>
      </div>
      <div style={{ overflow: "auto" }}>
        <Link to="/work/recycling-app" className="button">Next Project</Link>
      </div>
    </>
  );
}
