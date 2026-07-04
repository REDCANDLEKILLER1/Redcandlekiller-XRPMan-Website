import type { Metadata } from "next";
import { Suspense } from "react";
import { SettingsClient } from "@/components/settings/SettingsClient";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Settings",
  description:
    "XRPMan site settings and diagnostics — local error log viewer, filters, export, and environment info.",
};

export default function SettingsPage() {
  return (
    <Section
      eyebrow="Settings"
      title="Settings & Diagnostics"
      lead="Diagnostics are stored locally in your browser only. Nothing is transmitted to a server."
    >
      <Suspense fallback={<p className="text-sm text-xr-mist">Loading settings…</p>}>
        <SettingsClient />
      </Suspense>
    </Section>
  );
}
