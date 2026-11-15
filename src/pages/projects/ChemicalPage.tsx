import { Link } from "react-router-dom";

export function ChemicalPage() {
  return (
    <>
      <div className="automation-hero">
        <div className="automation-hero-content">
          <div className="automation-title">Automated Chemical Compatibility & Compliance Scripts</div>
          <div className="automation-subtitle">Streamlining Chemical Management for Safety and Efficiency</div>
        </div>
      </div>
      <div className="division">
        <h2>Summary</h2>
        <div className="description">
          I developed <strong>Python scripts</strong> to <strong>proactively automate</strong> the complex sorting of over 1,700 laboratory chemicals, streamlining the regulatory application process for Dangerous Goods (DG) storerooms with the Fire Service Department (FSD). This project <strong>optimized processes</strong> and solved a critical safety and efficiency bottleneck, reducing a multi-year manual task to a two-month automated process.
        </div>
        <h2>The Problem</h2>
        <div className="description">The existing manual process for managing chemical storage and FSD applications was slow, risky, and inefficient.</div>
        <ul className="feature-list">
          <li><strong>Slow Progress:</strong> After 2 years of manual work, only 20% of the Dangerous Goods (DG) inventory was included in the FSD application for DG storerooms.</li>
          <li><strong>Safety Risk:</strong> Manual cross-referencing created a high potential for dangerous compatibility errors.</li>
          <li><strong>Wasted Space:</strong> Sub-optimal sorting led to inefficient use of expensive DG storeroom space.</li>
          <li><strong>Repetitive Work:</strong> Manually creating documentation for each storeroom application was a waste of effort.</li>
        </ul>
        <h2>My Solution</h2>
        <div className="description">
          Recognizing these challenges, I took the initiative to design and write two <strong>Python scripts</strong> to solve these problems, where I applied my <strong>problem-solving</strong> skills and leveraged <strong>automation</strong>.
        </div>
        <div className="solution-stack">
          <div className="solution-card">
            <h3>
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h13M3 8h9m-9 4h16m-9 4h5m-5 4h10" />
              </svg>
              Chemical Sorting Script
            </h3>
            <p>
              This script efficiently processes a master list of chemicals against a defined set of compatibility rules. Utilizing <strong>advanced algorithm design and data analysis</strong>, it automatically <strong>sorts all 1,700+ chemicals based on their compatibility</strong> into safe, compatible groups for storage, generating optimal packing lists for each room. This approach ensures precise <strong>data management</strong> and adherence to safety protocols.
            </p>
          </div>
          <div className="solution-card">
            <h3>
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              SDS Documentation Script
            </h3>
            <p>
              This script takes the precisely sorted lists and automatically gathers the correct Safety Data Sheets (SDS) for each storeroom. It organizes the required documents into separate folders, making FSD applications simple and error-free through automated <strong>documentation management</strong>.
            </p>
          </div>
        </div>
        <h2>Key Results & Impact</h2>
        <div className="description">
          The scripts I created delivered significant, measurable improvements for the department, highlighting effective <strong>process optimization</strong>.
        </div>
        <ul className="feature-list">
          <li><strong>Rapid 100% Compliance:</strong> Completed the entire inventory in just 2 months, a task that was projected to <strong>take years</strong> to finish manually.</li>
          <li><strong>Eliminated Human Error:</strong> Automated checks removed the risk of dangerous storage mistakes, ensuring higher safety standards.</li>
          <li><strong>Optimized Storage Space:</strong> Ensured the most efficient use of all DG storerooms, leading to significant cost savings.</li>
          <li><strong>Saved Hundreds of Hours:</strong> Drastically reduced the manual labor required for compliance and documentation, freeing up staff for other critical tasks.</li>
        </ul>
      </div>
      <div style={{ overflow: "auto" }}>
        <Link to="/work/order-paperwork" className="button">Next Project</Link>
      </div>
    </>
  );
}
