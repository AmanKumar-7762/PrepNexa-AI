import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Settings as SettingsIcon,
  Bell,
  ShieldCheck,
  Mic,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import "./Settings.css";

const defaultSettings = {
  language: "English",
  theme: "Light",
  timezone: "Asia/Kolkata",
  interviewReminders: true,
  emailNotifications: true,
  practiceReminders: true,
  resultNotifications: true,
  profileVisibility: "Private",
  dataCollection: false,
  interviewDifficulty: "Medium",
  interviewType: "Technical",
  questionCount: "10",
};

function getSavedSettings() {
  try {
    const saved = localStorage.getItem("prepnexa-settings");
    return saved
      ? { ...defaultSettings, ...JSON.parse(saved) }
      : { ...defaultSettings };
  } catch {
    return { ...defaultSettings };
  }
}

function Settings() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("General");
  const [settings, setSettings] = useState(getSavedSettings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme =
      settings.theme.toLowerCase();
  }, [settings.theme]);

  const updateSetting = (field, value) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
    setMessage("");
  };

  const handleSave = (event) => {
    event.preventDefault();

    try {
      localStorage.setItem(
        "prepnexa-settings",
        JSON.stringify(settings)
      );
      setMessage("Your settings have been saved successfully.");
    } catch {
      setMessage("Unable to save settings. Please try again.");
    }
  };

  const handleReset = () => {
    const restored = { ...defaultSettings };
    setSettings(restored);

    try {
      localStorage.setItem(
        "prepnexa-settings",
        JSON.stringify(restored)
      );
      setMessage("Settings have been restored to default values.");
    } catch {
      setMessage("Unable to reset settings. Please try again.");
    }
  };

  const menuItems = [
    { name: "General", icon: SettingsIcon },
    { name: "Notifications", icon: Bell },
    { name: "Privacy & Security", icon: ShieldCheck },
    { name: "Interview Preferences", icon: Mic },
  ];

  const Toggle = ({ label, description, field }) => (
    <label className="setting-toggle-row">
      <div className="setting-toggle-info">
        <strong>{label}</strong>
        <span>{description}</span>
      </div>

      <input
        type="checkbox"
        checked={settings[field]}
        onChange={(e) =>
          updateSetting(field, e.target.checked)
        }
      />

      <span className="toggle-switch"></span>
    </label>
  );

  const SelectField = ({
    label,
    description,
    field,
    options,
  }) => (
    <div className="setting-select-row">
      <div>
        <strong>{label}</strong>
        {description && <span>{description}</span>}
      </div>

      <select
        value={settings[field]}
        onChange={(e) =>
          updateSetting(field, e.target.value)
        }
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );

  const renderActions = () => (
    <div className="settings-actions">
      <button
        type="button"
        className="settings-reset-btn"
        onClick={handleReset}
      >
        Reset Default
      </button>

      <button type="submit" className="settings-save-btn">
        Save Changes
      </button>
    </div>
  );

  return (
    <div className="settings-page">
      <main className="settings-container">
        <section className="settings-content">

          {/* Page Heading */}
          <div className="settings-page-heading">
            <div>
              <span className="settings-eyebrow">
                ACCOUNT CONFIGURATION
              </span>

              <h1>Settings</h1>

              <p>
                Manage your PrepNexa AI preferences and account settings.
              </p>
            </div>
          </div>

          {/* Horizontal Settings Navigation */}
          <nav
            className="settings-tabs"
            aria-label="Settings sections"
          >
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  type="button"
                  className={`settings-tab ${
                    activeTab === item.name ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveTab(item.name);
                    setMessage("");
                  }}
                >
                  <span className="settings-tab-icon">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>

          {/* General Settings */}
          {activeTab === "General" && (
            <form onSubmit={handleSave} className="settings-card">
              <div className="settings-card-heading">
                <div className="settings-heading-icon">
                  <SettingsIcon size={21} strokeWidth={1.8} />
                </div>

                <div>
                  <h2>General Settings</h2>
                  <p>Customize your application experience.</p>
                </div>
              </div>

              <div className="settings-section">
                <h3>Language & Region</h3>

                <SelectField
                  label="Language"
                  description="Select your preferred language."
                  field="language"
                  options={[
                    { value: "English", label: "English" },
                    { value: "Hindi", label: "Hindi" },
                    { value: "Bengali", label: "Bengali" },
                  ]}
                />

                <SelectField
                  label="Time Zone"
                  description="Set your local time zone."
                  field="timezone"
                  options={[
                    {
                      value: "Asia/Kolkata",
                      label: "India (GMT +5:30)",
                    },
                    {
                      value: "Asia/Dubai",
                      label: "Dubai (GMT +4:00)",
                    },
                    {
                      value: "Europe/London",
                      label: "London",
                    },
                    {
                      value: "America/New_York",
                      label: "New York",
                    },
                  ]}
                />
              </div>

              <div className="settings-section">
                <h3>Appearance</h3>

                <SelectField
                  label="Theme"
                  description="Choose your preferred display theme."
                  field="theme"
                  options={[
                    { value: "Light", label: "Light Mode" },
                    { value: "Dark", label: "Dark Mode" },
                  ]}
                />
              </div>

              {renderActions()}
            </form>
          )}

          {/* Notifications */}
          {activeTab === "Notifications" && (
            <form onSubmit={handleSave} className="settings-card">
              <div className="settings-card-heading">
                <div className="settings-heading-icon">
                  <Bell size={21} strokeWidth={1.8} />
                </div>

                <div>
                  <h2>Notification Settings</h2>
                  <p>
                    Choose which notifications you want to receive.
                  </p>
                </div>
              </div>

              <div className="settings-section">
                <h3>Interview Notifications</h3>

                <Toggle
                  label="Interview Reminders"
                  description="Receive reminders for your planned interviews."
                  field="interviewReminders"
                />

                <Toggle
                  label="Practice Reminders"
                  description="Get reminders to continue your interview preparation."
                  field="practiceReminders"
                />
              </div>

              <div className="settings-section">
                <h3>Email Notifications</h3>

                <Toggle
                  label="Email Notifications"
                  description="Receive important notifications through email."
                  field="emailNotifications"
                />

                <Toggle
                  label="Result Notifications"
                  description="Get notified when your interview report is ready."
                  field="resultNotifications"
                />
              </div>

              {renderActions()}
            </form>
          )}

          {/* Privacy & Security */}
          {activeTab === "Privacy & Security" && (
            <form onSubmit={handleSave} className="settings-card">
              <div className="settings-card-heading">
                <div className="settings-heading-icon">
                  <ShieldCheck size={21} strokeWidth={1.8} />
                </div>

                <div>
                  <h2>Privacy & Security</h2>
                  <p>Manage your privacy preferences.</p>
                </div>
              </div>

              <div className="settings-section">
                <h3>Profile Privacy</h3>

                <SelectField
                  label="Profile Visibility"
                  description="Control who can view your candidate profile."
                  field="profileVisibility"
                  options={[
                    { value: "Private", label: "Private" },
                    { value: "Public", label: "Public" },
                  ]}
                />
              </div>

              <div className="settings-section">
                <h3>Data Preferences</h3>

                <Toggle
                  label="Allow Anonymous Usage Data"
                  description="Allow anonymous usage data to help improve the platform."
                  field="dataCollection"
                />
              </div>

              <div className="settings-info-box">
                <strong>Account Security</strong>

                <p>
                  Your password and account security controls can be
                  managed through your profile.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/profile")}
                >
                  Manage Profile <ArrowRight size={14} strokeWidth={2} />
                </button>
              </div>

              {renderActions()}
            </form>
          )}

          {/* Interview Preferences */}
          {activeTab === "Interview Preferences" && (
            <form onSubmit={handleSave} className="settings-card">
              <div className="settings-card-heading">
                <div className="settings-heading-icon">
                  <Mic size={21} strokeWidth={1.8} />
                </div>

                <div>
                  <h2>Interview Preferences</h2>
                  <p>
                    Set your default mock interview preferences.
                  </p>
                </div>
              </div>

              <div className="settings-section">
                <h3>Default Interview Setup</h3>

                <SelectField
                  label="Interview Difficulty"
                  description="Choose the default difficulty for new sessions."
                  field="interviewDifficulty"
                  options={[
                    { value: "Easy", label: "Easy" },
                    { value: "Medium", label: "Medium" },
                    { value: "Hard", label: "Hard" },
                  ]}
                />

                <SelectField
                  label="Interview Type"
                  description="Choose your preferred interview category."
                  field="interviewType"
                  options={[
                    { value: "Technical", label: "Technical" },
                    { value: "HR", label: "HR" },
                    { value: "Mixed", label: "Mixed" },
                  ]}
                />

                <SelectField
                  label="Number of Questions"
                  description="Set the default number of questions per session."
                  field="questionCount"
                  options={[
                    { value: "5", label: "5 Questions" },
                    { value: "10", label: "10 Questions" },
                    { value: "15", label: "15 Questions" },
                    { value: "20", label: "20 Questions" },
                  ]}
                />
              </div>

              {renderActions()}
            </form>
          )}

          {/* Save Feedback */}
          {message && (
            <div className="settings-message" role="status">
              <CheckCircle2 size={16} strokeWidth={2} />
              <span>{message}</span>
            </div>
          )}

          {/* Footer */}
          <footer className="settings-footer">
            © 2026 PrepNexa AI. All rights reserved.
          </footer>

        </section>
      </main>
    </div>
  );
}

export default Settings;
