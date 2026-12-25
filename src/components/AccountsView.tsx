import { useMemo, useState } from 'react';
import { Eye, EyeOff, KeyRound, Plus, Search, Trash2, X } from 'lucide-react';
import type { AccountSummary, Language, UserRole } from '../types/portal';

interface AccountsViewProps {
  language: Language;
  accounts: AccountSummary[];
  currentUserId: string;
  envAdminActive: boolean;
  loading: boolean;
  onCreateAccount: (payload: {
    fullName: string;
    username: string;
    role: UserRole;
    password: string;
    gradeSection: string;
  }) => Promise<string | null>;
  onDeleteAccount: (id: string) => Promise<void>;
  onDeleteSampleAccounts: () => Promise<void>;
  onResetPassword: (id: string, newPassword: string) => Promise<string | null>;
}

const ROLE_FILTERS: Array<'all' | UserRole> = ['all', 'student', 'teacher', 'parent', 'admin'];

export function AccountsView({
  language,
  accounts,
  currentUserId,
  envAdminActive,
  loading,
  onCreateAccount,
  onDeleteAccount,
  onDeleteSampleAccounts,
  onResetPassword,
}: AccountsViewProps) {
  const isAm = language === 'am';
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [confirmDeleteSamples, setConfirmDeleteSamples] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [resetId, setResetId] = useState<string | null>(null);
  const [resetPasswordDraft, setResetPasswordDraft] = useState('');
  const [resetError, setResetError] = useState<string | null>(null);

  // Create form state
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('student');
  const [gradeSection, setGradeSection] = useState('Grade 8 · Section A');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const sampleCount = accounts.filter((a) => a.isSample).length;
  const studentCount = accounts.filter((a) => a.role === 'student').length;
  const staffCount = accounts.filter((a) => a.role === 'teacher' || a.role === 'admin').length;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return accounts.filter((acc) => {
      const matchRole = roleFilter === 'all' || acc.role === roleFilter;
      const matchSearch =
        !q ||
        acc.fullName.toLowerCase().includes(q) ||
        acc.username.toLowerCase().includes(q) ||
        (acc.gradeSection ?? '').toLowerCase().includes(q);
      return matchRole && matchSearch;
    });
  }, [accounts, roleFilter, search]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);
    const err = await onCreateAccount({
      fullName: fullName.trim(),
      username: username.trim(),
      role: newRole,
      password,
      gradeSection: gradeSection.trim(),
    });
    setSubmitting(false);
    if (err) {
      setFormError(err);
      return;
    }
    setFullName('');
    setUsername('');
    setPassword('');
    setGradeSection(newRole === 'student' ? 'Grade 8 · Section A' : '');
    setShowCreate(false);
  };

  const handleReset = async (e: React.FormEvent, id: string) => {
    e.preventDefault();
    setResetError(null);
    const err = await onResetPassword(id, resetPasswordDraft);
    if (err) {
      setResetError(err);
      return;
    }
    setResetId(null);
    setResetPasswordDraft('');
  };

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 divide-x divide-[#DCE2EC] rounded-xl border border-[#DCE2EC] bg-white sm:grid-cols-4 dark:divide-[#1E2C45] dark:border-[#1E2C45] dark:bg-[#111B2E]">
        {[
          { label: isAm ? 'ጠቅላላ መለያዎች' : 'Total Accounts', value: String(accounts.length), detail: 'Active directory' },
          { label: isAm ? 'የሙከራ መለያዎች' : 'Sample Accounts', value: String(sampleCount), detail: sampleCount > 0 ? 'Ready to remove' : 'All cleared' },
          { label: isAm ? 'ተማሪዎች' : 'Students', value: String(studentCount), detail: 'Enrolled learners' },
          { label: isAm ? 'መምህራንና አስተዳዳሪ' : 'Teachers & Admins', value: String(staffCount), detail: envAdminActive ? 'Env passcode active' : 'Claimed admin login' },
        ].map((item, idx) => (
          <div
            key={item.label}
            className={`p-5 ${idx >= 2 ? 'border-t border-[#DCE2EC] sm:border-t-0 dark:border-[#1E2C45]' : ''}`}
          >
            <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">{item.label}</p>
            <p className="font-mono tabular-nums mt-1.5 text-2xl font-semibold text-[#0F3D6E] dark:text-white">
              {item.value}
            </p>
            <p className="mt-0.5 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">{item.detail}</p>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C6E85]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isAm ? 'መለያ ፈልግ...' : 'Search name or username...'}
              className="min-h-10 w-full rounded-lg border border-[#DCE2EC] bg-white pl-9 pr-3 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:outline-none dark:border-[#1E2C45] dark:bg-[#111B2E] dark:text-white"
            />
          </div>

          <div className="inline-flex items-center gap-1 overflow-x-auto rounded-lg bg-[#EEF1F6] p-1 dark:bg-[#142036]">
            {ROLE_FILTERS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoleFilter(r)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  roleFilter === r
                    ? 'bg-white text-[#0F3D6E] shadow-xs dark:bg-[#0E1729] dark:text-[#D4A853]'
                    : 'text-[#5C6E85] hover:text-[#0F3D6E] dark:text-[#8E9EB5] dark:hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {sampleCount > 0 && !confirmDeleteSamples && (
            <button
              type="button"
              onClick={() => setConfirmDeleteSamples(true)}
              className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#F5C2C2] bg-white px-3.5 py-2 text-xs font-medium text-[#B91C1C] transition-colors hover:bg-[#FDECEC] dark:border-[#7F2929] dark:bg-[#111B2E] dark:text-[#F87171] dark:hover:bg-[#361616]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Delete Sample Accounts ({sampleCount})
            </button>
          )}
          {sampleCount > 0 && confirmDeleteSamples && (
            <div className="flex items-center gap-2 rounded-lg border border-[#F5C2C2] bg-[#FDECEC] px-3 py-1.5 text-xs dark:border-[#7F2929] dark:bg-[#361616]">
              <span className="font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                Delete all {sampleCount} sample accounts?
              </span>
              <button
                type="button"
                onClick={async () => {
                  await onDeleteSampleAccounts();
                  setConfirmDeleteSamples(false);
                }}
                className="rounded bg-[#B91C1C] px-2.5 py-1 font-semibold text-white hover:bg-[#991B1B]"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmDeleteSamples(false)}
                className="rounded px-2 py-1 text-[#42546A] hover:underline dark:text-[#E6ECF5]"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setShowCreate((p) => !p);
              setFormError(null);
            }}
            className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0F3D6E] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#134B87] dark:bg-[#D4A853] dark:text-[#0B1220] dark:hover:bg-[#E0B96B]"
          >
            {showCreate ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {showCreate ? 'Close Form' : 'Create Account'}
          </button>
        </div>
      </div>

      {/* Create Account Form */}
      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="space-y-4 rounded-xl border border-[#DCE2EC] bg-white p-6 dark:border-[#1E2C45] dark:bg-[#111B2E]"
        >
          <h2 className="font-display text-lg font-semibold text-[#0F3D6E] dark:text-white">
            Create New School Account
          </h2>
          {formError && (
            <p role="alert" className="rounded-lg border border-[#F5C2C2] bg-[#FDECEC] px-3 py-2 text-xs font-medium text-[#B91C1C] dark:border-[#7F2929] dark:bg-[#361616] dark:text-[#FCA5A5]">
              {formError}
            </p>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="acc-name" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
                Full Name
              </label>
              <input
                id="acc-name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Samuel Teshome"
                className="mt-1 min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] px-3 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#24344F] dark:bg-[#0B1220] dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="acc-username" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
                Username / Student ID
              </label>
              <input
                id="acc-username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. SMR-2026-0901"
                className="font-mono mt-1 min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] px-3 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#24344F] dark:bg-[#0B1220] dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="acc-role" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
                Account Role
              </label>
              <select
                id="acc-role"
                value={newRole}
                onChange={(e) => {
                  const r = e.target.value as UserRole;
                  setNewRole(r);
                  setGradeSection(
                    r === 'student'
                      ? 'Grade 8 · Section A'
                      : r === 'teacher'
                        ? 'Mathematics Department'
                        : r === 'parent'
                          ? 'Parent / Guardian'
                          : 'School Administration'
                  );
                }}
                className="mt-1 min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] px-3 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#24344F] dark:bg-[#0B1220] dark:text-white"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="parent">Parent</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            <div>
              <label htmlFor="acc-section" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
                Grade / Department
              </label>
              <input
                id="acc-section"
                value={gradeSection}
                onChange={(e) => setGradeSection(e.target.value)}
                placeholder="e.g. Grade 8 · Section B"
                className="mt-1 min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] px-3 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#24344F] dark:bg-[#0B1220] dark:text-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="acc-password" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
                Initial Password (6+ characters, stored hashed on server)
              </label>
              <div className="relative mt-1">
                <input
                  id="acc-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Set a secure password for this account"
                  className="min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] pl-3 pr-10 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#24344F] dark:bg-[#0B1220] dark:text-white"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C6E85] hover:text-[#0F3D6E] dark:text-[#8E9EB5]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="min-h-10 rounded-lg border border-[#CBD3DF] px-4 text-xs font-medium text-[#42546A] hover:bg-[#F4F6F9] dark:border-[#24344F] dark:text-[#A8B6CC]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="min-h-10 rounded-lg bg-[#0F3D6E] px-5 text-xs font-semibold text-white hover:bg-[#134B87] disabled:opacity-60 dark:bg-[#D4A853] dark:text-[#0B1220]"
            >
              {submitting ? 'Creating...' : 'Create Account'}
            </button>
          </div>
        </form>
      )}

      {/* Accounts Directory Table */}
      <div className="overflow-x-auto rounded-xl border border-[#DCE2EC] bg-white dark:border-[#1E2C45] dark:bg-[#111B2E]">
        {loading ? (
          <div className="p-8 text-center text-sm text-[#5C6E85] dark:text-[#8E9EB5]">
            Loading account directory...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#5C6E85] dark:text-[#8E9EB5]">
            No accounts match your filter. Use Create Account to add students, teachers, or parents.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#DCE2EC] bg-[#F8F9FB] text-xs font-medium text-[#5C6E85] dark:border-[#1E2C45] dark:bg-[#0E1729] dark:text-[#8E9EB5]">
              <tr>
                <th className="px-5 py-3">Account</th>
                <th className="px-4 py-3">Username</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE2EC] dark:divide-[#1E2C45]">
              {filtered.map((acc) => {
                const isSelf = acc.id === currentUserId;
                return (
                  <tr key={acc.id} className="transition-colors hover:bg-[#F8F9FB] dark:hover:bg-[#16243D]/50">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[#0F3D6E] dark:text-white">{acc.fullName}</p>
                      <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                        {acc.gradeSection ?? 'School Member'}
                      </p>
                    </td>
                    <td className="font-mono whitespace-nowrap px-4 py-3.5 text-xs text-[#42546A] dark:text-[#B4C1D6]">
                      {acc.username}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs font-medium capitalize text-[#0F3D6E] dark:text-[#D4A853]">
                      {acc.role}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      {acc.isSample ? 'Sample' : 'Created'}
                    </td>
                    <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      {acc.createdAt}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      {resetId === acc.id ? (
                        <form
                          onSubmit={(e) => handleReset(e, acc.id)}
                          className="inline-flex items-center gap-1.5"
                        >
                          <input
                            type="password"
                            minLength={6}
                            required
                            value={resetPasswordDraft}
                            onChange={(e) => setResetPasswordDraft(e.target.value)}
                            placeholder="New 6+ char"
                            className="w-28 rounded border border-[#CBD3DF] bg-white px-2 py-1 text-xs text-[#0F1E33] dark:border-[#24344F] dark:bg-[#0B1220] dark:text-white"
                          />
                          <button
                            type="submit"
                            className="rounded bg-[#0F3D6E] px-2 py-1 text-xs font-medium text-white dark:bg-[#D4A853] dark:text-[#0B1220]"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setResetId(null);
                              setResetPasswordDraft('');
                              setResetError(null);
                            }}
                            className="text-xs text-[#5C6E85] hover:underline"
                          >
                            Cancel
                          </button>
                        </form>
                      ) : confirmDeleteId === acc.id ? (
                        <div className="inline-flex items-center gap-2 text-xs">
                          <span className="text-[#B91C1C] dark:text-[#FCA5A5]">Remove?</span>
                          <button
                            type="button"
                            onClick={async () => {
                              await onDeleteAccount(acc.id);
                              setConfirmDeleteId(null);
                            }}
                            className="rounded bg-[#B91C1C] px-2 py-1 font-medium text-white"
                          >
                            Yes
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-[#5C6E85] hover:underline"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-3 text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              setResetId(acc.id);
                              setResetPasswordDraft('');
                              setResetError(null);
                            }}
                            className="inline-flex items-center gap-1 font-medium text-[#0B63B8] hover:underline dark:text-[#D4A853]"
                          >
                            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                            Reset password
                          </button>
                          {!isSelf && (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(acc.id)}
                              className="inline-flex items-center gap-1 font-medium text-[#B91C1C] hover:underline dark:text-[#F87171]"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Delete
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        {resetError && (
          <p role="alert" className="border-t border-[#F5C2C2] bg-[#FDECEC] px-5 py-2 text-xs font-medium text-[#B91C1C] dark:border-[#7F2929] dark:bg-[#361616] dark:text-[#FCA5A5]">
            {resetError}
          </p>
        )}
      </div>
    </div>
  );
}
