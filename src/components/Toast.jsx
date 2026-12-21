import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';

export function Toast({ toast }) {
  return (
    <div
      className="pointer-events-none fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-2"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-border-strong bg-surface/95 px-4 py-2.5 text-sm font-medium text-fg shadow-xl backdrop-blur-md"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent">
              {toast.type === 'info' ? (
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
