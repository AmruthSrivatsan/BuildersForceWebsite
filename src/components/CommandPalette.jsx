import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { GLOBAL } from '../data/content';

const COMMANDS = [
  { group: 'Navigate', label: 'Home', hint: 'Overview & philosophy', path: '/' },
  { group: 'What We Do', label: '01 · Discover Phase', hint: 'ROI, prototyping & governance', path: '/discover' },
  { group: 'What We Do', label: '02 · Build Phase', hint: 'Fine-tuning, agents & inference', path: '/build' },
  { group: 'What We Do', label: '03 · Operate Phase', hint: 'Evaluation, observability & LLMOps', path: '/operate' },
  { group: 'Navigate', label: 'Accelerators', hint: 'StudyEdge, LegalEdge, MedicalEdge', path: '/accelerators' },
  { group: 'Navigate', label: 'Case Studies', hint: 'CBI ABHAY & Lease Intelligence', path: '/case-studies' },
  { group: 'Navigate', label: 'What We Think', hint: 'Engineering insights', path: '/what-we-think' },
  { group: 'Navigate', label: 'Who We Are', hint: 'Leadership & builders', path: '/who-we-are' },
  { group: 'Navigate', label: 'Contact', hint: 'Start a conversation', path: '/contact' },
  { group: 'Quick Actions', label: `Copy ${GLOBAL.email}`, hint: 'Copy direct email to clipboard', action: 'copy-email' },
];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const filtered = COMMANDS.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.label.toLowerCase().includes(q) ||
      item.hint.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setCopied(false);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const execute = (item) => {
    if (!item) return;
    if (item.action === 'copy-email') {
      navigator.clipboard?.writeText(GLOBAL.email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        onClose();
      }, 750);
      return;
    }
    navigate(item.path);
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  if (!open) return null;

  return (
    <div className="cmdk-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Quick navigation">
      <div className="cmdk-modal" onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <div className="cmdk-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            placeholder="Jump to a page, phase, or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search navigation commands"
          />
          <kbd className="cmdk-kbd">ESC</kbd>
        </div>

        <div className="cmdk-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmdk-empty">No matching destinations.</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`cmdk-item ${idx === activeIndex ? 'is-selected' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => execute(item)}
              >
                <div className="cmdk-item-main">
                  <span className="cmdk-item-label">
                    {item.action === 'copy-email' && copied ? 'Copied to clipboard!' : item.label}
                  </span>
                  <span className="cmdk-item-hint">{item.hint}</span>
                </div>
                <span className="cmdk-item-group">{item.group}</span>
              </button>
            ))
          )}
        </div>

        <div className="cmdk-footer">
          <span>↑↓ Navigate</span>
          <span>↵ Select</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}
