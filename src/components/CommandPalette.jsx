import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  Moon,
  Phone,
  Search,
  Sun,
} from 'lucide-react';
import { NAV_LINKS, PROFILE, PROJECTS } from '../data/portfolio';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onCopy,
  onSelectProject,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);
  const itemRefs = useRef(new Map());

  const commands = useMemo(() => {
    const navigate = NAV_LINKS.map((link) => ({
      id: `nav-${link.id}`,
      group: 'Navigation',
      label: `Go to ${link.label}`,
      hint: link.href,
      icon: ArrowRight,
      keywords: `navigate scroll section ${link.label} ${link.id}`,
      action: () => {
        const el = document.getElementById(link.id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projectItems = PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      label: `Inspect ${project.title}`,
      hint: project.subtitle,
      icon: Layers,
      keywords: `project architecture drawer case study ${project.title} ${project.stack.join(' ')}`,
      action: () => onSelectProject(project),
    }));

    const actions = [
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        icon: Mail,
        keywords: 'copy email mail contact pathakarsan',
        action: () => onCopy(PROFILE.email, 'Email copied to clipboard'),
      },
      {
        id: 'copy-phone',
        group: 'Quick Actions',
        label: 'Copy Phone Number',
        hint: PROFILE.phone,
        icon: Phone,
        keywords: 'copy phone call mobile contact',
        action: () => onCopy(PROFILE.phone, 'Phone number copied to clipboard'),
      },
      {
        id: 'toggle-theme',
        group: 'Quick Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        keywords: 'theme dark light toggle appearance color',
        action: onToggleTheme,
      },
      {
        id: 'download-resume',
        group: 'Quick Actions',
        label: 'Download Resume (PDF)',
        hint: PROFILE.resumeUrl,
        icon: Download,
        keywords: 'resume cv pdf download',
        action: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumeUrl;
          a.download = 'Arsan_Pathak_Resume.pdf';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        },
      },
    ];

    const links = [
      {
        id: 'link-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        hint: 'github.com/ar-pathak',
        icon: Github,
        keywords: 'github code repo profile',
        action: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'link-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com/in/pathakarsan',
        icon: Linkedin,
        keywords: 'linkedin social profile career',
        action: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'copy-github',
        group: 'Links',
        label: 'Copy GitHub URL',
        hint: PROFILE.github,
        icon: Copy,
        keywords: 'copy github url link',
        action: () => onCopy(PROFILE.github, 'GitHub URL copied to clipboard'),
      },
    ];

    return [...navigate, ...projectItems, ...actions, ...links];
  }, [theme, onCopy, onToggleTheme, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return undefined;
    }

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
      const prev = previousFocusRef.current;
      if (prev && typeof prev.focus === 'function') {
        prev.focus();
      }
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Keep active keyboard-selected option visible inside scroll container
  useEffect(() => {
    if (!open) return;
    const activeCmd = filtered[activeIndex];
    if (!activeCmd) return;
    const node = itemRefs.current.get(activeCmd.id);
    if (node && typeof node.scrollIntoView === 'function') {
      node.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, filtered, open]);

  // Execute synchronously inside click/Enter handler to avoid pop-up blockers
  const execute = (cmd) => {
    cmd.action();
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }

    if (e.key === 'Tab' && panelRef.current) {
      const focusable = Array.from(
        panelRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (!focusable.length) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!panelRef.current.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  // Group filtered commands preserving order
  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach((cmd, idx) => {
      if (!map.has(cmd.group)) map.set(cmd.group, []);
      map.get(cmd.group).push({ ...cmd, flatIndex: idx });
    });
    return Array.from(map.entries());
  }, [filtered]);

  const activeCmdId = filtered[activeIndex] ? `cmd-opt-${filtered[activeIndex].id}` : undefined;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Palette Panel */}
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={handleKeyDown}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-label="Search commands"
                aria-expanded="true"
                aria-controls="command-palette-listbox"
                aria-autocomplete="list"
                aria-activedescendant={activeCmdId}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search sections, projects, links..."
                className="w-full bg-transparent text-sm text-fg placeholder:text-subtle focus:outline-none"
              />
              <kbd className="hidden rounded border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] text-subtle sm:inline">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div
              id="command-palette-listbox"
              role="listbox"
              aria-label="Available commands"
              className="max-h-[58vh] overflow-y-auto p-2"
            >
              {grouped.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-muted">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map(([group, items]) => (
                  <div key={group} role="group" aria-label={group} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-subtle">
                      {group}
                    </div>
                    {items.map((cmd) => {
                      const Icon = cmd.icon;
                      const active = cmd.flatIndex === activeIndex;
                      return (
                        <button
                          key={cmd.id}
                          id={`cmd-opt-${cmd.id}`}
                          ref={(node) => {
                            if (node) itemRefs.current.set(cmd.id, node);
                            else itemRefs.current.delete(cmd.id);
                          }}
                          type="button"
                          role="option"
                          aria-selected={active}
                          tabIndex={-1}
                          onMouseEnter={() => setActiveIndex(cmd.flatIndex)}
                          onClick={() => execute(cmd)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            active
                              ? 'bg-accent/[0.12] text-fg'
                              : 'text-muted hover:bg-bg hover:text-fg'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? 'text-accent' : 'text-subtle'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="truncate font-medium">{cmd.label}</span>
                          </span>
                          <span className="hidden max-w-[190px] truncate font-mono text-[11px] text-subtle sm:inline">
                            {cmd.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-border bg-bg/70 px-4 py-2.5 font-mono text-[10px] text-subtle">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="rounded border border-border bg-surface px-1 py-0.5">↑↓</kbd>{' '}
                  navigate
                </span>
                <span>
                  <kbd className="rounded border border-border bg-surface px-1 py-0.5">↵</kbd>{' '}
                  select
                </span>
              </div>
              <span>arsan.dev</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
