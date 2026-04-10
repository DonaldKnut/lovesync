"use client";

import LegalLayout from "@/components/LegalLayout";

export default function PrivacyPage() {
  return (
    <LegalLayout 
      title="Privacy Policy" 
      subtitle="Guarding Your Spiritual Data"
    >
      <div className="space-y-8 text-white/60 font-light leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-syne">1. Sacred Stewardship</h2>
          <p>
            At LoveSync, we view the protection of your personal and spiritual information as a sacred duty. Your data is not just bits and bytes; it is a reflection of your journey toward divine connection.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-syne">2. Information Collection</h2>
          <p>
            We collect information that helps us build a more accurate spiritual profile for you. This includes your faith background, denominational preferences, and ministry involvement. We do not sell this data to third parties, ever.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-syne">3. Use of Information</h2>
          <p>
            Your information is used solely to enhance your matching experience within the LoveSync sanctuary. AI processing is performed to align spiritual values, not to predict consumer behavior.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-syne">4. Sanctuary Security</h2>
          <p>
            We implement high-end encryption and manual verification to ensure that only authentic believers enter the sanctuary. Your safety and peace of mind are our highest priorities.
          </p>
        </section>

        <section className="space-y-4 pt-10 border-t border-white/5">
          <p className="text-sm">Last Updated: April 2026</p>
        </section>
      </div>
    </LegalLayout>
  );
}
