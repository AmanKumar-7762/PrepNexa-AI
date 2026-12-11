import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  GraduationCap,
  Share2,
  KeyRound,
  Mail,
  LogOut,
  Camera,
  Eye,
  EyeOff,
} from "lucide-react";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Personal");
  const [message, setMessage] = useState("");
  const [photo, setPhoto] = useState("");

  const [personal, setPersonal] = useState({
    firstName: "Aman",
    lastName: "Kumar",
    email: "amanaryan7762@gmail.com",
    language: "English",
    position: "B.Tech CSE Student",
    company: "",
    skills: "C++, Python, Java, React, JavaScript, Node.js",
    experience: "Fresher",
    industry: "Information Technology",
    country: "India",
    about: "",
  });

  const [education, setEducation] = useState({
    school: "Techno Main Salt Lake",
    university: "",
    degree: "B.Tech",
    branch: "Computer Science and Engineering",
    graduationYear: "2027",
  });

  const [social, setSocial] = useState({
    youtube: "",
    linkedin: "",
    twitter: "",
    github: "",
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    newPassword: false,
    confirm: false,
  });

  const [emailSettings, setEmailSettings] = useState({
    promotional: false,
    updates: true,
  });

  const tabs = [
    { name: "Personal", icon: User },
    { name: "Education", icon: GraduationCap },
    { name: "Social", icon: Share2 },
    { name: "Reset Password", icon: KeyRound },
    { name: "Email Settings", icon: Mail },
  ];

  const updateData = (setter, field, value) => {
    setter((previous) => ({ ...previous, [field]: value }));
    setMessage("");
  };

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);

    setMessage("Profile photo selected. Click Save Changes to continue.");
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (activeTab === "Reset Password") {
      if (password.newPassword.length < 8) {
        setMessage("New password must contain at least 8 characters.");
        return;
      }

      if (password.newPassword !== password.confirm) {
        setMessage("New password and confirm password do not match.");
        return;
      }
    }

    setMessage(
      `${activeTab} information saved in this demo. Backend integration is pending.`
    );
  };

  const togglePassword = (field) => {
    setShowPasswords((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  const completionFields = [
    personal.firstName,
    personal.lastName,
    personal.email,
    personal.language,
    personal.position,
    personal.skills,
    personal.country,
    personal.about,
    education.school,
    education.university,
    education.degree,
    education.branch,
    education.graduationYear,
    social.linkedin,
    social.github,
  ];

  const completion = Math.round(
    (completionFields.filter((field) => String(field).trim() !== "").length /
      completionFields.length) *
      100
  );

  const renderInput = (
    label,
    value,
    setter,
    field,
    type = "text",
    placeholder = ""
  ) => (
    <div className="profile-field">
      <label>{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => updateData(setter, field, e.target.value)}
      />
    </div>
  );

  const renderSelect = (label, value, setter, field, options) => (
    <div className="profile-field">
      <label>{label}</label>
      <select
        value={value}
        onChange={(e) => updateData(setter, field, e.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  const renderPasswordField = (label, field, placeholder) => (
    <div className="profile-field">
      <label>{label}</label>
      <div className="profile-password-wrapper">
        <input
          type={showPasswords[field] ? "text" : "password"}
          value={password[field]}
          placeholder={placeholder}
          onChange={(e) =>
            updateData(setPassword, field, e.target.value)
          }
        />
        <button
          type="button"
          onClick={() => togglePassword(field)}
          aria-label={showPasswords[field] ? "Hide password" : "Show password"}
        >
          {showPasswords[field] ? (
            <EyeOff size={18} strokeWidth={1.8} />
          ) : (
            <Eye size={18} strokeWidth={1.8} />
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="profile-page">
      <main className="profile-container">
        <div className="profile-page-heading">
          <div>
            <span className="profile-eyebrow">ACCOUNT</span>
            <h1>My Profile</h1>
            <p>Manage your personal information and account preferences.</p>
          </div>
        </div>

        <section className="profile-sidebar-menu">
          <p className="profile-menu-title">ACCOUNT SETTINGS</p>

          <div className="profile-tabs-grid">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.name}
                  type="button"
                  className={`profile-tab ${
                    activeTab === tab.name ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveTab(tab.name);
                    setMessage("");
                  }}
                >
                  <span className="profile-tab-icon">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span>{tab.name}</span>
                </button>
              );
            })}

            <button
              type="button"
              className="profile-tab logout-tab"
              onClick={() => navigate("/login")}
            >
              <span className="logout-icon">
                <LogOut size={18} strokeWidth={1.8} />
              </span>
              <span>Logout</span>
            </button>
          </div>
        </section>

        <section className="profile-completion-card">
          <div className="completion-heading">
            <strong>Profile Completed</strong>
            <strong>{completion}%</strong>
          </div>

          <div className="completion-track">
            <div
              className="completion-fill"
              style={{ width: `${completion}%` }}
            />
          </div>

          <p>
            Complete your profile to improve your candidate profile.
          </p>
        </section>

        <section className="profile-content">
          {activeTab === "Personal" && (
            <form onSubmit={handleSave} className="profile-form">
              <h2>Personal Information</h2>

              <div className="profile-photo-section">
                <div className="profile-photo">
                  {photo ? (
                    <img src={photo} alt="Profile" />
                  ) : (
                    <span>
                      {personal.firstName.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="photo-actions">
                  <label className="choose-photo-btn">
                    <Camera size={16} strokeWidth={1.8} />
                    Choose Profile Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhoto}
                      hidden
                    />
                  </label>
                  <small>JPG, PNG or WEBP. Maximum 5 MB.</small>
                </div>
              </div>

              <div className="profile-grid">
                {renderInput("First Name", personal.firstName, setPersonal, "firstName")}
                {renderInput("Last Name", personal.lastName, setPersonal, "lastName")}

                <div className="profile-field">
                  <label>Email Address</label>
                  <input type="email" value={personal.email} disabled />
                  <small>Email cannot be changed in this demo.</small>
                </div>

                {renderSelect("Language", personal.language, setPersonal, "language", ["English", "Hindi", "Bengali"])}
                {renderInput("Current Position", personal.position, setPersonal, "position", "text", "Enter your current position")}
                {renderInput("Company", personal.company, setPersonal, "company", "text", "Enter company name")}
                {renderInput("Skills", personal.skills, setPersonal, "skills", "text", "Example: React, Java, Python")}
                {renderSelect("Experience", personal.experience, setPersonal, "experience", ["Fresher", "0–1 Year", "1–3 Years", "3+ Years"])}
                {renderSelect("Select Industry", personal.industry, setPersonal, "industry", ["Information Technology", "Software Development", "Data Science", "Artificial Intelligence", "Cyber Security", "Education", "Other"])}
                {renderSelect("Select Country", personal.country, setPersonal, "country", ["India", "United States", "United Kingdom", "Canada", "Other"])}

                <div className="profile-field full-width">
                  <label>Write About You</label>
                  <textarea
                    rows="5"
                    value={personal.about}
                    placeholder="Write a short description about yourself..."
                    onChange={(e) =>
                      updateData(setPersonal, "about", e.target.value)
                    }
                  />
                </div>
              </div>

              <button className="profile-save-btn" type="submit">
                Save Changes
              </button>
            </form>
          )}

          {activeTab === "Education" && (
            <form onSubmit={handleSave} className="profile-form">
              <h2>Education Information</h2>
              <div className="profile-grid">
                {renderInput("School / College Name", education.school, setEducation, "school")}
                {renderInput("University", education.university, setEducation, "university", "text", "Enter university name")}
                {renderInput("Degree", education.degree, setEducation, "degree")}
                {renderInput("Branch / Specialization", education.branch, setEducation, "branch")}
                {renderInput("Graduation Year", education.graduationYear, setEducation, "graduationYear", "text", "Example: 2027")}
              </div>
              <button className="profile-save-btn" type="submit">
                Save Changes
              </button>
            </form>
          )}

          {activeTab === "Social" && (
            <form onSubmit={handleSave} className="profile-form">
              <h2>Social Information</h2>
              <div className="profile-grid">
                {renderInput("YouTube Channel URL", social.youtube, setSocial, "youtube", "url", "https://youtube.com/@username")}
                {renderInput("LinkedIn", social.linkedin, setSocial, "linkedin", "url", "https://linkedin.com/in/username")}
                {renderInput("Twitter / X", social.twitter, setSocial, "twitter", "url", "https://x.com/username")}
                {renderInput("GitHub", social.github, setSocial, "github", "url", "https://github.com/username")}
              </div>
              <button className="profile-save-btn" type="submit">
                Save Changes
              </button>
            </form>
          )}

          {activeTab === "Reset Password" && (
            <form onSubmit={handleSave} className="profile-form">
              <h2>Reset Password</h2>
              <p className="profile-section-description">
                Update your account password.
              </p>

              <div className="password-fields">
                {renderPasswordField("Current Password", "current", "Enter current password")}
                {renderPasswordField("New Password", "newPassword", "Enter new password")}
                {renderPasswordField("Confirm Password", "confirm", "Confirm new password")}
              </div>

              <button className="profile-save-btn" type="submit">
                Update Password
              </button>
            </form>
          )}

          {activeTab === "Email Settings" && (
            <form onSubmit={handleSave} className="profile-form">
              <h2>Email Settings</h2>
              <p className="profile-section-description">
                Manage the emails you want to receive from PrepNexa AI.
              </p>

              <div className="email-settings-list">
                <label className="email-setting">
                  <input
                    type="checkbox"
                    checked={emailSettings.promotional}
                    onChange={(e) =>
                      updateData(setEmailSettings, "promotional", e.target.checked)
                    }
                  />
                  <span>Promotional Emails</span>
                </label>

                <label className="email-setting">
                  <input
                    type="checkbox"
                    checked={emailSettings.updates}
                    onChange={(e) =>
                      updateData(setEmailSettings, "updates", e.target.checked)
                    }
                  />
                  <span>Product Updates Emails</span>
                </label>
              </div>

              <button className="profile-save-btn" type="submit">
                Save Changes
              </button>
            </form>
          )}

          {message && (
            <div className="profile-message" role="status">
              {message}
            </div>
          )}
        </section>

        <footer className="profile-footer">
          © 2026 PrepNexa AI. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default Profile;