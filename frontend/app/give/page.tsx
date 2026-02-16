"use client";

import { useState } from "react";
import Link from "next/link";
import "./give.css";
export default function GivePage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    givingType: "Tithes & Offerings",
    amount: "",
    paymentMethod: "Bank Transfer",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      // REPLACE THIS URL with your Google Apps Script Web App URL
      const GOOGLE_SHEET_URL = "YOUR_GOOGLE_SCRIPT_URL_HERE";
      
      // We use a simple fetch POST if the script handles JSON, 
      // or a form-data approach which is often easier for Google Scripts
      const scriptFormData = new FormData();
      scriptFormData.append("fullName", formData.fullName);
      scriptFormData.append("email", formData.email);
      scriptFormData.append("phoneNumber", formData.phoneNumber);
      scriptFormData.append("givingType", formData.givingType);
      scriptFormData.append("amount", formData.amount);
      scriptFormData.append("paymentMethod", formData.paymentMethod);
      scriptFormData.append("date", new Date().toLocaleString());

      // If you don't have the URL yet, we'll simulate success for now so you can test the UI
      if (GOOGLE_SHEET_URL === "YOUR_GOOGLE_SCRIPT_URL_HERE") {
        console.warn("Google Sheet URL not set. Simulating success...");
        await new Promise(resolve => setTimeout(resolve, 1000));
      } else {
        await fetch(GOOGLE_SHEET_URL, {
          method: "POST",
          body: scriptFormData,
          mode: 'no-cors' // Google Scripts often require no-cors for simple redirects
        });
      }

      setIsSubmitted(true);
      window.scrollTo({ top: 400, behavior: "smooth" });
    } catch (err) {
      setError("Failed to record your partnership. Please try again or use the WhatsApp button below.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isPastoral = formData.givingType === "Pastoral Appreciation";

  return (
    <div className="give-page">
      <div className="give-split-layout">
        <div className="give-left-col">
          <div className="give-text-content">
            <h1 className="give-main-title">Partner With Dunamis</h1>
            
            <p className="give-intro">
              Your partnership enables us to take the Gospel to the nations.
              We deeply appreciate your heart to give.
            </p>

            <div className="give-warning-box">
              <p>Please note: We do not solicit funds privately via social media DMs or through agents.</p>
            </div>

            <div className="give-letter">
              <p>
                By partnering with Dunamis Fellowship, you directly support:
              </p>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                <li>Global Missions and Evangelism</li>
                <li>Media Outreach and Kingdom Creatives</li>
                <li>Community Welfare Projects</li>
                <li>Fellowship Operations and Staff</li>
              </ul>
              <p>
                Thank you for standing with us in this vision.
              </p>
            </div>
          </div>
        </div>

        <div className="give-right-col">
          <div className="give-form-card">
            {!isSubmitted ? (
               <>
                <h3 className="give-form-title">Partnership Details</h3>
                {error && (
                  <div className="form-error">
                    {error}
                  </div>
                )}
                <form className="partnership-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      placeholder="e.g. John Doe"
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phoneNumber">Phone Number</label>
                      <input
                        type="tel"
                        id="phoneNumber"
                        name="phoneNumber"
                        placeholder="+256 ..."
                        required
                        value={formData.phoneNumber}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="givingType">Giving Category</label>
                      <select
                        id="givingType"
                        name="givingType"
                        value={formData.givingType}
                        onChange={handleChange}
                      >
                        <option value="Tithes & Offerings">Tithes & Offerings</option>
                        <option value="Missions">Missions Support</option>
                        <option value="Ministry Projects">Ministry Projects</option>
                        <option value="Pastoral Appreciation">Pastoral Appreciation</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="amount">Amount (Optional)</label>
                      <input
                        type="text"
                        id="amount"
                        name="amount"
                        placeholder="e.g. 50,000 UGX"
                        value={formData.amount}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="paymentMethod">Preferred Payment Method</label>
                    <select
                      id="paymentMethod"
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleChange}
                    >
                      <option value="Bank Transfer">Bank Transfer</option>
                      <option value="Mobile Money">Mobile Money (Airtel/MTN)</option>
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="give-submit-btn" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Processing..." : "Get Giving Details"}
                  </button>
                </form>
               </>
            ) : (
              <div className="give-success-content">
                 <h3 className="give-form-title">Thank You, {formData.fullName || "Partner"}!</h3>
                 <p className="give-success-text">
                   Here are the account details for your <strong>{formData.givingType}</strong> giving.
                 </p>
                 
                 <div className="account-details-list">
                    {isPastoral ? (
                      <div className="account-card">
                        <h4>Ngaka Brian</h4>
                        <p>Equity Bank Uganda</p>
                        <p className="account-number">1023101595775</p>
                        <span className="account-type">Pastoral Appreciation</span>
                      </div>
                    ) : (
                      <div className="account-card">
                        <h4>Dunamis Fellowship Arua – U LTD</h4>
                        <p>Centenary Bank Uganda</p>
                        <p className="account-number">3100121185</p>
                        <span className="account-type">Ministry Giving</span>
                      </div>
                    )}
                 </div>

                 <div className="thanks-actions" style={{ marginBottom: '1.5rem' }}>
                    <a 
                      href={`https://wa.me/256777399206?text=Hello%20Dunamis%20Fellowship,%20I%20have%20just%20filled%20the%20partnership%20form%20for%20${encodeURIComponent(formData.givingType)}.%20My%20name%20is%20${encodeURIComponent(formData.fullName || 'a Partner')}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whatsapp-btn"
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Notify via WhatsApp
                    </a>
                 </div>

                 <button 
                    className="back-btn"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Give Again / Back
                 </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
