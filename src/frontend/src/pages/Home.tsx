import {
  useEmergencyContact,
  useSendAlert,
} from "@/hooks/use-emergency-contact";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Phone,
  Settings,
} from "lucide-react";
import { useRef } from "react";
import { toast } from "sonner";

export default function Home() {
  const { data: contact, isLoading } = useEmergencyContact();
  const { mutate: sendAlert, isPending } = useSendAlert();
  const hasContact = !isLoading && !!contact?.phone;
  const linkRef = useRef<HTMLAnchorElement>(null);

  function handleEmergencyCall() {
    if (!hasContact) return;

    // Instantly open phone dialer
    if (contact?.phone) {
      linkRef.current?.click();
    }

    // Fire email alert simultaneously — no confirmation, instant action
    sendAlert(undefined, {
      onSuccess: () => {
        toast.success("Phone dialer opened!", {
          description: "Dialing your emergency contact.",
          icon: <CheckCircle2 className="text-accent" size={18} />,
          duration: 5000,
        });
      },
      onError: () => {
        toast.error("Email alert failed", {
          description:
            "The phone dialer was opened. Email alert could not be sent.",
          duration: 6000,
        });
      },
    });
  }

  return (
    <main
      className="flex flex-col items-center justify-between flex-1 px-5 py-8 min-h-[calc(100dvh-64px)]"
      data-ocid="home-main"
    >
      {/* Status zone */}
      <div className="w-full max-w-sm">
        <ContactStatusBanner contact={contact} isLoading={isLoading} />
      </div>

      {/* Emergency button zone — centered, prominent */}
      <div className="flex flex-col items-center gap-6 flex-1 justify-center w-full">
        {/* Hidden anchor for tel: dialer */}
        {hasContact && (
          <a
            ref={linkRef}
            href={`tel:${contact?.phone ?? ""}`}
            aria-label={`Call ${contact?.phone ?? "emergency contact"}`}
            tabIndex={-1}
            className="sr-only"
          >
            Call emergency contact
          </a>
        )}

        <button
          type="button"
          className={cn(
            "emergency-button select-none",
            !hasContact && "opacity-60 cursor-not-allowed",
            isPending && "animate-pulse",
          )}
          onClick={handleEmergencyCall}
          disabled={!hasContact}
          aria-label={
            !hasContact
              ? "Emergency Call — set up a contact first"
              : isPending
                ? "Sending alert…"
                : "Emergency Call — tap to dial and send alert"
          }
          data-ocid="emergency-call-btn"
        >
          {isPending ? (
            <span className="flex flex-col items-center gap-2">
              <Loader2 className="animate-spin" size={40} strokeWidth={2.5} />
              <span className="text-lg leading-tight">SENDING…</span>
            </span>
          ) : (
            <span className="flex flex-col items-center gap-2">
              <Phone size={44} strokeWidth={2.5} aria-hidden="true" />
              <span className="text-xl leading-tight text-center">
                EMERGENCY
                <br />
                CALL
              </span>
            </span>
          )}
        </button>

        {/* Instructional micro-copy */}
        {hasContact && (
          <p className="text-muted-foreground text-sm text-center max-w-[240px] leading-relaxed">
            Opens dialer — calls your emergency contact
          </p>
        )}
      </div>

      {/* Bottom CTA to settings */}
      <div className="w-full max-w-sm">
        <Link
          to="/settings"
          className="flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl border border-border bg-card text-foreground text-sm font-semibold tracking-wide uppercase transition-smooth hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-ocid="go-settings-btn"
        >
          <Settings size={16} aria-hidden="true" />
          {hasContact ? "Update Emergency Contact" : "Set Up Emergency Contact"}
        </Link>
      </div>
    </main>
  );
}

/* ── Sub-component: contact status banner ── */

interface ContactStatusBannerProps {
  contact: { phone: string; email: string } | null | undefined;
  isLoading: boolean;
}

function ContactStatusBanner({ contact, isLoading }: ContactStatusBannerProps) {
  if (isLoading) {
    return (
      <div
        className="flex items-center gap-3 rounded-xl bg-card border border-border px-4 py-3 min-h-[56px]"
        data-ocid="contact-status-loading"
        aria-live="polite"
        aria-busy="true"
      >
        <Loader2
          className="animate-spin text-muted-foreground shrink-0"
          size={18}
        />
        <span className="text-muted-foreground text-sm">Loading contact…</span>
      </div>
    );
  }

  if (!contact?.phone) {
    return (
      <div
        className="flex items-start gap-3 rounded-xl bg-destructive/10 border border-destructive/30 px-4 py-3"
        role="alert"
        data-ocid="contact-status-missing"
      >
        <AlertTriangle
          className="text-destructive shrink-0 mt-0.5"
          size={18}
          aria-hidden="true"
        />
        <p className="text-sm text-foreground leading-snug">
          <span className="font-semibold">No emergency contact saved.</span> Tap{" "}
          <em>Set Up Emergency Contact</em> below before using the button.
        </p>
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-3 rounded-xl bg-card border border-border px-4 py-3"
      data-ocid="contact-status-active"
    >
      <Phone
        className="text-destructive shrink-0"
        size={18}
        aria-hidden="true"
      />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">
          Emergency contact
        </p>
        <p
          className="text-foreground font-display font-semibold text-base truncate"
          aria-label={`Saved phone number: ${contact.phone}`}
        >
          {contact.phone}
        </p>
        {contact.email && (
          <p className="text-muted-foreground text-xs truncate">
            {contact.email}
          </p>
        )}
      </div>
    </div>
  );
}
