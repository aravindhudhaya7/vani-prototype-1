"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import { admissionFaqs, gradeOptions } from "@/data/schoolData";

interface FormState {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  grade: string;
  consent: boolean;
}

const initialForm: FormState = {
  studentName: "",
  parentName: "",
  phone: "",
  email: "",
  grade: "",
  consent: false,
};

export default function AdmissionForm() {
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.studentName.trim()) next.studentName = "Required";
    if (!form.parentName.trim()) next.parentName = "Required";
    if (!/^[+\d\s-]{8,15}$/.test(form.phone.trim())) next.phone = "Valid phone required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Valid email required";
    if (!form.grade) next.grade = "Select grade";
    if (!form.consent) next.consent = "Required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section id="admissions" className="bg-white vv-section">
      <div className="container">
        <Reveal>
          <div className="text-center mx-auto mb-4" style={{ maxWidth: 620 }}>
            <div className="vv-kicker vv-kicker-center justify-content-center mb-2">
              Admissions 2027–28
            </div>
            <h2 className="vv-sec-title mb-0">
              <span className="vv-light">FAQs &amp; </span>
              <span className="vv-accent">Quick Enquiry</span>
            </h2>
          </div>
        </Reveal>

        {/* Compact 6-6 Bootstrap Grid */}
        <div className="row g-4 align-items-center">
          {/* Left 6 cols: Clean borderless underline FAQ */}
          <div className="col-lg-6">
            <Reveal>
              <div>
                {admissionFaqs.map((faq, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div className="vv-faq-row" key={faq.question}>
                      <button
                        type="button"
                        className="vv-faq-trigger"
                        aria-expanded={open}
                        onClick={() => setOpenFaq(open ? -1 : idx)}
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={17}
                          style={{
                            color: "#d3701d",
                            transform: open ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.25s ease",
                            flexShrink: 0,
                          }}
                        />
                      </button>
                      {open && (
                        <p
                          className="small mb-3"
                          style={{ color: "#655850", lineHeight: 1.6 }}
                        >
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right 6 cols: Minimized Compact Enquiry Form */}
          <div className="col-lg-6">
            <Reveal delay={0.08}>
              <div className="vv-form-soft">
                {submitted ? (
                  <div className="text-center py-4">
                    <CheckCircle2 size={44} color="#0d6b48" className="mb-2" />
                    <h3 className="fw-black fs-5 mb-2" style={{ color: "#211d1b" }}>
                      Thank You!
                    </h3>
                    <p className="small text-secondary mb-3">
                      Enquiry for <strong>{form.studentName}</strong> ({form.grade})
                      received. Our team will contact {form.phone} soon.
                    </p>
                    <button
                      type="button"
                      className="vv-btn-outline-primary"
                      onClick={() => {
                        setForm(initialForm);
                        setErrors({});
                        setSubmitted(false);
                      }}
                    >
                      New Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h3 className="fw-black fs-5 mb-0" style={{ color: "#211d1b" }}>
                        Quick Enquiry
                      </h3>
                      <span
                        className="badge rounded-pill fw-bold"
                        style={{
                          backgroundColor: "#fde8d4",
                          color: "#b35910",
                          fontSize: "0.66rem",
                          padding: "0.35rem 0.7rem",
                        }}
                      >
                        Pre-KG – XII
                      </span>
                    </div>

                    <div className="row g-2">
                      <div className="col-sm-6">
                        <input
                          type="text"
                          className={`form-control vv-input-pill ${
                            errors.studentName ? "is-invalid" : ""
                          }`}
                          placeholder="Student Name *"
                          value={form.studentName}
                          onChange={(e) =>
                            setForm({ ...form, studentName: e.target.value })
                          }
                        />
                      </div>
                      <div className="col-sm-6">
                        <input
                          type="text"
                          className={`form-control vv-input-pill ${
                            errors.parentName ? "is-invalid" : ""
                          }`}
                          placeholder="Parent Name *"
                          value={form.parentName}
                          onChange={(e) =>
                            setForm({ ...form, parentName: e.target.value })
                          }
                        />
                      </div>
                      <div className="col-sm-6">
                        <input
                          type="tel"
                          className={`form-control vv-input-pill ${
                            errors.phone ? "is-invalid" : ""
                          }`}
                          placeholder="Phone Number *"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                        />
                      </div>
                      <div className="col-sm-6">
                        <input
                          type="email"
                          className={`form-control vv-input-pill ${
                            errors.email ? "is-invalid" : ""
                          }`}
                          placeholder="Email Address *"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                        />
                      </div>
                      <div className="col-12">
                        <select
                          className={`form-select vv-input-pill ${
                            errors.grade ? "is-invalid" : ""
                          }`}
                          value={form.grade}
                          onChange={(e) =>
                            setForm({ ...form, grade: e.target.value })
                          }
                        >
                          <option value="">Select Grade Applying For *</option>
                          {gradeOptions.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-12 pt-1">
                        <div className="form-check">
                          <input
                            id="faqConsent"
                            type="checkbox"
                            className={`form-check-input ${
                              errors.consent ? "is-invalid" : ""
                            }`}
                            checked={form.consent}
                            onChange={(e) =>
                              setForm({ ...form, consent: e.target.checked })
                            }
                            style={{ borderColor: "#d3701d", cursor: "pointer" }}
                          />
                          <label
                            htmlFor="faqConsent"
                            className="form-check-label text-secondary"
                            style={{ fontSize: "0.78rem", cursor: "pointer" }}
                          >
                            I consent to be contacted regarding admissions.
                          </label>
                        </div>
                      </div>
                      <div className="col-12 pt-2">
                        <button type="submit" className="vv-btn-primary w-100">
                          <span>Submit Enquiry</span>
                          <ArrowRight size={15} />
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
