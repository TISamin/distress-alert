import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useEmergencyContact,
  useSetEmergencyContact,
} from "@/hooks/use-emergency-contact";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Mail, Phone, User } from "lucide-react";
import { useEffect, useState } from "react";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidPhone(phone: string): boolean {
  return phone.trim().length >= 7;
}

export default function Settings() {
  const { data: contact, isLoading } = useEmergencyContact();
  const { mutate: saveContact, isPending } = useSetEmergencyContact();

  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (contact) {
      setPhone(contact.phone ?? "");
      setEmail(contact.email ?? "");
    }
  }, [contact]);

  function handlePhoneBlur() {
    setPhoneError(
      isValidPhone(phone) ? "" : "Please enter a valid phone number",
    );
  }

  function handleEmailBlur() {
    setEmailError(
      email.trim() === "" || isValidEmail(email)
        ? ""
        : "Please enter a valid email address",
    );
  }

  function handleSave() {
    const pErr = isValidPhone(phone) ? "" : "Please enter a valid phone number";
    const eErr =
      email.trim() === "" || isValidEmail(email)
        ? ""
        : "Please enter a valid email address";
    setPhoneError(pErr);
    setEmailError(eErr);
    if (pErr) return;
    if (eErr) return;

    saveContact(
      { phone: phone.trim(), email: email.trim() },
      {
        onSuccess: () => {
          setSaved(true);
          setTimeout(() => setSaved(false), 4000);
        },
      },
    );
  }

  const hasContact = contact && (contact.phone || contact.email);

  return (
    <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full space-y-6">
      {/* Back link */}
      <div>
        <Link
          to="/"
          aria-label="Back to home"
          data-ocid="settings-back-btn"
          className="inline-flex items-center gap-2 min-h-[48px] px-3 -ml-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
      </div>
      {/* Current contact display */}
      {!isLoading && hasContact && (
        <section
          className="rounded-xl bg-card border border-border p-4 space-y-3"
          aria-label="Your emergency contact"
          data-ocid="saved-contact-section"
        >
          <div className="flex items-center gap-2 mb-1">
            <User className="w-4 h-4 text-accent" />
            <span className="font-display font-semibold text-xs uppercase tracking-widest text-muted-foreground">
              Your Emergency Contact
            </span>
          </div>
          {contact.phone && (
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-muted">
                <Phone className="w-4 h-4 text-accent" />
              </div>
              <span className="font-body text-foreground text-base">
                {contact.phone}
              </span>
            </div>
          )}
          {contact.email && (
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-muted">
                <Mail className="w-4 h-4 text-accent" />
              </div>
              <span className="font-body text-foreground text-base break-all">
                {contact.email}
              </span>
            </div>
          )}
        </section>
      )}

      {/* Form */}
      <section
        className="rounded-xl bg-card border border-border p-5 space-y-5"
        aria-label="Edit emergency contact"
      >
        <div>
          <h2 className="font-display font-bold text-base text-foreground">
            {hasContact ? "Update Contact" : "Add Emergency Contact"}
          </h2>
          <p className="text-muted-foreground text-sm mt-1 font-body">
            This person will be called and emailed when you press the emergency
            button.
          </p>
        </div>

        {/* Phone field */}
        <div className="space-y-2">
          <Label
            htmlFor="phone"
            className="font-display font-semibold text-xs uppercase tracking-widest text-muted-foreground"
          >
            Phone Number
          </Label>
          <Input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="e.g. +1 555 123 4567"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (phoneError) setPhoneError("");
            }}
            onBlur={handlePhoneBlur}
            aria-describedby={phoneError ? "phone-error" : undefined}
            aria-invalid={!!phoneError}
            data-ocid="settings-phone-input"
            className="h-14 text-base bg-background border-input text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
          />
          {phoneError && (
            <p
              id="phone-error"
              role="alert"
              className="text-destructive text-sm font-body"
            >
              {phoneError}
            </p>
          )}
        </div>

        {/* Email field */}
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="font-display font-semibold text-xs uppercase tracking-widest text-muted-foreground"
          >
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="e.g. contact@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError("");
            }}
            onBlur={handleEmailBlur}
            aria-describedby={emailError ? "email-error" : undefined}
            aria-invalid={!!emailError}
            data-ocid="settings-email-input"
            className="h-14 text-base bg-background border-input text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
          />
          {emailError && (
            <p
              id="email-error"
              role="alert"
              className="text-destructive text-sm font-body"
            >
              {emailError}
            </p>
          )}
        </div>

        {/* Save button */}
        <Button
          onClick={handleSave}
          disabled={isPending}
          data-ocid="settings-save-btn"
          className="w-full h-14 text-base font-display font-bold tracking-wider uppercase bg-accent text-accent-foreground hover:bg-accent/90 active:scale-95 transition-smooth focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        >
          {isPending ? "Saving…" : "Save Contact Info"}
        </Button>

        {/* Success message */}
        {saved && (
          <output
            aria-live="polite"
            data-ocid="settings-save-success"
            className="flex items-center gap-2 justify-center py-2 text-sm font-body text-accent"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Contact saved successfully!</span>
          </output>
        )}
      </section>

      {/* Info note */}
      <p className="text-center text-muted-foreground text-xs font-body px-2 pb-4">
        When you tap the emergency button, your device will open the phone
        dialer instantly.
      </p>
    </main>
  );
}
