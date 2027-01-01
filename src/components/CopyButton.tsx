'use client';

import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';

type CopyProps = { text: string; label: string; className?: string };

export function CopyButton({ text, label, className = 'copy-action' }: CopyProps) {
  const [status, setStatus] = useState<'ready' | 'pending' | 'done' | 'error'>('ready');

  useEffect(() => {
    if (status !== 'done' && status !== 'error') return;
    const timer = window.setTimeout(() => setStatus('ready'), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    setStatus('pending');
    try {
      await navigator.clipboard.writeText(text);
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  const Icon = status === 'done' ? Check : Copy;
  return (
    <button type="button" onClick={copy} disabled={status === 'pending'} className={className}>
      <Icon size={14} aria-hidden />
      <span role="status">
        {status === 'done' ? 'Copied' : status === 'error' ? 'Copy failed' : label}
      </span>
    </button>
  );
}
