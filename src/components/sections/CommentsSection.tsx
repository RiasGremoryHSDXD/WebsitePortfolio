'use client';

import React, { useState, useEffect } from 'react';
import { Timestamp } from 'firebase/firestore';
import { subscribeToComments, addComment, Comment } from '@/lib/comments';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';

export function CommentsSection() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Fetch comments in real-time
  useEffect(() => {
    const unsubscribe = subscribeToComments(
      (commentsData) => {
        setComments(commentsData);
      },
      (err) => {
        console.error('Error fetching comments: ', err);
        if (err.message.includes('permission-denied')) {
          setError('Database permissions need to be updated to allow reading comments.');
        }
      }
    );

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    if (name.length > 60) {
      setError('Name must be less than 60 characters.');
      return;
    }

    if (content.length > 500) {
      setError('Comment must be less than 500 characters.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await addComment(name, content);
      setName('');
      setContent('');
    } catch (err: unknown) {
      console.error('Error adding comment: ', err);
      if (err instanceof Error && err.message.includes('permission-denied')) {
        setError('Database permissions need to be updated to allow writing comments.');
      } else {
        setError('Failed to post comment. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (timestamp: Timestamp | null) => {
    if (!timestamp) return 'Just now';
    const date = timestamp.toDate();
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <section id="comments" className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-16">
      <MotionReveal>
        <div className="mb-10">
          <p className="section-label">Guestbook</p>
          <h2 className="section-title">Leave a Comment</h2>
          <p className="text-foreground-muted mt-2 text-sm md:text-base leading-relaxed">
            Questions, feedback, or just want to say hi? Drop a message below.
          </p>
        </div>
      </MotionReveal>

      <MotionReveal delay={0.05}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {/* Comment Form */}
          <div className="md:col-span-5">
            <SpotlightCard className="rounded-2xl p-5 sm:p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-xs">
                    {error}
                  </div>
                )}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono font-semibold text-foreground-muted uppercase tracking-wider mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                    suppressHydrationWarning
                    className="w-full bg-background/80 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-2">
                    <label
                      htmlFor="content"
                      className="block text-xs font-mono font-semibold text-foreground-muted uppercase tracking-wider"
                    >
                      Comment
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        suppressHydrationWarning
                        onClick={() => setContent('Just saying hi! 👋 Great portfolio.')}
                        className="text-[10px] px-2.5 py-1 rounded-full border border-border bg-surface-2 text-foreground-muted hover:text-primary hover:border-primary transition-colors cursor-pointer"
                      >
                        Say Hi
                      </button>
                      <button
                        type="button"
                        suppressHydrationWarning
                        onClick={() =>
                          setContent('Hi James, are you available for freelance or internship opportunities?')
                        }
                        className="text-[10px] px-2.5 py-1 rounded-full border border-border bg-surface-2 text-foreground-muted hover:text-primary hover:border-primary transition-colors cursor-pointer"
                      >
                        Job Inquiry
                      </button>
                      <button
                        type="button"
                        suppressHydrationWarning
                        onClick={() => setContent('I have a quick question about one of your projects: ')}
                        className="text-[10px] px-2.5 py-1 rounded-full border border-border bg-surface-2 text-foreground-muted hover:text-primary hover:border-primary transition-colors cursor-pointer"
                      >
                        Question
                      </button>
                    </div>
                  </div>
                  <textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="What's on your mind?"
                    required
                    rows={4}
                    suppressHydrationWarning
                    className="w-full bg-background/80 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder-slate-500 focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  suppressHydrationWarning
                  disabled={isSubmitting || !name.trim() || !content.trim()}
                  className="w-full btn-primary py-2.5 flex justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Posting...' : 'Post Comment'}
                </button>
              </form>
            </SpotlightCard>
          </div>

          {/* Comments List */}
          <div className="md:col-span-7">
            <div className="space-y-4 sm:space-y-5">
              {comments.length === 0 ? (
                <div className="text-center py-12 px-4 border border-dashed border-border-bright rounded-2xl text-foreground-muted text-sm surface-card">
                  No comments yet. Be the first to start the conversation!
                </div>
              ) : (
                comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="surface-card rounded-2xl p-5 hover:border-border-bright transition-colors"
                  >
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <h4 className="font-display font-semibold text-foreground text-sm">
                        {comment.name}
                      </h4>
                      <span className="text-xs font-mono text-foreground-muted">
                        {formatDate(comment.createdAt)}
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap break-words">
                      {comment.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
