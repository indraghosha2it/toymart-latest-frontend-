'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  ArrowLeft,
  MessageCircle,
  CheckCircle
} from 'lucide-react';
import {
  FaWhatsapp,
  FaFacebookMessenger,
  FaSave,
  FaSpinner,
  FaCheckCircle
} from 'react-icons/fa';
import ProtectedRoute from '@/app/components/ProtectedRoute';

export default function FloatingContactSettingsPage() {
  const [settings, setSettings] = useState({
    activeButton: 'none',
    whatsappNumber: '',
    whatsappMessage: "Hello! I'm interested in your products.",
    messengerPageUsername: '',
    messengerMessage: "Hello! I'm interested in your products."
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/floating-contact/settings');
      const result = await res.json();
      if (result.success) {
        setSettings({
          activeButton: result.data.activeButton || 'none',
          whatsappNumber: result.data.whatsappNumber || '',
          whatsappMessage: result.data.whatsappMessage || '',
          messengerPageUsername: result.data.messengerPageUsername || '',
          messengerMessage: result.data.messengerMessage || ''
        });
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (settings.activeButton === 'whatsapp' && !settings.whatsappNumber.trim()) {
      toast.error('Please enter a WhatsApp number');
      return;
    }
    if (settings.activeButton === 'messenger' && !settings.messengerPageUsername.trim()) {
      toast.error('Please enter a Messenger page username');
      return;
    }

    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/floating-contact/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(settings)
      });
      const result = await res.json();
      if (result.success) {
        toast.success('Settings saved successfully');
        setSettings(prev => ({ ...prev, ...result.data }));
      } else {
        toast.error(result.error || 'Failed to save');
      }
    } catch (error) {
      console.error(error);
      toast.error('Network error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute pageKey="floating_contact_settings">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
        </div>
      </ProtectedRoute>
    );
  }

  const OptionCard = ({ value, icon, title, subtitle }) => {
    const active = settings.activeButton === value;
    return (
      <button
        type="button"
        onClick={() => setSettings(prev => ({ ...prev, activeButton: value }))}
        className={`flex-1 p-4 rounded-xl border-2 transition-all text-left ${
          active
            ? 'border-black bg-black text-white shadow-lg'
            : 'border-black/20 bg-white text-black hover:border-black/50'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              active ? 'bg-white/20' : 'bg-black/5'
            }`}
          >
            {icon}
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">{title}</p>
            <p className={`text-xs ${active ? 'text-white/70' : 'text-black/60'}`}>
              {subtitle}
            </p>
          </div>
          {active && <FaCheckCircle className="w-5 h-5" />}
        </div>
      </button>
    );
  };

  return (
    <ProtectedRoute pageKey="floating_contact_settings">
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="bg-white border-b border-black/20 shadow-lg sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link
                  href="/authorize/dashboard"
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-black/80 hover:text-black" />
                </Link>
                <div>
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-6 h-6 text-black" />
                    <h1 className="text-xl font-bold text-black">
                      Floating Contact Settings
                    </h1>
                  </div>
                  <p className="text-sm text-black/70 mt-1">
                    Choose which floating contact button appears on your website
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto p-6 space-y-6">
          {/* Button selection */}
          <div className="bg-white rounded-xl border border-black/20 p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-black mb-1">
              Active Floating Button
            </h2>
            <p className="text-xs text-black/60 mb-4">
              Only one button can be enabled at a time.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <OptionCard
                value="none"
                icon={<span className="text-lg">🚫</span>}
                title="None"
                subtitle="Hide floating button"
              />
              <OptionCard
                value="whatsapp"
                icon={<FaWhatsapp className="w-5 h-5" />}
                title="WhatsApp"
                subtitle="Chat on WhatsApp"
              />
              <OptionCard
                value="messenger"
                icon={<FaFacebookMessenger className="w-5 h-5" />}
                title="Messenger"
                subtitle="Chat on Messenger"
              />
            </div>
          </div>

          {/* WhatsApp fields */}
          <div
            className={`bg-white rounded-xl border p-6 shadow-sm transition-all ${
              settings.activeButton === 'whatsapp'
                ? 'border-black/40'
                : 'border-black/10 opacity-60'
            }`}
          >
            <div className="flex items-center gap-2 mb-4">
              <FaWhatsapp className="w-5 h-5 text-green-600" />
              <h2 className="text-sm font-semibold text-black">
                WhatsApp Configuration
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-black mb-1">
                  WhatsApp Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={settings.whatsappNumber}
                  onChange={(e) =>
                    setSettings(prev => ({ ...prev, whatsappNumber: e.target.value }))
                  }
                  placeholder="e.g. 8801712345678 (country code, no + or spaces)"
                  className="w-full px-3 py-2.5 border border-black/20 rounded-lg focus:ring-2 focus:ring-black outline-none text-sm"
                />
                <p className="text-xs text-black/50 mt-1">
                  Country code + number without + or spaces. Example: 8801712345678
                </p>
              </div>
              <div>
                <label className="block text-xs font-medium text-black mb-1">
                  Pre-filled Message
                </label>
                <textarea
                  value={settings.whatsappMessage}
                  onChange={(e) =>
                    setSettings(prev => ({ ...prev, whatsappMessage: e.target.value }))
                  }
                  rows={2}
                  placeholder="Hello! I'm interested in your products."
                  className="w-full px-3 py-2.5 border border-black/20 rounded-lg focus:ring-2 focus:ring-black outline-none text-sm resize-none"
                />
              </div>
            </div>
          </div>

          {/* Messenger fields */}
          <div
            className={`bg-white rounded-xl border p-6 shadow-sm transition-all ${
              settings.activeButton === 'messenger'
                ? 'border-black/40'
                : 'border-black/10 opacity-60'
            }`}
          >
            <div className="flex items-center gap-2 mb-4">
              <FaFacebookMessenger className="w-5 h-5 text-blue-600" />
              <h2 className="text-sm font-semibold text-black">
                Messenger Configuration
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-black mb-1">
                  Facebook Page Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={settings.messengerPageUsername}
                  onChange={(e) =>
                    setSettings(prev => ({
                      ...prev,
                      messengerPageUsername: e.target.value
                    }))
                  }
                  placeholder="e.g. YourPageUsername (from facebook.com/YourPageUsername)"
                  className="w-full px-3 py-2.5 border border-black/20 rounded-lg focus:ring-2 focus:ring-black outline-none text-sm"
                />
                <p className="text-xs text-black/50 mt-1">
                  Just the page username or ID. Full URLs and @ symbols are cleaned
                  automatically.
                </p>
              </div>
              <div>
                <label className="block text-xs font-medium text-black mb-1">
                  Pre-filled Message
                </label>
                <textarea
                  value={settings.messengerMessage}
                  onChange={(e) =>
                    setSettings(prev => ({ ...prev, messengerMessage: e.target.value }))
                  }
                  rows={2}
                  placeholder="Hello! I'm interested in your products."
                  className="w-full px-3 py-2.5 border border-black/20 rounded-lg focus:ring-2 focus:ring-black outline-none text-sm resize-none"
                />
              </div>
            </div>
          </div>

          {/* Save button */}
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-black text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 font-medium"
          >
            {saving ? (
              <>
                <FaSpinner className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <FaSave className="w-4 h-4" />
                Save Settings
              </>
            )}
          </button>
        </div>
      </div>
    </ProtectedRoute>
  );
}