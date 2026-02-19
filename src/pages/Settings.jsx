import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Palette,
  Globe,
  Shield,
  Moon,
  Sun,
  Save,
  Check,
} from 'lucide-react';

export default function Settings() {
  const { dark, toggleTheme } = useTheme();
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    name: 'Rohith',
    email: 'rohith@avlokai.com',
    company: 'AvlokAI Realty Intelligence',
    currency: 'INR',
    notifications: true,
    emailReports: true,
    twoFactor: false,
  });

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const update = (k, v) => setSettings((s) => ({ ...s, [k]: v }));

  const Section = ({ icon: Icon, title, children }) => (
    <div className="card">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
        <Icon className="w-4 h-4 text-brand-500" /> {title}
      </h3>
      {children}
    </div>
  );

  const Toggle = ({ label, description, checked, onChange }) => (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-medium text-gray-900 dark:text-white">
          {label}
        </p>
        {description && (
          <p className="text-xs text-gray-500 mt-0.5">{description}</p>
        )}
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`w-11 h-6 rounded-full transition-colors relative ${
          checked ? 'bg-brand-600' : 'bg-gray-300 dark:bg-gray-600'
        }`}
      >
        <motion.div
          animate={{ x: checked ? 20 : 2 }}
          transition={{ duration: 0.2 }}
          className="w-5 h-5 bg-white rounded-full shadow absolute top-0.5"
        />
      </button>
    </div>
  );

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Settings
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your account and platform preferences
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* Profile */}
        <Section icon={User} title="Profile">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Full Name
                </label>
                <input
                  className="input-field"
                  value={settings.name}
                  onChange={(e) => update('name', e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Email
                </label>
                <input
                  className="input-field"
                  type="email"
                  value={settings.email}
                  onChange={(e) => update('email', e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">
                Company Name
              </label>
              <input
                className="input-field"
                value={settings.company}
                onChange={(e) => update('company', e.target.value)}
              />
            </div>
          </div>
        </Section>

        {/* Appearance */}
        <Section icon={Palette} title="Appearance">
          <Toggle
            label="Dark Mode"
            description="Switch between light and dark theme"
            checked={dark}
            onChange={toggleTheme}
          />
          <div className="pt-3 border-t border-gray-100 dark:border-gray-800">
            <label className="text-xs font-medium text-gray-500 mb-2 block">
              Currency Display
            </label>
            <div className="flex gap-2">
              {['INR', 'USD', 'EUR'].map((c) => (
                <button
                  key={c}
                  onClick={() => update('currency', c)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all ${
                    settings.currency === c
                      ? 'bg-brand-50 dark:bg-brand-950/40 border-brand-300 dark:border-brand-700 text-brand-700 dark:text-brand-400'
                      : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-500'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </Section>

        {/* Notifications */}
        <Section icon={Bell} title="Notifications">
          <Toggle
            label="Push Notifications"
            description="Receive alerts for new leads and risk flags"
            checked={settings.notifications}
            onChange={(v) => update('notifications', v)}
          />
          <div className="border-t border-gray-100 dark:border-gray-800">
            <Toggle
              label="Email Reports"
              description="Weekly analysis digest sent to your email"
              checked={settings.emailReports}
              onChange={(v) => update('emailReports', v)}
            />
          </div>
        </Section>

        {/* Security */}
        <Section icon={Shield} title="Security">
          <Toggle
            label="Two-Factor Authentication"
            description="Add an extra layer of security to your account"
            checked={settings.twoFactor}
            onChange={(v) => update('twoFactor', v)}
          />
        </Section>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={save}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium text-sm transition-all ${
              saved
                ? 'bg-emerald-500 text-white'
                : 'bg-brand-600 hover:bg-brand-700 text-white'
            }`}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" /> Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" /> Save Changes
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
