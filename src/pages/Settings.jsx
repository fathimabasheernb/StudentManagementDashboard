import { useEffect, useState } from "react";
import {
  UserRound,
  Bell,
  ShieldCheck,
  Palette,
  Save,
  Camera,
  Mail,
  Phone,
  Lock,
  Globe,
  Check,
} from "lucide-react";

const defaultSettings = {
  name: "Fathima Basheer",
  email: "fathima@example.com",
  phone: "",
  role: "Administrator",
  emailNotifications: true,
  studentNotifications: true,
  courseNotifications: false,
  securityNotifications: true,
  language: "English",
  dateFormat: "DD/MM/YYYY",
  compactMode: false,
};

export default function Settings() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("edumanage_settings");

    return saved
      ? { ...defaultSettings, ...JSON.parse(saved) }
      : defaultSettings;
  });

  const [activeTab, setActiveTab] = useState("Profile");
  const [savedMessage, setSavedMessage] = useState("");

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const handleSave = () => {
    localStorage.setItem("edumanage_settings", JSON.stringify(settings));

    setSavedMessage("Your settings have been saved successfully!");

    setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  };

  const tabs = [
    { name: "Profile", icon: UserRound },
    { name: "Notifications", icon: Bell },
    { name: "Preferences", icon: Palette },
    { name: "Security", icon: ShieldCheck },
  ];

  return (
    <div className="space-y-7">

      {/* Heading */}
      <div>
        <p className="mb-1 text-sm text-[#789184]">
          Overview / Settings
        </p>

        <h2 className="text-2xl font-bold text-[#28352E]">
          Settings
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Manage your account and application preferences.
        </p>
      </div>

      {/* Success Message */}
      {savedMessage && (
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-700">
          <Check size={19} />
          {savedMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_1fr]">

        {/* Settings Navigation */}
        <aside className="h-fit rounded-2xl border border-[#E8EEE9] bg-white p-4 shadow-sm">

          <h3 className="mb-4 px-3 text-xs font-bold tracking-wider text-gray-400">
            ACCOUNT SETTINGS
          </h3>

          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.name;

              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-[#EAF2EC] text-[#315B4B]"
                      : "text-[#69776E] hover:bg-[#F7F8F4]"
                  }`}
                >
                  <Icon size={19} />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Settings Content */}
        <section className="rounded-2xl border border-[#E8EEE9] bg-white p-5 shadow-sm sm:p-7">

          {/* Profile */}
          {activeTab === "Profile" && (
            <div>
              <div className="mb-7 border-b border-[#E8EEE9] pb-5">
                <h3 className="text-lg font-bold text-[#28352E]">
                  Profile Information
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Update your personal account information.
                </p>
              </div>

              <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#EAF2EC] text-2xl font-bold text-[#315B4B]">
                  FB

                  <button
                    type="button"
                    title="Profile image placeholder"
                    className="absolute bottom-0 right-0 rounded-full bg-[#315B4B] p-2 text-white shadow-md"
                  >
                    <Camera size={15} />
                  </button>
                </div>

                <div>
                  <h4 className="font-bold text-[#28352E]">
                    {settings.name}
                  </h4>

                  <p className="mt-1 text-sm text-gray-400">
                    {settings.role}
                  </p>

                  <p className="mt-2 text-xs text-[#789184]">
                    Profile photo upload can be added later.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <InputField
                  label="Full Name"
                  icon={UserRound}
                  value={settings.name}
                  onChange={(value) => updateSetting("name", value)}
                />

                <InputField
                  label="Email Address"
                  icon={Mail}
                  type="email"
                  value={settings.email}
                  onChange={(value) => updateSetting("email", value)}
                />

                <InputField
                  label="Phone Number"
                  icon={Phone}
                  value={settings.phone}
                  onChange={(value) => updateSetting("phone", value)}
                  placeholder="Enter phone number"
                />

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#526158]">
                    Account Role
                  </label>

                  <input
                    value={settings.role}
                    disabled
                    className="w-full rounded-xl border border-[#E1E9E2] bg-[#F7F8F4] px-4 py-3 text-sm text-gray-400 outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === "Notifications" && (
            <div>
              <div className="mb-7 border-b border-[#E8EEE9] pb-5">
                <h3 className="text-lg font-bold text-[#28352E]">
                  Notification Preferences
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Choose which notifications you want to receive.
                </p>
              </div>

              <div className="space-y-5">
                <ToggleSetting
                  title="Email Notifications"
                  description="Receive important updates through email."
                  checked={settings.emailNotifications}
                  onChange={(value) =>
                    updateSetting("emailNotifications", value)
                  }
                />

                <ToggleSetting
                  title="Student Updates"
                  description="Get notified when students are added or updated."
                  checked={settings.studentNotifications}
                  onChange={(value) =>
                    updateSetting("studentNotifications", value)
                  }
                />

                <ToggleSetting
                  title="Course Notifications"
                  description="Receive updates about courses and enrollment."
                  checked={settings.courseNotifications}
                  onChange={(value) =>
                    updateSetting("courseNotifications", value)
                  }
                />

                <ToggleSetting
                  title="Security Alerts"
                  description="Receive important account security notifications."
                  checked={settings.securityNotifications}
                  onChange={(value) =>
                    updateSetting("securityNotifications", value)
                  }
                />
              </div>
            </div>
          )}

          {/* Preferences */}
          {activeTab === "Preferences" && (
            <div>
              <div className="mb-7 border-b border-[#E8EEE9] pb-5">
                <h3 className="text-lg font-bold text-[#28352E]">
                  Application Preferences
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Customize your application experience.
                </p>
              </div>

              <div className="space-y-6">

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#526158]">
                    <Globe size={17} />
                    Language
                  </label>

                  <select
                    value={settings.language}
                    onChange={(e) =>
                      updateSetting("language", e.target.value)
                    }
                    className="w-full rounded-xl border border-[#E1E9E2] bg-white px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  >
                    <option>English</option>
                    <option>Malayalam</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#526158]">
                    Date Format
                  </label>

                  <select
                    value={settings.dateFormat}
                    onChange={(e) =>
                      updateSetting("dateFormat", e.target.value)
                    }
                    className="w-full rounded-xl border border-[#E1E9E2] bg-white px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  >
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>

                <ToggleSetting
                  title="Compact Mode"
                  description="Preference for a more compact dashboard layout."
                  checked={settings.compactMode}
                  onChange={(value) => updateSetting("compactMode", value)}
                />

                <div>
                  <label className="mb-3 block text-sm font-semibold text-[#526158]">
                    Current Theme
                  </label>

                  <div className="flex items-center gap-4 rounded-xl border border-[#E1E9E2] p-4">
                    <div className="flex gap-1">
                      <span className="h-8 w-8 rounded-lg bg-[#244B3D]" />
                      <span className="h-8 w-8 rounded-lg bg-[#315B4B]" />
                      <span className="h-8 w-8 rounded-lg bg-[#EAF2EC]" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#28352E]">
                        Sage Green
                      </p>

                      <p className="text-xs text-gray-400">
                        Default application theme
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security */}
          {activeTab === "Security" && (
            <div>
              <div className="mb-7 border-b border-[#E8EEE9] pb-5">
                <h3 className="text-lg font-bold text-[#28352E]">
                  Security Settings
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Manage your account security.
                </p>
              </div>

              <div className="rounded-xl border border-[#E8EEE9] bg-[#F7F8F4] p-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-[#EAF2EC] p-3 text-[#315B4B]">
                    <ShieldCheck size={23} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#28352E]">
                      Account Protection
                    </h4>

                    <p className="mt-1 text-sm leading-6 text-gray-400">
                      Your account settings are stored locally in this
                      browser. A secure authentication system and server-side
                      account protection can be integrated in the backend.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[#E8EEE9] p-5">
                <div className="flex items-center gap-3">
                  <Lock size={20} className="text-[#477D68]" />

                  <div>
                    <h4 className="text-sm font-semibold text-[#28352E]">
                      Password Management
                    </h4>

                    <p className="mt-1 text-xs text-gray-400">
                      Password changes require backend authentication.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled
                  className="mt-5 rounded-xl bg-gray-100 px-5 py-3 text-sm font-semibold text-gray-400"
                >
                  Change Password — Coming Soon
                </button>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-8 flex justify-end border-t border-[#E8EEE9] pt-6">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-[#315B4B] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#244B3D]"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

function InputField({
  label,
  icon: Icon,
  value,
  onChange,
  type = "text",
  placeholder,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#526158]">
        {label}
      </label>

      <div className="flex items-center gap-3 rounded-xl border border-[#E1E9E2] px-4 focus-within:border-[#477D68]">
        <Icon size={17} className="text-[#789184]" />

        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || label}
          className="w-full bg-transparent py-3 text-sm text-[#28352E] outline-none"
        />
      </div>
    </div>
  );
}

function ToggleSetting({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#EEF2EE] pb-5">
      <div>
        <h4 className="text-sm font-semibold text-[#28352E]">
          {title}
        </h4>

        <p className="mt-1 text-xs leading-5 text-gray-400">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-[#315B4B]" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}