"use client";

import { useState } from "react";
import { apiPost } from "@/lib/api";
import "./give.css";

const CURRENCIES = [
  "UGX","USD","EUR","GBP","KES","TZS","RWF","ETB","GHS","NGN",
  "ZAR","CAD","AUD","CHF","JPY","CNY","INR","AED","SAR","QAR",
  "EGP","MAD","XOF","SDD","SLL","TND","MWK","ZMW","BWP","MZN",
];


const CATEGORIES = [
  {
    id: "tithes",
    label: "Tithes & Offerings",
    bank: "Centenary Bank Uganda",
    accountName: "Dunamis Fellowship Arua – U LTD",
    accountNumber: "3100121185",
    momo: null as string | null,
  },
  {
    id: "missions",
    label: "Missions Support",
    bank: "Centenary Bank Uganda",
    accountName: "Dunamis Fellowship Arua – U LTD",
    accountNumber: "3100121185",
    momo: null as string | null,
  },
  {
    id: "ministry",
    label: "Ministry Projects",
    bank: "Centenary Bank Uganda",
    accountName: "Dunamis Fellowship Arua – U LTD",
    accountNumber: "3100121185",
    momo: null as string | null,
  },
  {
    id: "pastoral",
    label: "Pastoral Appreciation",
    bank: "Equity Bank Uganda",
    accountName: "Ngaka Brian",
    accountNumber: "1023101595775",
    momo: "+256 777 399 206",
  },
];

type Step = "list" | "form" | "details";

export default function GivePage() {
  const [step, setStep] = useState<Step>("list");
  const [selected, setSelected] = useState<(typeof CATEGORIES)[0] | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({ fullName: "", email: "", phone: "", amount: "", currency: "UGX" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const selectCategory = (cat: (typeof CATEGORIES)[0]) => {
    setSelected(cat);
    setFormData({ fullName: "", email: "", phone: "", amount: "", currency: "UGX" });
    setStep("form");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiPost("/give/", {
        full_name: formData.fullName,
        email: formData.email,
        phone_number: formData.phone,
        giving_type: selected?.label,
        amount: formData.amount ? `${formData.currency} ${formData.amount}` : "",
        payment_method: "Bank Transfer",
      });
    } catch (_) {}
    setSubmitting(false);
    setStep("details");
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  return (
    <div className="give-page">
      <div className="give-split-layout">

        {/* LEFT */}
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
              <p>By partnering with Dunamis Fellowship, you directly support:</p>
              <ul>
                <li>Global Missions and Evangelism</li>
                <li>Media Outreach and Kingdom Creatives</li>
                <li>Community Welfare Projects</li>
                <li>Fellowship Operations and Staff</li>
              </ul>
              <p>Thank you for standing with us in this vision.</p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="give-right-col">
          <div className="give-card">

            {/* STEP 1 — category list */}
            {step === "list" && (
              <>
                <h2 className="give-card-heading">What would you like to give towards?</h2>
                <div className="give-category-list">
                  {CATEGORIES.map((cat) => (
                    <div key={cat.id} className="give-category-item">
                      <button className="give-category-row" onClick={() => selectCategory(cat)}>
                        <span className="give-category-label">{cat.label}</span>
                        <span className="give-arrow-btn">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="7" y1="17" x2="17" y2="7" />
                            <polyline points="7 7 17 7 17 17" />
                          </svg>
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* STEP 2 — form */}
            {step === "form" && selected && (
              <div className="give-form-wrap">
                <button className="give-back-link" onClick={() => setStep("list")}>← Back</button>
                <h2 className="give-card-heading">{selected.label}</h2>
                <p className="give-form-sub">Fill in your details and we'll confirm your giving.</p>
                <form className="give-form" onSubmit={handleSubmit}>
                  <div className="give-form-row">
                    <div className="give-form-group">
                      <label>Full Name</label>
                      <input name="fullName" required value={formData.fullName} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="give-form-row">
                    <div className="give-form-group">
                      <label>Phone Number</label>
                      <input name="phone" type="tel" required value={formData.phone} onChange={handleChange} />
                    </div>
                    <div className="give-form-group">
                      <label>Email</label>
                      <input name="email" type="email" value={formData.email} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="give-form-row">
                    <div className="give-form-group">
                      <label>Amount</label>
                      <div className="give-amount-row">
                        <select name="currency" className="give-currency-select" value={formData.currency} onChange={handleChange}>
                          {CURRENCIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        <input name="amount" type="number" min="0" value={formData.amount} onChange={handleChange} className="give-amount-input" />
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="give-submit-btn" disabled={submitting}>
                    {submitting ? "Processing..." : "Get Giving Details"}
                  </button>
                </form>
              </div>
            )}

            {/* STEP 3 — account details */}
            {step === "details" && selected && (
              <div className="give-details-wrap">
                <h2 className="give-card-heading">Thank You, {formData.fullName || "Partner"}!</h2>
                <p className="give-details-sub">
                  Here are the account details for your <strong>{selected.label}</strong> giving.
                </p>

                <div className="give-accounts">
                  <div className="give-account-card">
                    <p className="give-acct-bank">{selected.bank}</p>
                    <p className="give-acct-name">{selected.accountName}</p>
                    <p className="give-acct-number">{selected.accountNumber}</p>
                    <span className="give-acct-badge">Bank Transfer</span>
                  </div>

                  {selected.momo && (
                    <div className="give-account-card">
                      <p className="give-acct-bank">Mobile Money</p>
                      <p className="give-acct-name">Ngaka Brian</p>
                      <p className="give-acct-number">{selected.momo}</p>
                      <span className="give-acct-badge">Airtel / MTN</span>
                    </div>
                  )}
                </div>

                <a
                  href={`https://wa.me/256777399206?text=Hello%20Dunamis%20Fellowship,%20I%20have%20filled%20the%20giving%20form%20for%20${encodeURIComponent(selected.label)}.%20My%20name%20is%20${encodeURIComponent(formData.fullName || "a Partner")}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="give-whatsapp-btn"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Notify via WhatsApp
                </a>

                <button className="give-again-btn" onClick={() => setStep("list")}>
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
