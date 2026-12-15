import { useId, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Check,
  Clock,
  Headphones,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
  Star,
} from "lucide-react";
import ContactHero from "./ContactHero";
import GrowthoraFooter from "../components/GrowthoraFooter";
import contactGirlImg from "../assets/contact-girl.webp";
import contactGirlEyesImg from "../assets/contact-girl-eyes.webp";
import contactGirlMouthHalfImg from "../assets/contact-girl-mouth-half.webp";
import contactGirlMouthClosedImg from "../assets/contact-girl-mouth-closed.webp";
import "./ContactPage.css";

const STATES_AND_UTS = [
  "Gujarat",
  "Rajasthan",
  "Karnataka",
  "Maharashtra",
  "Delhi NCR",
  "Uttar Pradesh",
  "Madhya Pradesh",
  "Tamil Nadu",
  "Telangana",
  "Andhra Pradesh",
  "Haryana",
  "Punjab",
  "West Bengal",
  "Kerala",
  "Bihar",
  "Odisha",
  "Assam",
  "Goa",
  "Jharkhand",
  "Chhattisgarh",
  "Himachal Pradesh",
  "Uttarakhand",
  "Other States / UT",
];

const SERVICES_REQUIRED = [
  "MSME Loan & Finance Funding (PMEGP, CGTMSE, Mudra)",
  "Government Subsidy & Schemes (PMFME, CLCSS, RIPS)",
  "Business & Company Registration (Udyam, GST, Pvt Ltd)",
  "Quality Certifications (ISO, ZED, FSSAI, Startup India)",
  "Brand Identity, Website & Growth Marketing",
  "Legal, CA & Post-Registration Compliance",
  "SME & Mainboard IPO Readiness Advisory",
  "Business Valuation & Financial Modeling",
  "General Business Consulting & Growth Assessment",
];

const ADVANTAGES = [
  {
    title: "1. End-to-End Consultation",
    desc: "From scheme strategy to sanction — your funding & growth expedite.",
  },
  {
    title: "2. Expert Guidance on 500+ Schemes",
    desc: "We help you identify the right central, state and private collateral-free options for your business.",
  },
  {
    title: "3. 24-Hour Response Time",
    desc: "Dedicated senior consultants to assist you with clarity.",
  },
  {
    title: "4. 100% Transparent Process",
    desc: "Clean documentation, no hidden fees, and clean industry compliance.",
  },
  {
    title: "5. Pan-India Service Network",
    desc: "Physical advisory hubs and digital consulting across all 28+ Indian states.",
  },
];

const CONTACT_OFFICES = [
  {
    city: "Ahmedabad",
    tabLabel: "Ahmedabad Office",
    heading: "Ahmedabad (Headquarters)",
    cardTitle: "Growthora Advisory – Ahmedabad (HQ)",
    isHq: true,
    address:
      "A-204, Empire Business Hub, Nr. Shukan Mall, Science City Road, Sola, Ahmedabad",
    mapQuery: "Empire Business Hub Science City Road Sola Ahmedabad",
  },
  {
    city: "Bengaluru",
    tabLabel: "Bengaluru Office",
    heading: "Bengaluru",
    cardTitle: "Growthora Advisory – Bengaluru",
    isHq: false,
    address:
      "MFAR Silver Line Tech Park, 3rd Floor, 180, EPIP Zone, 2nd Phase, Whitefield, Bengaluru, Karnataka 560066",
    mapQuery: "MFAR Silver Line Tech Park Whitefield Bengaluru",
  },
  {
    city: "Pune",
    tabLabel: "Pune Office",
    heading: "Pune",
    cardTitle: "Growthora Advisory – Pune",
    isHq: false,
    address:
      "Office No. 902, Maruti Millennium Tower, Pune-Mumbai Highway, Baner, Pune, Maharashtra",
    mapQuery: "Maruti Millennium Tower Baner Pune",
  },
  {
    city: "Jaipur",
    tabLabel: "Jaipur Office",
    heading: "Jaipur",
    cardTitle: "Growthora Advisory – Jaipur",
    isHq: false,
    address:
      "Plot No. 350, Ramkripa Tower, 3rd Floor, Tonk Road, Near Nagar, Raja Park, Jaipur, Rajasthan",
    mapQuery: "Plot No 350 Ramkripa Tower Tonk Road Raja Park Jaipur",
  },
  {
    city: "Chennai",
    tabLabel: "Chennai Office",
    heading: "Chennai",
    cardTitle: "Growthora Advisory – Chennai",
    isHq: false,
    address:
      "Workzen Business Centre, 73C, Secretariat Colony, Venkatapuram, Ambattur, Chennai, Tamil Nadu - 600053",
    mapQuery: "Workzen Business Centre Ambattur Chennai",
  },
];

// Display order matches growthoraadvisory.com/contact (Ahmedabad HQ -> Jaipur -> Bengaluru -> Pune -> Chennai)
const DIRECTORY_ORDER = [0, 3, 1, 2, 4];

const INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
  state: "",
  service: "",
  message: "",
  consent: true,
};

function validateField(field, val) {
  if (field === "name") {
    return val.trim().length >= 2 ? "" : "Please enter your full name.";
  }
  if (field === "email") {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
      ? ""
      : "Enter a valid email address.";
  }
  if (field === "phone") {
    return /^\d{10}$/.test(val.trim())
      ? ""
      : "Enter a valid 10-digit mobile number.";
  }
  if (field === "state") {
    return val ? "" : "Please select your state.";
  }
  if (field === "service") {
    return val ? "" : "Please select a required service.";
  }
  if (field === "consent") {
    return val ? "" : "Please accept advisory contact terms.";
  }
  return "";
}

export default function ContactPage() {
  const uid = useId();
  const [activeOfficeIdx, setActiveOfficeIdx] = useState(0);
  const [hoveredOfficeIdx, setHoveredOfficeIdx] = useState(null);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [announcement, setAnnouncement] = useState("");

  const mapSectionRef = useRef(null);
  const formSectionRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const stateRef = useRef(null);
  const serviceRef = useRef(null);
  const consentRef = useRef(null);

  const activeOffice = CONTACT_OFFICES[activeOfficeIdx] || CONTACT_OFFICES[0];

  const handleFieldChange = (field, nextVal) => {
    const cleanedVal =
      field === "phone" ? nextVal.replace(/\D/g, "").slice(0, 10) : nextVal;
    setValues((prev) => ({ ...prev, [field]: cleanedVal }));

    if (errors[field]) {
      const msg = validateField(field, cleanedVal);
      if (!msg) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
        setAnnouncement("");
      }
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateField(field, values[field]);
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[field] = msg;
      else delete next[field];
      return next;
    });
    if (msg) setAnnouncement(msg);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fieldsToCheck = ["name", "email", "phone", "state", "service", "consent"];
    const nextErrors = {};
    const nextTouched = {};

    for (const f of fieldsToCheck) {
      nextTouched[f] = true;
      const msg = validateField(f, values[f]);
      if (msg) nextErrors[f] = msg;
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const refMap = {
        name: nameRef,
        email: emailRef,
        phone: phoneRef,
        state: stateRef,
        service: serviceRef,
        consent: consentRef,
      };
      const firstBad = fieldsToCheck.find((f) => nextErrors[f]);
      if (firstBad && refMap[firstBad]?.current) {
        refMap[firstBad].current.focus();
        setAnnouncement(nextErrors[firstBad]);
      }
      return;
    }

    const summary = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: `+91 ${values.phone.trim()}`,
      state: values.state,
      service: values.service,
      message: values.message.trim(),
    };

    const waText = [
      "Hello Growthora Advisory,",
      `Name: ${summary.name}`,
      `Email: ${summary.email}`,
      `Phone: ${summary.phone}`,
      `State: ${summary.state}`,
      `Service Required: ${summary.service}`,
      summary.message ? `Message: ${summary.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/919005427979?text=${encodeURIComponent(waText)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setSubmitted(summary);
    setAnnouncement(
      `Thank you ${summary.name}. Your inquiry for ${summary.service} has been prepared.`
    );
  };

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setTouched({});
    setErrors({});
    setSubmitted(null);
    setAnnouncement("");
  };

  const jumpToMapCity = (idx) => {
    setActiveOfficeIdx(idx);
    mapSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const jumpToForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      nameRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const firstError =
    errors.name ||
    errors.email ||
    errors.phone ||
    errors.state ||
    errors.service ||
    errors.consent ||
    "";

  return (
    <div className="cp-page">
      <div className="cp-pg">
        {/* SECTION 1: HERO */}
        <ContactHero />

        {/* Polite screen-reader announcer */}
        <div className="cp-sr-only" aria-live="polite">
          {announcement}
        </div>

        {/* SECTION 2: CONTACT INFO (4 compact interactive cards) */}
        <section className="cp-cx" aria-labelledby={`${uid}-info-h`}>
          <div className="cp-wrap">
            <div className="cp-pill">
              <i aria-hidden="true" />
              CONTACT INFO
              <i aria-hidden="true" />
            </div>
            <h2 id={`${uid}-info-h`} className="cp-ch">
              <span>Contact</span> &amp; Join Together
            </h2>
            <p className="cp-cs">
              Have questions about MSME funding, government subsidies,
              registration or quality certifications? We’re here to provide
              expert guidance.
            </p>

            <div className="cp-cg">
              {/* Box 1: Location (Growthora interactive city chips + map jump) */}
              <div className="cp-ci cp-ci-location">
                <div className="cp-cih">
                  <div className="cp-ci-ico" aria-hidden="true">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="cp-cl">CORPORATE PRESENCE</div>
                    <div className="cp-cn">Visit Us At</div>
                  </div>
                </div>
                <div className="cp-city-chips">
                  {DIRECTORY_ORDER.map((idx) => {
                    const off = CONTACT_OFFICES[idx];
                    return (
                      <button
                        key={off.city}
                        type="button"
                        className={`cp-city-chip${activeOfficeIdx === idx ? " is-active" : ""}`}
                        onClick={() => jumpToMapCity(idx)}
                      >
                        {off.city}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  className="cp-ci-action-btn"
                  onClick={() => jumpToMapCity(activeOfficeIdx)}
                >
                  View Interactive Map <ArrowDown size={13} aria-hidden="true" />
                </button>
              </div>

              {/* Box 2: Call Us On */}
              <div
                className="cp-ci cp-ci-clickable"
                role="button"
                tabIndex={0}
                onClick={() => {
                  window.location.href = "tel:18004102598";
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    window.location.href = "tel:18004102598";
                  }
                }}
              >
                <div className="cp-cih">
                  <div className="cp-ci-ico" aria-hidden="true">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="cp-cl">TOLL-FREE &amp; HELPLINE</div>
                    <div className="cp-cn">Call Us On</div>
                  </div>
                </div>
                <p>
                  Toll-free :{" "}
                  <a
                    href="tel:18004102598"
                    onClick={(e) => e.stopPropagation()}
                  >
                    1800 410 2598
                  </a>
                </p>
                <p>
                  Helpline :{" "}
                  <a
                    href="tel:+919005427979"
                    onClick={(e) => e.stopPropagation()}
                  >
                    +91 90054 27979
                  </a>
                </p>
                <span className="cp-ci-hint">
                  Call Expert Now <ArrowRight size={13} aria-hidden="true" />
                </span>
              </div>

              {/* Box 3: Mail Address */}
              <a
                className="cp-ci cp-ci-clickable cp-ci-link"
                href="mailto:info@growthoraadvisory.com"
              >
                <div className="cp-cih">
                  <div className="cp-ci-ico" aria-hidden="true">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="cp-cl">DROP A LINE</div>
                    <div className="cp-cn">Mail Address</div>
                  </div>
                </div>
                <p className="cp-ci-mail">info@growthoraadvisory.com</p>
                <p>We reply within 24 hours</p>
                <span className="cp-ci-hint">
                  Send Email <ArrowRight size={13} aria-hidden="true" />
                </span>
              </a>

              {/* Box 4: Office Hours */}
              <div
                className="cp-ci cp-ci-clickable"
                role="button"
                tabIndex={0}
                onClick={jumpToForm}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    jumpToForm();
                  }
                }}
              >
                <div className="cp-cih">
                  <div className="cp-ci-ico" aria-hidden="true">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="cp-cl">OFFICE HOURS</div>
                    <div className="cp-cn">Opening Time</div>
                  </div>
                </div>
                <p>Mon – Sat : 9 AM – 6 PM</p>
                <p>Indian Standard Time (IST)</p>
                <span className="cp-ci-hint">
                  Fill Inquiry Form <ArrowDown size={13} aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </section>

          {/* SECTION 3: WHY CONTACT US + COMPACT OFFICE LOCATIONS (LEFT) + GIRL & PHONE FORM (RIGHT) */}
          <section
            id="contact-form-section"
            ref={formSectionRef}
            className="cp-rc-sec"
            aria-labelledby={`${uid}-adv-h`}
          >
            <div className="cp-wrap">
              <div className="cp-rc">
                {/* LEFT COLUMN: WHY CONTACT US TIMELINE CARD + COMPACT OFFICE LOCATIONS */}
                <div
                  className="cp-rl"
                  onMouseLeave={() => setHoveredOfficeIdx(null)}
                >
                  {/* Top Card: Why Contact Us? (Growthora Advantage in Image 2 stepper style) */}
                  <div className="cp-adv-card">
                    <span className="cp-adv-kicker">
                      <Award size={12} aria-hidden="true" />
                      GROWTHORA ADVANTAGE
                    </span>
                    <h2 id={`${uid}-adv-h`}>Why Contact Us?</h2>
                    <p className="cp-adv-sub">
                      Trusted by 2,170+ Indian MSMEs &amp; startups for funding
                      and statutory growth.
                    </p>

                    <ol className="cp-adv-timeline">
                      {ADVANTAGES.map((adv) => (
                        <li key={adv.title} className="cp-adv-step">
                          <span className="cp-adv-node" aria-hidden="true" />
                          <div className="cp-adv-copy">
                            <h3>{adv.title}</h3>
                            <p>{adv.desc}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Bottom Card: Compact White Office Locations + In-Place Orange Hover Box */}
                  <div className="cp-offices-card">
                    <div className="cp-offices-head">
                      <div className="cp-offices-title-wrap">
                        <div className="cp-offices-head-ico" aria-hidden="true">
                          <Building2 size={14} />
                        </div>
                        <div>
                          <h2 id={`${uid}-offices-h`}>Office Locations</h2>
                          <p>Physical advisory hubs across India</p>
                        </div>
                      </div>
                      <span className="cp-loc-count">5 Locations</span>
                    </div>

                    <div className="cp-office-list">
                      {DIRECTORY_ORDER.map((idx, posIdx) => {
                        const off = CONTACT_OFFICES[idx];
                        const isAct = activeOfficeIdx === idx;
                        const isHov = hoveredOfficeIdx === idx;
                        const posClass =
                          posIdx === 0
                            ? " cp-hover-top"
                            : posIdx === DIRECTORY_ORDER.length - 1
                              ? " cp-hover-bottom"
                              : " cp-hover-mid";
                        return (
                          <div
                            key={off.city}
                            className={`cp-office-row${isAct ? " is-active" : ""}${isHov ? " is-hovered" : ""}`}
                            onMouseEnter={() => setHoveredOfficeIdx(idx)}
                            onMouseLeave={() => setHoveredOfficeIdx(null)}
                            onFocus={() => setHoveredOfficeIdx(idx)}
                            onClick={() => jumpToMapCity(idx)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                jumpToMapCity(idx);
                              }
                            }}
                          >
                            <div className="cp-office-pin" aria-hidden="true">
                              <MapPin size={12} />
                            </div>
                            <div className="cp-office-body">
                              <div className="cp-office-top">
                                <span className="cp-office-title">
                                  {off.heading}
                                  {off.isHq && <span className="cp-hq-pill">HQ</span>}
                                </span>
                                <a
                                  className="cp-view-map"
                                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                    off.mapQuery
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  View Map <ArrowUpRight size={10} aria-hidden="true" />
                                </a>
                              </div>
                              <p className="cp-office-addr">{off.address}</p>
                            </div>

                            {isHov && (
                              <div
                                className={`cp-office-hover-box${posClass}`}
                                role="region"
                                aria-label={`${off.heading} contact details`}
                              >
                                <div className="cp-hover-box-head">
                                  <h3>Contact Us</h3>
                                  <span className="cp-hover-city-pill">
                                    {off.city}
                                    {off.isHq ? " (HQ)" : ""}
                                  </span>
                                </div>

                                <div className="cp-hover-items">
                                  <a
                                    className="cp-hover-item"
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                      off.mapQuery
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <MapPin size={16} aria-hidden="true" />
                                    <span>{off.address}</span>
                                  </a>

                                  <a
                                    className="cp-hover-item"
                                    href="mailto:info@growthoraadvisory.com"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Mail size={16} aria-hidden="true" />
                                    <span>info@growthoraadvisory.com</span>
                                  </a>

                                  <a
                                    className="cp-hover-item"
                                    href="tel:+919005427979"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Phone size={16} aria-hidden="true" />
                                    <span>+91 90054 27979</span>
                                  </a>

                                  <a
                                    className="cp-hover-item"
                                    href="tel:18004102598"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Headphones size={16} aria-hidden="true" />
                                    <span>1800 410 2598 (Toll-Free)</span>
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <p className="cp-pan-note">
                      <Building2 size={12} aria-hidden="true" />
                      Serving businesses across all 28+ states in India
                    </p>
                  </div>
                </div>

              {/* RIGHT COLUMN: CENTERED GIRL + GROWTHORA FORM ALWAYS INSIDE PHONE SCREEN */}
              <div className="cp-rr">
                <div className="cp-rwrap">
                  <img
                    className="cp-rgirl"
                    src={contactGirlImg}
                    alt="Growthora support assistant pointing at the contact form on her phone"
                  />
                  <img
                    className="cp-pp cp-pe"
                    src={contactGirlEyesImg}
                    alt=""
                    aria-hidden="true"
                  />
                  <img
                    className="cp-pp cp-pmh"
                    src={contactGirlMouthHalfImg}
                    alt=""
                    aria-hidden="true"
                  />
                  <img
                    className="cp-pp cp-pmc"
                    src={contactGirlMouthClosedImg}
                    alt=""
                    aria-hidden="true"
                  />

                  <div className="cp-pscreen">
                    {submitted ? (
                      <div className="cp-pf cp-psuccess" role="status">
                        <div className="cp-psuccess-ico" aria-hidden="true">
                          <Check size={18} />
                        </div>
                        <div className="cp-pt">
                          <h3>Message Ready!</h3>
                          <p>Senior consultant will contact you within 24h.</p>
                        </div>
                        <p className="cp-psuccess-note">
                          Thank you, <strong>{submitted.name}</strong>. Advisor
                          for <strong>{submitted.service}</strong> in{" "}
                          <strong>{submitted.state}</strong> will reach out on{" "}
                          <strong>{submitted.phone}</strong>.
                        </p>
                        <a
                          className="cp-pwa-btn"
                          href={`https://wa.me/919005427979?text=${encodeURIComponent(
                            `Hello Growthora Advisory, Name: ${submitted.name}, Phone: ${submitted.phone}, State: ${submitted.state}, Service: ${submitted.service}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open WhatsApp Chat
                        </a>
                        <button
                          type="button"
                          className="cp-preset-btn"
                          onClick={resetForm}
                        >
                          Send Another Message
                        </button>
                      </div>
                    ) : (
                      <form
                        className="cp-pf"
                        aria-labelledby={`${uid}-phone-form-h`}
                        onSubmit={handleSubmit}
                        noValidate
                      >
                        <div className="cp-pt">
                          <span className="cp-pbadge">
                            <i aria-hidden="true" />
                            PRIORITY TURNAROUND IN UNDER 24H
                          </span>
                          <h3 id={`${uid}-phone-form-h`}>Send us a Message</h3>
                          <p>
                            Fill out this form and our senior consultant will get
                            back to you within 24 hours.
                          </p>
                        </div>

                        <div className="cp-pfield">
                          <label htmlFor={`${uid}-name`}>
                            YOUR NAME <span aria-hidden="true">*</span>
                          </label>
                          <input
                            ref={nameRef}
                            id={`${uid}-name`}
                            name="name"
                            className={`cp-pin${touched.name && errors.name ? " cp-pin-invalid" : ""}`}
                            type="text"
                            placeholder="Enter your full name"
                            value={values.name}
                            onChange={(e) =>
                              handleFieldChange("name", e.target.value)
                            }
                            onBlur={() => handleBlur("name")}
                            required
                            autoComplete="name"
                            enterKeyHint="next"
                            aria-invalid={errors.name ? "true" : "false"}
                          />
                        </div>

                        <div className="cp-pfield">
                          <label htmlFor={`${uid}-email`}>
                            EMAIL ADDRESS <span aria-hidden="true">*</span>
                          </label>
                          <input
                            ref={emailRef}
                            id={`${uid}-email`}
                            name="email"
                            className={`cp-pin${touched.email && errors.email ? " cp-pin-invalid" : ""}`}
                            type="email"
                            placeholder="yourname@example.com"
                            value={values.email}
                            onChange={(e) =>
                              handleFieldChange("email", e.target.value)
                            }
                            onBlur={() => handleBlur("email")}
                            required
                            autoComplete="email"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            enterKeyHint="next"
                            aria-invalid={errors.email ? "true" : "false"}
                          />
                        </div>

                        <div className="cp-pfield">
                          <label htmlFor={`${uid}-phone`}>
                            PHONE NUMBER <span aria-hidden="true">*</span>
                          </label>
                          <div
                            className={`cp-pphone-wrap${touched.phone && errors.phone ? " cp-pin-invalid" : ""}`}
                          >
                            <span className="cp-pprefix">+91</span>
                            <input
                              ref={phoneRef}
                              id={`${uid}-phone`}
                              name="phone"
                              className="cp-pin cp-pphone-input"
                              type="tel"
                              inputMode="numeric"
                              maxLength={10}
                              pattern="[0-9]{10}"
                              placeholder="10 digit mobile number"
                              value={values.phone}
                              onChange={(e) =>
                                handleFieldChange("phone", e.target.value)
                              }
                              onBlur={() => handleBlur("phone")}
                              required
                              autoComplete="tel-national"
                              enterKeyHint="next"
                              aria-invalid={errors.phone ? "true" : "false"}
                            />
                          </div>
                        </div>

                        <div className="cp-pfield">
                          <label htmlFor={`${uid}-state`}>
                            STATE <span aria-hidden="true">*</span>
                          </label>
                          <select
                            ref={stateRef}
                            id={`${uid}-state`}
                            name="state"
                            className={`cp-pin cp-pselect${touched.state && errors.state ? " cp-pin-invalid" : ""}`}
                            value={values.state}
                            onChange={(e) => {
                              handleFieldChange("state", e.target.value);
                              setTouched((prev) => ({ ...prev, state: true }));
                            }}
                            onBlur={() => handleBlur("state")}
                            required
                            aria-invalid={errors.state ? "true" : "false"}
                          >
                            <option value="" disabled>
                              Select Your State *
                            </option>
                            {STATES_AND_UTS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="cp-pfield">
                          <label htmlFor={`${uid}-service`}>
                            SERVICE REQUIRED <span aria-hidden="true">*</span>
                          </label>
                          <select
                            ref={serviceRef}
                            id={`${uid}-service`}
                            name="service"
                            className={`cp-pin cp-pselect${touched.service && errors.service ? " cp-pin-invalid" : ""}`}
                            value={values.service}
                            onChange={(e) => {
                              handleFieldChange("service", e.target.value);
                              setTouched((prev) => ({ ...prev, service: true }));
                            }}
                            onBlur={() => handleBlur("service")}
                            required
                            aria-invalid={errors.service ? "true" : "false"}
                          >
                            <option value="" disabled>
                              Select a service *
                            </option>
                            {SERVICES_REQUIRED.map((srv) => (
                              <option key={srv} value={srv}>
                                {srv}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="cp-pfield">
                          <label htmlFor={`${uid}-msg`}>
                            YOUR MESSAGE{" "}
                            <span className="cp-popt">(OPTIONAL)</span>
                          </label>
                          <textarea
                            id={`${uid}-msg`}
                            name="message"
                            className="cp-pin cp-pta"
                            placeholder="Tell us about your loan/scheme requirements..."
                            value={values.message}
                            onChange={(e) =>
                              handleFieldChange("message", e.target.value)
                            }
                            maxLength={1000}
                          />
                        </div>

                        <label className="cp-pconsent" htmlFor={`${uid}-consent`}>
                          <input
                            ref={consentRef}
                            id={`${uid}-consent`}
                            name="consent"
                            type="checkbox"
                            checked={values.consent}
                            onChange={(e) =>
                              handleFieldChange("consent", e.target.checked)
                            }
                            required
                            aria-invalid={errors.consent ? "true" : "false"}
                          />
                          <span>
                            I agree to be contacted by Growthora for advisory
                            services.
                          </span>
                        </label>

                        {firstError && (
                          <p className="cp-perr" role="alert">
                            {firstError}
                          </p>
                        )}

                        <button className="cp-psend" type="submit">
                          <Send size={10} aria-hidden="true" />
                          <span>Send Message</span>
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 4: FIND US ON THE MAP (Exact growthoraadvisory.com/contact layout) */}
      <section
        id="map-section"
        ref={mapSectionRef}
        className="cp-map-sec"
        aria-labelledby={`${uid}-map-h`}
      >
        <div className="cp-map-wrap">
          <div className="cp-sec-head">
            <h2 id={`${uid}-map-h`}>
              Find Us on <span className="cp-map-accent">the Map</span>
            </h2>
            <p>
              Visit one of our offices across India for face-to-face MSME &amp;
              business consultations.
            </p>
          </div>

          <div
            className="cp-map-tabs"
            role="tablist"
            aria-label="Select Office Map"
          >
            {DIRECTORY_ORDER.map((idx) => {
              const off = CONTACT_OFFICES[idx];
              const isAct = activeOfficeIdx === idx;
              return (
                <button
                  key={off.city}
                  type="button"
                  role="tab"
                  aria-selected={isAct}
                  className={`cp-map-tab${isAct ? " is-active" : ""}`}
                  onClick={() => setActiveOfficeIdx(idx)}
                >
                  {off.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="cp-map-shell">
            <div className="cp-map-frame-wrap">
              <iframe
                key={activeOffice.city}
                title={`Map showing location of ${activeOffice.cardTitle}`}
                className="cp-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  activeOffice.mapQuery
                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              />
            </div>

            <div className="cp-map-overlay-card">
              <div className="cp-map-card-top">
                <div className="cp-map-card-head">
                  <span className="cp-loc-kicker">
                    <Building2 size={12} aria-hidden="true" />
                    OFFICE LOCATION
                  </span>
                  <h3>{activeOffice.cardTitle}</h3>
                </div>
                <a
                  className="cp-map-nav-ico"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    activeOffice.mapQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open in Google Maps"
                  aria-label="Open in Google Maps"
                >
                  <Navigation size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="cp-rating-row">
                <div className="cp-stars" aria-hidden="true">
                  <Star size={12} />
                  <Star size={12} />
                  <Star size={12} />
                  <Star size={12} />
                  <Star size={12} />
                </div>
                <span className="cp-rating-score">4.9</span>
                <span className="cp-rating-count">(180+ reviews)</span>
              </div>

              <a
                className="cp-detail-row cp-detail-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  activeOffice.mapQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Open address on Google Maps"
              >
                <MapPin size={14} aria-hidden="true" />
                <span>{activeOffice.address}</span>
              </a>

              <div className="cp-detail-row">
                <Clock size={14} aria-hidden="true" />
                <span>Mon – Sat | 9:00 AM – 6:00 PM IST</span>
              </div>

              <div className="cp-map-actions">
                <a
                  className="cp-btn-primary"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    activeOffice.mapQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation size={12} aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
                <a className="cp-btn-outline" href="tel:+919005427979">
                  <Phone size={12} aria-hidden="true" />
                  <span>Call Office</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: GROWTHORA FOOTER */}
      <GrowthoraFooter />

      {/* FLOATING WHATSAPP CTA */}
      <a
        className="cp-wa-float"
        href="https://wa.me/919005427979"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Growthora Advisory on WhatsApp"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.4L3 21z" />
          <path d="M9 9c0 3 3 6 6 6l1.2-1.4-2-1-.9.7c-.8-.3-1.7-1.2-2-2l.7-.9-1-2L9 9z" />
        </svg>
      </a>
    </div>
  );
}
