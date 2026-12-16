
import { useState, type FormEvent } from 'react';
import {
  UserRound,
  ShieldCheck,
  LogOut,
  Eye,
  EyeOff,
} from 'lucide-react';

import { SESSION } from '../utils/localAuth';

interface AccountProfile {
  name?: string;
  email?: string;
  phone?: string;
  organization?: string;
  designation?: string;
  role?: string;
  picture?: string;
}

interface Props {
  onLogout: () => void;
  onChangePassword?: (
    currentPassword: string,
    newPassword: string
  ) => Promise<void>;
}

function getSession(): AccountProfile {
  try {
    return JSON.parse(
      sessionStorage.getItem(SESSION) || '{}'
    );
  } catch {
    return {};
  }
}

export function AccountSettings({
  onLogout,
  onChangePassword,
}: Props) {

  const [profile, setProfile] = useState<AccountProfile>(
    () => getSession()
  );

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [profileMessage, setProfileMessage] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [profileError, setProfileError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [updating, setUpdating] = useState(false);

  const inputClass =
    'mt-2 w-full rounded-md border border-[#d9e0e6] bg-white px-4 py-3 text-sm text-[#18252F] outline-none transition focus:border-[#e40000] focus:ring-1 focus:ring-[#e40000] disabled:cursor-not-allowed disabled:bg-slate-50';

  const labelClass =
    'block text-sm font-medium text-[#18252F]';

  const buttonClass =
    'inline-flex items-center justify-center gap-2 rounded-md bg-[#e40000] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c90000] disabled:cursor-not-allowed disabled:opacity-50';

  const required = (
    <span className="ml-1 text-[#e40000]">*</span>
  );

  function updateField(
    field: keyof AccountProfile,
    value: string
  ) {
    setProfile(previous => ({
      ...previous,
      [field]: value,
    }));

    setProfileMessage('');
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setProfileError(true);

    if (!profile.name?.trim()) {
      setProfileMessage('Please enter your full name.');
      return;
    }

    if (!profile.email?.trim()) {
      setProfileMessage('Email address is required.');
      return;
    }

    if (
      !profile.phone ||
      !/^\+?[0-9\s()-]{7,20}$/.test(profile.phone)
    ) {
      setProfileMessage('Please enter a valid mobile number.');
      return;
    }

    if (!profile.organization?.trim()) {
      setProfileMessage('Organization name is required.');
      return;
    }

    try {
      const existingSession = JSON.parse(
        sessionStorage.getItem(SESSION) || '{}'
      );

      const updatedProfile = {
        ...existingSession,
        name: profile.name.trim(),
        phone: profile.phone.trim(),
        organization: profile.organization.trim(),
        designation: profile.designation?.trim() || '',
      };

      sessionStorage.setItem(
        SESSION,
        JSON.stringify(updatedProfile)
      );

      setProfile(updatedProfile);
      setProfileError(false);
      setProfileMessage(
        'Account details saved for the current session.'
      );

    } catch {
      setProfileMessage(
        'Unable to save account details. Please try again.'
      );
    }
  }

  async function updatePassword(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setPasswordError(true);
    setPasswordMessage('');

    if (!onChangePassword) {
      setPasswordMessage(
        'Password updates require authentication backend integration.'
      );
      return;
    }

    if (!currentPassword) {
      setPasswordMessage(
        'Please enter your current password.'
      );
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMessage(
        'New password must contain at least 8 characters.'
      );
      return;
    }

    if (newPassword === currentPassword) {
      setPasswordMessage(
        'New password must be different from the current password.'
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage(
        'New password and confirmation do not match.'
      );
      return;
    }

    try {
      setUpdating(true);

      await onChangePassword(
        currentPassword,
        newPassword
      );

      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');

      setPasswordError(false);
      setPasswordMessage(
        'Password updated successfully.'
      );

    } catch {
      setPasswordMessage(
        'Unable to update your password. Verify your current password and try again.'
      );
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">

      {/* ACCOUNT DETAILS */}

      <section className="rounded-lg border border-[#d9e0e6] bg-white p-5 sm:p-7">

        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#fff0f0]">

            {profile.picture ? (
              <img
                src={profile.picture}
                alt="Profile"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <UserRound
                size={32}
                strokeWidth={1.7}
                className="text-[#e40000]"
              />
            )}

          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#18252F]">
              Account Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and update your personal information.
            </p>
          </div>

        </div>

        <div className="my-6 border-t border-[#e5e7eb]" />

        <form onSubmit={saveProfile}>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* FULL NAME */}

            <label className={labelClass}>
              Full Name {required}

              <input
                type="text"
                required
                autoComplete="name"
                className={inputClass}
                value={profile.name || ''}
                placeholder="Enter full name"
                onChange={event =>
                  updateField('name', event.target.value)
                }
              />
            </label>

            {/* EMAIL ADDRESS */}

            <label className={labelClass}>
              Email Address {required}

              <input
                type="email"
                className={inputClass}
                value={profile.email || ''}
                readOnly
                required
                placeholder="Email address"
              />
            </label>

            {/* MOBILE NUMBER */}

            <label className={labelClass}>
              Mobile Number {required}

              <input
                type="tel"
                required
                autoComplete="tel"
                className={inputClass}
                value={profile.phone || ''}
                placeholder="Enter mobile number"
                onChange={event =>
                  updateField('phone', event.target.value)
                }
              />
            </label>

            {/* ORGANIZATION NAME */}

            <label className={labelClass}>
              Organization Name {required}

              <input
                type="text"
                required
                autoComplete="organization"
                className={inputClass}
                value={profile.organization || ''}
                placeholder="Enter organization name"
                onChange={event =>
                  updateField(
                    'organization',
                    event.target.value
                  )
                }
              />
            </label>

            {/* DESIGNATION */}

            
          </div>

          <p className="mt-5 text-xs text-slate-500">
            <span className="text-[#e40000]">*</span>
            {' '}Indicates required fields.
          </p>

          {profileMessage && (
            <div
              role="status"
              className={`mt-4 rounded-md p-3 text-sm ${
                profileError
                  ? 'bg-red-50 text-red-700'
                  : 'bg-green-50 text-green-700'
              }`}
            >
              {profileMessage}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className={buttonClass}
            >
              Save Changes
            </button>
          </div>

        </form>

      </section>

      {/* ACCOUNT SECURITY */}

      <section className="rounded-lg border border-[#d9e0e6] bg-white p-5 sm:p-7">

        <div className="flex items-center gap-3">

          <ShieldCheck
            size={25}
            strokeWidth={1.8}
            className="text-[#e40000]"
          />

          <h2 className="text-xl font-semibold text-[#18252F]">
            Account Security
          </h2>

        </div>

        <div className="my-6 border-t border-[#e5e7eb]" />

        <form onSubmit={updatePassword}>

          <div className="space-y-5">

            {/* CURRENT PASSWORD */}

            <label className={labelClass}>
              Current Password {required}

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  className={`${inputClass} pr-12`}
                  value={currentPassword}
                  disabled={!onChangePassword}
                  placeholder="Enter current password"
                  onChange={event =>
                    setCurrentPassword(event.target.value)
                  }
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? 'Hide passwords'
                      : 'Show passwords'
                  }
                  className="absolute right-4 top-5 text-slate-500"
                  onClick={() =>
                    setShowPassword(value => !value)
                  }
                >
                  {showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />
                  }
                </button>
              </div>
            </label>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* NEW PASSWORD */}

              <label className={labelClass}>
                New Password {required}

                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className={inputClass}
                  value={newPassword}
                  disabled={!onChangePassword}
                  placeholder="Enter new password"
                  onChange={event =>
                    setNewPassword(event.target.value)
                  }
                />

                <p className="mt-2 text-xs font-normal text-slate-500">
                  Minimum 8 characters.
                </p>
              </label>

              {/* CONFIRM PASSWORD */}

              <label className={labelClass}>
                Confirm New Password {required}

                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  className={inputClass}
                  value={confirmPassword}
                  disabled={!onChangePassword}
                  placeholder="Confirm new password"
                  onChange={event =>
                    setConfirmPassword(event.target.value)
                  }
                />
              </label>

            </div>

          </div>

          {!onChangePassword && (
            <p className="mt-4 text-xs text-slate-500">
              Password changes are unavailable until the
              authentication service is connected.
            </p>
          )}

          {passwordMessage && (
            <div
              role="status"
              className={`mt-4 rounded-md p-3 text-sm ${
                passwordError
                  ? 'bg-red-50 text-red-700'
                  : 'bg-green-50 text-green-700'
              }`}
            >
              {passwordMessage}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className={buttonClass}
              disabled={!onChangePassword || updating}
            >
              {updating
                ? 'Updating...'
                : 'Update Password'
              }
            </button>
          </div>

        </form>

      </section>

      {/* LOGOUT BUTTON */}

      <div className="flex justify-center pb-4 pt-2">

        <button
          type="button"
          className={`${buttonClass} min-w-37.5`}
          onClick={onLogout}
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </div>
  );
}
