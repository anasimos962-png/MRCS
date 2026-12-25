import { useMemo, useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { CalendarCategory, CalendarEvent, CalendarTerm, Language, UserRole } from '../types/portal';

interface CalendarViewProps {
  role: UserRole;
  language: Language;
  events: CalendarEvent[];
  onAddEvent: (event: Omit<CalendarEvent, 'id'>) => void;
}

const TERMS: Array<'All' | CalendarTerm> = ['All', 'Semester 1', 'Semester 2', 'Summer'];
const CATEGORIES: Array<'All' | CalendarCategory> = ['All', 'Academic', 'Exam', 'Holiday', 'School Life'];

export function CalendarView({ role, language, events, onAddEvent }: CalendarViewProps) {
  const isAm = language === 'am';
  const [term, setTerm] = useState<'All' | CalendarTerm>('All');
  const [category, setCategory] = useState<'All' | CalendarCategory>('All');
  const [showAdd, setShowAdd] = useState(false);

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2027-02-20');
  const [newTerm, setNewTerm] = useState<CalendarTerm>('Semester 2');
  const [newCategory, setNewCategory] = useState<CalendarCategory>('Academic');
  const [location, setLocation] = useState('Main Campus');
  const [description, setDescription] = useState('');

  const filtered = useMemo(() => {
    return [...events]
      .filter((ev) => (term === 'All' || ev.term === term) && (category === 'All' || ev.category === category))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [events, term, category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddEvent({
      title: title.trim(),
      titleAm: title.trim(),
      date,
      term: newTerm,
      category: newCategory,
      location: location.trim() || 'Main Campus',
      description: description.trim() || 'Scheduled school activity.',
    });
    setTitle('');
    setDescription('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#EEF1F6] p-1 dark:bg-[#142036]">
            {TERMS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTerm(t)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  term === t
                    ? 'bg-white text-[#102A43] shadow-xs dark:bg-[#0E1729] dark:text-[#D4A853]'
                    : 'text-[#5C6E85] hover:text-[#102A43] dark:text-[#8E9EB5] dark:hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as 'All' | CalendarCategory)}
            aria-label="Filter by category"
            className="min-h-9 rounded-lg border border-[#E2E6EE] bg-white px-3 text-xs font-medium text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#1E2C45] dark:bg-[#111B2E] dark:text-white"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Categories' : c}
              </option>
            ))}
          </select>
        </div>

        {role === 'teacher' && (
          <button
            type="button"
            onClick={() => setShowAdd((prev) => !prev)}
            className="inline-flex min-h-10 items-center gap-1.5 self-start whitespace-nowrap rounded-lg bg-[#102A43] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D3C5B] lg:self-auto dark:bg-[#D4A853] dark:text-[#0B1220] dark:hover:bg-[#E0B96B]"
          >
            {showAdd ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {showAdd ? 'Cancel' : 'Add Calendar Event'}
          </button>
        )}
      </div>

      {showAdd && role === 'teacher' && (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 rounded-xl border border-[#E2E6EE] bg-white p-5 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#1E2C45] dark:bg-[#111B2E]"
        >
          <div className="sm:col-span-2">
            <label htmlFor="ev-title" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
              Event Title
            </label>
            <input
              id="ev-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Grade 8 Chemistry Lab Practical"
              className="mt-1 w-full rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="ev-date" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
              Date
            </label>
            <input
              id="ev-date"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="font-mono mt-1 w-full rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="ev-term" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
              Academic Term
            </label>
            <select
              id="ev-term"
              value={newTerm}
              onChange={(e) => setNewTerm(e.target.value as CalendarTerm)}
              className="mt-1 w-full rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white"
            >
              <option value="Semester 1">Semester 1</option>
              <option value="Semester 2">Semester 2</option>
              <option value="Summer">Summer</option>
            </select>
          </div>
          <div>
            <label htmlFor="ev-cat" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
              Category
            </label>
            <select
              id="ev-cat"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as CalendarCategory)}
              className="mt-1 w-full rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white"
            >
              <option value="Academic">Academic</option>
              <option value="Exam">Exam</option>
              <option value="Holiday">Holiday</option>
              <option value="School Life">School Life</option>
            </select>
          </div>
          <div>
            <label htmlFor="ev-loc" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
              Location
            </label>
            <input
              id="ev-loc"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ev-desc" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
              Details
            </label>
            <div className="mt-1 flex gap-2">
              <input
                id="ev-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief agenda or reminder..."
                className="flex-1 rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white"
              />
              <button
                type="submit"
                className="whitespace-nowrap rounded-lg bg-[#102A43] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D3C5B] dark:bg-[#D4A853] dark:text-[#0B1220]"
              >
                Save
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Chronological Event Schedule */}
      <div className="divide-y divide-[#E2E6EE] overflow-hidden rounded-xl border border-[#E2E6EE] bg-white dark:divide-[#1E2C45] dark:border-[#1E2C45] dark:bg-[#111B2E]">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#5C6E85] dark:text-[#8E9EB5]">
            No calendar events match the selected term and category.
          </div>
        ) : (
          filtered.map((ev) => {
            const catColor =
              ev.category === 'Exam'
                ? 'text-[#B91C1C] dark:text-[#F87171]'
                : ev.category === 'Holiday'
                  ? 'text-[#15803D] dark:text-[#4ADE80]'
                  : ev.category === 'School Life'
                    ? 'text-[#93681C] dark:text-[#D4A853]'
                    : 'text-[#0369A1] dark:text-[#38BDF8]';

            return (
              <div
                key={ev.id}
                className="flex flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-start"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
                  <div className="w-36 shrink-0">
                    <time className="font-mono tabular-nums block text-sm font-semibold text-[#102A43] dark:text-white">
                      {ev.date}
                    </time>
                    {ev.endDate && (
                      <span className="font-mono tabular-nums text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                        to {ev.endDate}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      <span className={`font-medium ${catColor}`}>{ev.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{ev.term}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{ev.location}</span>
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-[#102A43] dark:text-white">
                      {isAm ? ev.titleAm : ev.title}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#5C6E85] dark:text-[#98A8C0]">
                      {ev.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
