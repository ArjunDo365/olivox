import { useState } from "react";
import "../assets/css/styles.css";
import { CommonService } from "../service/commonservice.page";
import { CommonHelper } from "../helper/helper";

const CTA = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    company_name: "",
    mobile_no: "",
    work_email: "",
    monthly_volume: "",
    primary_use: "",
  });

  const resetForm = () => {
    setFormData({
      company_name: "",
      mobile_no: "",
      work_email: "",
      monthly_volume: "",
      primary_use: "",
    });
  };

  const [ctaValidation, setCtaValidation] = useState<any>({});

  const CtaFormGroup = [
    {
      name: "company_name",
      validation: [{ type: "required", message: "Required" }],
    },
    {
      name: "mobile_no",
      validation: [{ type: "mobile", message: "" }],
    },
    {
      name: "work_email",
      validation: [{ type: "email", message: "Invalid email" }],
    },
    {
      name: "monthly_volume",
      validation: [{ type: "required", message: "Required" }],
    },
    {
      name: "primary_use",
      validation: [{ type: "required", message: "Required" }],
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    // debugger
    e.preventDefault();
    // if (!formData.company_name) {
    //   CommonHelper.ErrorToaster("Please enter company name");
    //   return;
    // } else if (!formData.mobile_no) {
    //   CommonHelper.ErrorToaster("Please enter mobile number");
    //   return;
    // } else if (!formData.monthly_volume) {
    //   CommonHelper.ErrorToaster("Please enter monthly volume");
    //   return;
    // } else if (!formData.primary_use) {
    //   CommonHelper.ErrorToaster("Please enter primary use");
    //   return;
    // } else if (!formData.work_email) {
    //   CommonHelper.ErrorToaster("Please enter work email");
    //   return;
    // }
    // console.log("form submit: ", formData);
    if (CommonHelper.FormValidation(setCtaValidation, CtaFormGroup, formData)) {
      setLoading(true);
      try {
        const res = await CommonService.CommonPost(formData, "/sendMail.php");
        // console.log("testing res from send mail", res);
        if (res.status == "success") {
          setLoading(false);
          CommonHelper.SuccessToaster("Our team will reach out soon.");
          resetForm();
        } else {
          setLoading(false);
          CommonHelper.ErrorToaster(res.message || "error submitting data");
        }
      } catch (err) {
        setLoading(false);
        console.error("Error saving data in olivox db:", err);
        CommonHelper.ErrorToaster("An error occurred");
      }
    }
  };

  // if (loading) {
  //   return (
  //     <div className="p-6">
  //       <div className="flex items-center justify-center h-64">
  //         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <section id="cta" className="cta container">
      <div className="cta-card">
        <div>
          <h2 className="cta-title">
            Ready to launch your first{" "}
            <span
              style={{
                background: "linear-gradient(90deg,#f97316,#22c55e)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              AI voice agent
            </span>
            ?
          </h2>
          <p className="cta-subtitle">
            Share a bit about your call volume and tech stack—we’ll follow up
            with a tailored plan.
          </p>
          <div className="cta-actions yes-mb">
            <button className="btn btn-outline">
              Book a 30‑minute strategy session
            </button>
            {/* <button className="btn btn-outline">
              Download technical overview (PDF)
            </button> */}
          </div>
          <div className="cta-meta">
            <span>Go from idea to live traffic in as little as two weeks.</span>
            <span>No long‑term contracts required to get started.</span>
          </div>
        </div>
        <form
          className="cta-form"
          aria-label="Request a demo"
          onSubmit={handleSubmit}
        >
          <div className="cta-form-row ">
            <div className="field col-span-2 !gap-0">
              <label htmlFor="company_name">Company Name</label>
              <input
                id="company_name"
                type="text"
                placeholder="Company name"
                value={formData.company_name}
                onChange={(e) => {
                  setFormData((prevData) => ({
                    ...prevData,
                    company_name: e.target.value,
                  }));
                }}
              />

              <span className="text-danger">
                {ctaValidation["company_name"]}
              </span>
            </div>
          </div>
          <div className="cta-form-row">
            <div className="field !gap-0">
              <label htmlFor="mobile_no">Mobile number</label>
              <div className="flex items-center justify-center">
                <div className="pr-3">+91</div>
                <input
                  id="mobile_no"
                  type="tel"
                  placeholder="9999999999"
                  required
                  value={formData.mobile_no}
                  onChange={(e) => {
                    setFormData((prevData) => ({
                      ...prevData,
                      mobile_no: e.target.value,
                    }));
                  }}
                />
              </div>

              <span className="text-danger">{ctaValidation["mobile_no"]}</span>
            </div>
            <div className="field !gap-0">
              <label htmlFor="work_email">Email</label>
              <input
                id="work_email"
                type="email"
                placeholder="you@company.com"
                required
                value={formData.work_email}
                onChange={(e) => {
                  setFormData((prevData) => ({
                    ...prevData,
                    work_email: e.target.value,
                  }));
                }}
              />

              <span className="text-danger">{ctaValidation["work_email"]}</span>
            </div>
          </div>

          <div className="cta-form-row">
            <div className="field !gap-0">
              <label htmlFor="monthly_volume">Monthly voice minutes</label>
              <select
                id="monthly_volume"
                value={formData.monthly_volume}
                onChange={(e) => {
                  setFormData((prevData) => ({
                    ...prevData,
                    monthly_volume: e.target.value,
                  }));
                }}
              >
                <option value="">Select volume</option>
                <option value="10,000">&lt; 10,000 minutes</option>
                <option value="10,000 – 50,000">10,000 – 50,000 minutes</option>
              </select>

              <span className="text-danger">
                {ctaValidation["monthly_volume"]}
              </span>
            </div>
            <div className="field !gap-0">
              <label htmlFor="primary_use">Primary use case</label>
              <select
                id="primary_use"
                value={formData.primary_use}
                onChange={(e) => {
                  setFormData((prevData) => ({
                    ...prevData,
                    primary_use: e.target.value,
                  }));
                }}
              >
                <option value="">Choose one</option>
                <option value="inbound">Inbound support</option>
                <option value="outbound">Outbound campaigns</option>
              </select>
              <span className="text-danger">
                {ctaValidation["primary_use"]}
              </span>
            </div>
          </div>
          <div className="cta-form-footer">
            <p>By submitting, you agree to hear from us about Olivox.</p>
            <button
              className="btn btn-primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Request demo"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CTA;
