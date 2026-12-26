import React, { useEffect, useState } from 'react';
import { MessageSquareHeart, Send, ThumbsUp } from 'lucide-react';
import type { UiStrings } from '../data/localization';
import type { FeedbackCategory, ParentFeedbackItem } from '../types';

interface ParentFeedbackSectionProps {
  t: UiStrings;
}

const HELPFUL_STORAGE_KEY = 'kidol_helpful_feedback_ids_v1';
const FEEDBACK_CACHE_KEY = 'kidol_parent_feedback_cache_v1';

function loadCachedFeedback(): ParentFeedbackItem[] {
  try {
    const raw = window.localStorage.getItem(FEEDBACK_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter(
          (x): x is ParentFeedbackItem =>
            Boolean(x) &&
            typeof x.id === 'string' &&
            typeof x.parentName === 'string' &&
            typeof x.comment === 'string'
        )
      : [];
  } catch {
    return [];
  }
}

function saveCachedFeedback(items: ParentFeedbackItem[]): void {
  try {
    window.localStorage.setItem(FEEDBACK_CACHE_KEY, JSON.stringify(items.slice(0, 100)));
  } catch {
    // ignore storage errors
  }
}

function loadHelpfulIds(): string[] {
  try {
    const raw = window.localStorage.getItem(HELPFUL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveHelpfulIds(ids: string[]): void {
  try {
    window.localStorage.setItem(HELPFUL_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

function formatRelativeDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

export const ParentFeedbackSection: React.FC<ParentFeedbackSectionProps> = ({ t }) => {
  const [items, setItems] = useState<ParentFeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCat, setFilterCat] = useState<'all' | FeedbackCategory>('all');
  const [parentName, setParentName] = useState('');
  const [category, setCategory] = useState<FeedbackCategory>('idea');
  const [level, setLevel] = useState<'all' | 'beginner' | 'advanced' | 'master'>('all');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<string[]>(() => loadHelpfulIds());

  const [serverAvailable, setServerAvailable] = useState(true);

  useEffect(() => {
    let active = true;
    const cached = loadCachedFeedback();
    if (cached.length > 0) {
      setItems(cached);
    }
    fetch('/api/feedback')
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        return res.ok && ct.includes('application/json')
          ? res.json()
          : Promise.reject(new Error('load failed'));
      })
      .then((data: { items?: ParentFeedbackItem[] }) => {
        if (active && Array.isArray(data.items)) {
          setServerAvailable(true);
          setItems(data.items);
          saveCachedFeedback(data.items);
        }
      })
      .catch(() => {
        if (active) setServerAvailable(false);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const trimmedName = parentName.trim();
    const trimmedComment = comment.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }
    if (trimmedComment.length < 5) {
      setErrorMsg('Please write a short comment (at least 5 characters).');
      return;
    }

    const saveLocallyFallback = () => {
      const localItem: ParentFeedbackItem = {
        id:
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `local-${Date.now()}`,
        parentName: trimmedName,
        category,
        level,
        comment: trimmedComment,
        helpfulCount: 0,
        createdAt: new Date().toISOString(),
      };
      setItems((prev) => {
        const next = [localItem, ...prev];
        saveCachedFeedback(next);
        return next;
      });
      setServerAvailable(false);
      setParentName('');
      setComment('');
      setSuccessMsg(t.feedbackLocalSavedMsg);
    };

    setSubmitting(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parentName: trimmedName,
          category,
          level,
          comment: trimmedComment,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        saveLocallyFallback();
        return;
      }
      const data = (await res.json()) as {
        error?: string;
        item?: ParentFeedbackItem;
        items?: ParentFeedbackItem[];
      };
      if (!res.ok) {
        if (res.status === 404 || res.status === 405 || res.status === 501) {
          saveLocallyFallback();
          return;
        }
        setErrorMsg(data.error || 'Could not post feedback right now.');
        return;
      }
      setServerAvailable(true);
      if (Array.isArray(data.items)) {
        setItems(data.items);
        saveCachedFeedback(data.items);
      } else if (data.item) {
        setItems((prev) => {
          const next = [data.item!, ...prev];
          saveCachedFeedback(next);
          return next;
        });
      }
      setParentName('');
      setComment('');
      setSuccessMsg(t.feedbackSuccessMsg);
    } catch {
      saveLocallyFallback();
    } finally {
      setSubmitting(false);
    }
  };

  const handleHelpful = async (id: string) => {
    if (likedIds.includes(id)) return;
    const nextLiked = [...likedIds, id];
    setLikedIds(nextLiked);
    saveHelpfulIds(nextLiked);

    setItems((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, helpfulCount: (item.helpfulCount || 0) + 1 } : item
      );
      saveCachedFeedback(next);
      return next;
    });

    if (!serverAvailable) return;
    try {
      const res = await fetch(`/api/feedback/${encodeURIComponent(id)}/helpful`, {
        method: 'POST',
      });
      if (res.ok) {
        const data = (await res.json()) as { item?: ParentFeedbackItem };
        if (data.item) {
          setItems((prev) => {
            const next = prev.map((it) => (it.id === id ? data.item! : it));
            saveCachedFeedback(next);
            return next;
          });
        }
      }
    } catch {
      // keep optimistic update
    }
  };

  const categoryLabel = (cat: FeedbackCategory): string => {
    switch (cat) {
      case 'idea':
        return t.feedbackCatIdea;
      case 'content':
        return t.feedbackCatContent;
      case 'issue':
        return t.feedbackCatIssue;
      case 'praise':
        return t.feedbackCatPraise;
    }
  };

  const categoryBadgeClass = (cat: FeedbackCategory): string => {
    switch (cat) {
      case 'idea':
        return 'bg-[#E8F1FF] text-[#103470]';
      case 'content':
        return 'bg-[#F0EDFF] text-[#2D1B73]';
      case 'issue':
        return 'bg-[#FFEAE5] text-[#6B1B12]';
      case 'praise':
        return 'bg-[#E5F6EF] text-[#0A4733]';
    }
  };

  const levelBadgeLabel = (lvl: ParentFeedbackItem['level']): string => {
    switch (lvl) {
      case 'beginner':
        return 'Beginner';
      case 'advanced':
        return 'Advanced';
      case 'master':
        return 'Master';
      default:
        return t.feedbackLevelAll;
    }
  };

  const filteredItems =
    filterCat === 'all' ? items : items.filter((item) => item.category === filterCat);

  const filterTabs: { id: 'all' | FeedbackCategory; label: string }[] = [
    { id: 'all', label: t.feedbackCatAll },
    { id: 'idea', label: t.feedbackCatIdea },
    { id: 'content', label: t.feedbackCatContent },
    { id: 'praise', label: t.feedbackCatPraise },
    { id: 'issue', label: t.feedbackCatIssue },
  ];

  return (
    <section
      id="parent-feedback"
      className="bg-[#FFFBF5] border-t border-[#E6DAC8] py-12 md:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#147A58]">
            <MessageSquareHeart className="w-4 h-4" aria-hidden="true" />
            <span>KidOL Community</span>
          </div>
          <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.2rem)] text-[#242124] m-0">
            {t.feedbackHeading}
          </h2>
          <p className="text-[#534C52] m-0">{t.feedbackSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Post Feedback Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 bg-white border border-[#E6DAC8] rounded-[28px] p-6 shadow-[0_6px_22px_rgba(36,33,36,0.05)] space-y-4"
          >
            <div>
              <label
                htmlFor="fb-parent-name"
                className="block text-xs font-extrabold text-[#534C52] mb-1.5"
              >
                {t.feedbackNameLabel}
              </label>
              <input
                id="fb-parent-name"
                type="text"
                maxLength={60}
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder={t.feedbackNamePlaceholder}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-[#E6DAC8] bg-[#FFFBF5] text-sm font-semibold text-[#242124] focus:outline-none focus:border-[#265EC4]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="fb-category"
                  className="block text-xs font-extrabold text-[#534C52] mb-1.5"
                >
                  {t.feedbackCategoryLabel}
                </label>
                <select
                  id="fb-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[#E6DAC8] bg-[#FFFBF5] text-sm font-semibold text-[#242124] focus:outline-none focus:border-[#265EC4]"
                >
                  <option value="idea">{t.feedbackCatIdea}</option>
                  <option value="praise">{t.feedbackCatPraise}</option>
                  <option value="content">{t.feedbackCatContent}</option>
                  <option value="issue">{t.feedbackCatIssue}</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="fb-level"
                  className="block text-xs font-extrabold text-[#534C52] mb-1.5"
                >
                  {t.feedbackLevelLabel}
                </label>
                <select
                  id="fb-level"
                  value={level}
                  onChange={(e) =>
                    setLevel(e.target.value as 'all' | 'beginner' | 'advanced' | 'master')
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[#E6DAC8] bg-[#FFFBF5] text-sm font-semibold text-[#242124] focus:outline-none focus:border-[#265EC4]"
                >
                  <option value="all">{t.feedbackLevelAll}</option>
                  <option value="beginner">Beginner</option>
                  <option value="advanced">Advanced</option>
                  <option value="master">Master</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="fb-comment"
                className="block text-xs font-extrabold text-[#534C52] mb-1.5"
              >
                {t.feedbackCommentLabel}
              </label>
              <textarea
                id="fb-comment"
                rows={4}
                maxLength={600}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.feedbackCommentPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E6DAC8] bg-[#FFFBF5] text-sm font-semibold text-[#242124] resize-y focus:outline-none focus:border-[#265EC4]"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-bold text-[#C63F2C] bg-[#FFEAE5] rounded-xl px-3 py-2 m-0">
                {errorMsg}
              </p>
            )}
            {successMsg && (
              <p className="text-xs font-bold text-[#0A4733] bg-[#E5F6EF] rounded-xl px-3 py-2 m-0">
                {successMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-press w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#147A58] text-white font-extrabold text-sm shadow-[0_3px_0_#0E5C42] cursor-pointer disabled:opacity-60 hover:brightness-105"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {submitting ? t.feedbackSubmittingBtn : t.feedbackSubmitBtn}
            </button>
            <p className="text-[11px] font-semibold text-[#6B6369] leading-snug m-0 text-center">
              {t.feedbackStorageNote}
            </p>
          </form>

          {/* Public Comments Feed */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {filterTabs.map((tab) => {
                const active = filterCat === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilterCat(tab.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#242124] text-white border-[#242124]'
                        : 'bg-white text-[#534C52] border-[#E6DAC8] hover:border-[#CBBBA4]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {loading ? (
              <div className="bg-white border border-[#E6DAC8] rounded-[24px] p-8 text-center text-sm text-[#6B6369]">
                Loading...
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="bg-white border-2 border-dashed border-[#CBBBA4] rounded-[26px] p-8 text-center space-y-2">
                <MessageSquareHeart className="w-8 h-8 mx-auto text-[#147A58]" aria-hidden="true" />
                <h3 className="font-display font-bold text-lg text-[#242124] m-0">
                  {t.feedbackEmptyTitle}
                </h3>
                <p className="text-sm text-[#534C52] m-0">{t.feedbackEmptyBody}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredItems.map((item) => {
                  const liked = likedIds.includes(item.id);
                  return (
                    <article
                      key={item.id}
                      className="bg-white border border-[#E6DAC8] rounded-[22px] p-5 space-y-2.5 shadow-[0_2px_10px_rgba(36,33,36,0.03)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-sm text-[#242124]">
                            {item.parentName}
                          </span>
                          <span
                            className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg ${categoryBadgeClass(
                              item.category
                            )}`}
                          >
                            {categoryLabel(item.category)}
                          </span>
                          <span className="text-[11px] font-bold text-[#6B6369]">
                            {levelBadgeLabel(item.level)}
                          </span>
                        </div>
                        <span className="text-xs text-[#6B6369]">
                          {formatRelativeDate(item.createdAt)}
                        </span>
                      </div>

                      <p className="text-sm text-[#242124] leading-relaxed m-0 whitespace-pre-wrap">
                        {item.comment}
                      </p>

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => handleHelpful(item.id)}
                          disabled={liked}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-bold transition-colors ${
                            liked
                              ? 'bg-[#E5F6EF] border-[#9AD9BE] text-[#0A4733] cursor-default'
                              : 'bg-[#FFFBF5] border-[#E6DAC8] text-[#534C52] hover:border-[#147A58] hover:text-[#147A58] cursor-pointer'
                          }`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                          {t.feedbackHelpfulBtn} ({item.helpfulCount || 0})
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
