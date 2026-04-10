"use client";

import LegalLayout from "@/components/LegalLayout";

export default function TermsPage() {
  return (
    <LegalLayout 
      title="Terms of Covenant" 
      subtitle="The Foundation of our Sanctuary"
    >
      <div className="space-y-8 text-white/60 font-light leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-syne">1. Agreement to Covenant</h2>
          <p>
            By entering the LoveSync sanctuary, you agree to conduct yourself with the grace, respect, and integrity expected within our community of believers. This is more than a legal contract; it is a covenant of conduct.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-syne">2. Membership Requirements</h2>
          <p>
            Members must be at least 18 years of age and committed to honest representation of their faith and personal life. False representation is grounds for immediate removal from the sanctuary.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-syne">3. Sanctified Conduct</h2>
          <p>
            Communication within the app must remain respectful and uplifting. Harboring hate speech, harassment, or solicitation is strictly prohibited and violates the core tenets of our mission.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-syne">4. Match Verification</h2>
          <p>
            While we provide high-end matching tools, we encourage all members to exercise spiritual discernment and caution as they move toward real-world connection. We are the facilitators, but you are the steward of your journey.
          </p>
        </section>

        <section className="space-y-4 pt-10 border-t border-white/5">
          <p className="text-sm">Last Updated: April 2026</p>
        </section>
      </div>
    </LegalLayout>
  );
}
