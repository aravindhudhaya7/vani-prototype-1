"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, Phone, X } from "lucide-react";
import { gradeOptions, schoolInfo } from "@/data/schoolData";

interface DrawerForm {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  grade: string;
  message: string;
}

const emptyForm: DrawerForm = {
  studentName: "",
  parentName: "",
  phone: "",
  email: "",
  grade: "",
  message: "",
};

export default function EnquiryDrawer() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"enquire" | "admissions">("enquire");
  const [form, setForm] = useState<DrawerForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof DrawerForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openDrawer = (nextMode: "enquire" | "admissions") => {
    setMode(nextMode);
    setSubmitted(false);
    setErrors({});
    setOpen(true);
  };

  const validate = () => {
    const next: Partial<Record<keyof DrawerForm, string>> = {};
    if (!form.studentName.trim()) next.studentName = "Required";
    if (!form.parentName.trim()) next.parentName = "Required";
    if (!/^[+\d\s-]{8,15}$/.test(form.phone.trim())) next.phone = "Valid phone required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Valid email required";
    if (!form.grade) next.grade = "Select grade";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Dual Floating Vertical Right-Edge Buttons (Matches Screenshot 3) */}
      <div className="vv-side-tabs" aria-label="Quick admissions actions">
        <button
          type="button"
          className="vv-side-tab-btn enquire"
          onClick={() => openDrawer("enquire")}
        >
          Enquire Now
        </button>
        <button
          type="button"
          className="vv-side-tab-btn admissions"
          onClick={() => openDrawer("admissions")}
        >
          Admissions 2027
        </button>
      </div>

      {/* Right Slide-Out Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="vv-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="vv-drawer-panel p-4"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Admission Enquiry Drawer"
            >
              <div className="d-flex align-items-start justify-content-between gap-2 pb-3 mb-3 border-bottom">
                <div>
                  <span
                    className="text-uppercase fw-bold"
                    style={{
                      fontSize: "0.66rem",
                      letterSpacing: "0.14em",
                      color: "#d3701d",
                    }}
                  >
                    {mode === "admissions"
                      ? "Admissions 2027–28"
                      : "Quick Callback"}
                  </span>
                  <h2 className="fw-black fs-4 mb-0" style={{ color: "#211d1b" }}>
                    {mode === "admissions"
                      ? "Apply to Vani Vidyalaya"
                      : "Enquire Now"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="vv-carousel-btn"
                  aria-label="Close enquiry drawer"
                >
                  <X size={18} />
                </button>
              </div>

              {submitted ? (
                <div className="text-center py-5">
                  <CheckCircle2 size={50} color="#0d6b48" className="mb-3" />
                  <h3 className="fw-black fs-5 mb-2" style={{ color: "#211d1b" }}>
                    Thank You for Enquiring!
                  </h3>
                  <p className="small text-secondary mb-4">
                    We received the enquiry for{" "}
                    <strong>{form.studentName}</strong> ({form.grade}). Our
                    admissions desk will contact {form.phone} shortly.
                  </p>
                  <button
                    type="button"
                    className="vv-btn-primary"
                    onClick={() => {
                      setForm(emptyForm);
                      setSubmitted(false);
                      setOpen(false);
                    }}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="d-flex flex-column gap-3">
                    <div>
                      <label className="small fw-bold mb-1 d-block">
                        Student Name *
                      </label>
                      <input
                        type="text"
                        className={`form-control vv-input-pill ${
                          errors.studentName ? "is-invalid" : ""
                        }`}
                        placeholder="Full name of student"
                        value={form.studentName}
                        onChange={(e) =>
                          setForm({ ...form, studentName: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="small fw-bold mb-1 d-block">
                        Parent / Guardian Name *
                      </label>
                      <input
                        type="text"
                        className={`form-control vv-input-pill ${
                          errors.parentName ? "is-invalid" : ""
                        }`}
                        placeholder="Parent name"
                        value={form.parentName}
                        onChange={(e) =>
                          setForm({ ...form, parentName: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="small fw-bold mb-1 d-block">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        className={`form-control vv-input-pill ${
                          errors.phone ? "is-invalid" : ""
                        }`}
                        placeholder="+91 98XXX XXXXX"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="small fw-bold mb-1 d-block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        className={`form-control vv-input-pill ${
                          errors.email ? "is-invalid" : ""
                        }`}
                        placeholder="parent@email.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="small fw-bold mb-1 d-block">
                        Grade Applying For *
                      </label>
                      <select
                        className={`form-select vv-input-pill ${
                          errors.grade ? "is-invalid" : ""
                        }`}
                        value={form.grade}
                        onChange={(e) =>
                          setForm({ ...form, grade: e.target.value })
                        }
                      >
                        <option value="">Select grade</option>
                        {gradeOptions.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="small fw-bold mb-1 d-block">
                        Message (Optional)
                      </label>
                      <textarea
                        rows={2}
                        className="form-control vv-input-pill"
                        placeholder="Preferred campus visit date or question"
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                      />
                    </div>
                    <button type="submit" className="vv-btn-primary w-100 mt-1">
                      <span>Submit Enquiry</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </form>
              )}

              <div className="mt-4 pt-3 border-top small">
                <div className="fw-bold mb-2" style={{ color: "#211d1b" }}>
                  Direct Admissions Desk
                </div>
                <a
                  href={schoolInfo.phoneHref}
                  className="d-flex align-items-center gap-2 mb-1 fw-bold"
                  style={{ color: "#d3701d" }}
                >
                  <Phone size={14} />
                  <span>{schoolInfo.phone}</span>
                </a>
                <a
                  href={schoolInfo.emailHref}
                  className="d-flex align-items-center gap-2 text-secondary"
                >
                  <Mail size={14} />
                  <span>{schoolInfo.email}</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
