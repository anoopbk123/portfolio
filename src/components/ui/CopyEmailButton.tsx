"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      setCopied(false);
    }
  }

  return (
    <div className="inline-flex items-center gap-3">
      <Button
        variant="primary"
        size="md"
        onClick={handleCopy}
        aria-live="polite"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" aria-hidden="true" />
            Email Copied
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            Copy Email
          </>
        )}
      </Button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${email} copied to clipboard` : ""}
      </span>
    </div>
  );
}
