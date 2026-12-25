import { useMemo, useState } from 'react';
import { Check, Pin, Plus, Search, X } from 'lucide-react';
import type { Announcement, AnnouncementCategory, Language, UserRole } from '../types/portal';

interface AnnouncementsViewProps {
  role: UserRole;
  language: Language;
  announcements: Announcement[];
  readIds: string[];
  onMarkRead: (id: string) => void;
  onAddAnnouncement: (ann: Omit<Announcement, 'id' | 'date'>) => void;
}

const CATEGORIES: Array<'All' | AnnouncementCategory> = ['All', 'Academic', 'Exams', 'Notice', 'Events'];

export function AnnouncementsView({
  role,
  language,
  announcements,
  readIds,
  onMarkRead,
  onAddAnnouncement,
}: AnnouncementsViewProps) {
  const isAm = language === 'am';
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | AnnouncementCategory>('All');
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [newCategory, setNewCategory] = useState<AnnouncementCategory>('Academic');
  const [pinned, setPinned] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...announcements]
      .filter((a) => {
        const matchCat = category === 'All' || a.category === category;
        const matchQ =
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.body.toLowerCase().includes(q) ||
          a.author.toLowerCase().includes(q);
        return matchCat && matchQ;
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date));
  }, [announcements, category, search]);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onAddAnnouncement({
      title: title.trim(),
      titleAm: title.trim(),
      body: body.trim(),
      bodyAm: body.trim(),
      author: 'Mr. Tewodros Alemayehu',
      category: newCategory,
      pinned,
    });
    setTitle('');
    setBody('');
    setPinned(false);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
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
              placeholder={isAm ? 'ማስታወቂያ ፈልግ...' : 'Search bulletins...'}
              className="min-h-10 w-full rounded-lg border border-[#E2E6EE] bg-white pl-9 pr-3 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#1E2C45] dark:bg-[#111B2E] dark:text-white"
            />
          </div>

          <div className="inline-flex items-center gap-1 rounded-lg bg-[#EEF1F6] p-1 dark:bg-[#142036]">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  category === c
                    ? 'bg-white text-[#102A43] shadow-xs dark:bg-[#0E1729] dark:text-[#D4A853]'
                    : 'text-[#5C6E85] hover:text-[#102A43] dark:text-[#8E9EB5] dark:hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {role === 'teacher' && (
          <button
            type="button"
            onClick={() => setShowForm((p) => !p)}
            className="inline-flex min-h-10 items-center gap-1.5 self-start whitespace-nowrap rounded-lg bg-[#102A43] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D3C5B] md:self-auto dark:bg-[#D4A853] dark:text-[#0B1220]"
          >
            {showForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {showForm ? 'Cancel' : 'Publish Notice'}
          </button>
        )}
      </div>

      {showForm && role === 'teacher' && (
        <form
          onSubmit={handlePublish}
          className="space-y-4 rounded-xl border border-[#E2E6EE] bg-white p-5 dark:border-[#1E2C45] dark:bg-[#111B2E]"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="ann-title" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
                Headline
              </label>
              <input
                id="ann-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Friday Afternoon Lab Safety Briefing"
                className="mt-1 w-full rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="ann-cat" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
                Category
              </label>
              <select
                id="ann-cat"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as AnnouncementCategory)}
                className="mt-1 w-full rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white"
              >
                <option value="Academic">Academic</option>
                <option value="Exams">Exams</option>
                <option value="Notice">Notice</option>
                <option value="Events">Events</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="ann-body" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
              Announcement Text
            </label>
            <textarea
              id="ann-body"
              rows={3}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write clear instructions for students and guardians..."
              className="mt-1 w-full rounded-lg border border-[#E2E6EE] bg-white p-3 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white"
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
              <input
                type="checkbox"
                checked={pinned}
                onChange={(e) => setPinned(e.target.checked)}
                className="h-4 w-4 rounded border-[#CBD3DF]"
              />
              Pin notice to overview
            </label>
            <button
              type="submit"
              className="rounded-lg bg-[#102A43] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D3C5B] dark:bg-[#D4A853] dark:text-[#0B1220]"
            >
              Publish
            </button>
          </div>
        </form>
      )}

      <div className="divide-y divide-[#E2E6EE] overflow-hidden rounded-xl border border-[#E2E6EE] bg-white dark:divide-[#1E2C45] dark:border-[#1E2C45] dark:bg-[#111B2E]">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#5C6E85] dark:text-[#8E9EB5]">
            No announcements match your filter.
          </div>
        ) : (
          filtered.map((ann) => {
            const isRead = readIds.includes(ann.id);
            return (
              <article key={ann.id} className="p-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <p className="flex flex-wrap items-center gap-2 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                    {ann.pinned && (
                      <span className="inline-flex items-center gap-1 font-medium text-[#93681C] dark:text-[#D4A853]">
                        <Pin className="h-3 w-3" aria-hidden="true" />
                        Pinned
                      </span>
                    )}
                    {ann.pinned && <span aria-hidden="true">·</span>}
                    <span className="font-mono tabular-nums">{ann.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ann.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ann.author}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onMarkRead(ann.id)}
                    className={`inline-flex shrink-0 items-center gap-1 self-start whitespace-nowrap text-xs font-medium sm:self-auto ${
                      isRead
                        ? 'text-[#5C6E85] dark:text-[#8E9EB5]'
                        : 'text-[#102A43] underline underline-offset-4 dark:text-[#D4A853]'
                    }`}
                  >
                    {isRead && <Check className="h-3.5 w-3.5 text-[#15803D] dark:text-[#4ADE80]" aria-hidden="true" />}
                    {isRead ? 'Acknowledged' : 'Mark as read'}
                  </button>
                </div>
                <h3 className="font-display mt-2 text-xl font-semibold text-[#102A43] dark:text-white">
                  {isAm ? ann.titleAm : ann.title}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#42546A] dark:text-[#B4C1D6]">
                  {isAm ? ann.bodyAm : ann.body}
                </p>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
