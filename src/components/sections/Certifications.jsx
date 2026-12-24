"use client";
import { useState } from "react";
import { useCertifications } from "@/context/CertificationsContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { CertificationMarquee } from "@/components/certifications/CertificationMarquee";
import { CertificationModal } from "@/components/certifications/CertificationModal";

export default function Certifications() {
  const { certifications, loading } = useCertifications();
  const [filter, setFilter] = useState("all");
  const [selectedCertIndex, setSelectedCertIndex] = useState(null);

  const filteredCerts = certifications.filter((c) => {
    if (filter === "verified") return c.verified === true;
    if (filter === "other") return c.verified === false;
    return true;
  });

  const handleNext = () => {
    if (selectedCertIndex !== null) {
      setSelectedCertIndex((prev) => (prev + 1) % filteredCerts.length);
    }
  };

  const handlePrev = () => {
    if (selectedCertIndex !== null) {
      setSelectedCertIndex((prev) => (prev - 1 + filteredCerts.length) % filteredCerts.length);
    }
  };

  return (
    <section id="certifications" className="py-20 relative overflow-hidden">
      <SectionHeading
        badge="ACCREDITATIONS"
        title="CERTIFICATIONS & WORKSHOPS"
        subtitle="Verified skills, full-stack workshops, cybersecurity, and cloud credentials."
      />

      {/* Filter Tabs */}
      <FilterTabs
        className="my-8 relative z-20"
        variant="indigoGlow"
        size="sm"
        active={filter}
        onChange={(key) => {
          setFilter(key);
          setSelectedCertIndex(null); // Close modal on filter change
        }}
        tabs={[
          { key: "all", label: "ALL CERTIFICATES" },
          { key: "verified", label: "✓ VERIFIED ONLY" },
          { key: "other", label: "WORKSHOPS & EVENTS" },
        ]}
      />

      {/* Certification Marquee */}
      <div className="mt-4 -mx-4 sm:-mx-8 lg:-mx-12 relative z-10">
        <CertificationMarquee 
          certifications={filteredCerts} 
          onCardClick={(index) => setSelectedCertIndex(index)} 
        />
      </div>

      {/* Full Screen Modal */}
      <CertificationModal
        certifications={filteredCerts}
        selectedIndex={selectedCertIndex}
        onClose={() => setSelectedCertIndex(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
}
