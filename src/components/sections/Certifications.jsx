"use client";
import { useState, useMemo } from "react";
import { useCertifications } from "@/context/CertificationsContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { CertificationGrid } from "@/components/certifications/CertificationGrid";
import { CertificationModal } from "@/components/certifications/CertificationModal";

export default function Certifications() {
  const { certifications, loading } = useCertifications();
  const [filter, setFilter] = useState("all");
  const [selectedCertIndex, setSelectedCertIndex] = useState(null);

  const counts = useMemo(() => {
    const verified = certifications.filter((c) => c.verified === true).length;
    const other = certifications.filter((c) => c.verified === false).length;
    return { all: certifications.length, verified, other };
  }, [certifications]);

  const filteredCerts = useMemo(() => {
    return certifications.filter((c) => {
      if (filter === "verified") return c.verified === true;
      if (filter === "other") return c.verified === false;
      return true;
    });
  }, [certifications, filter]);

  const handleNext = () => {
    if (selectedCertIndex !== null && filteredCerts.length > 0) {
      setSelectedCertIndex((prev) => (prev + 1) % filteredCerts.length);
    }
  };

  const handlePrev = () => {
    if (selectedCertIndex !== null && filteredCerts.length > 0) {
      setSelectedCertIndex((prev) => (prev - 1 + filteredCerts.length) % filteredCerts.length);
    }
  };

  return (
    <section id="certifications" className="py-16 sm:py-20 relative">
      <SectionHeading
        badge="ACCREDITATIONS"
        title="CERTIFICATIONS & WORKSHOPS"
        subtitle="Verified skills, full-stack workshops, cybersecurity, and cloud credentials."
      />

      {/* Filter Tabs with live counts */}
      <FilterTabs
        className="my-8 relative z-20"
        variant="indigoGlow"
        size="sm"
        active={filter}
        onChange={(key) => {
          setFilter(key);
          setSelectedCertIndex(null);
        }}
        tabs={[
          { key: "all", label: `ALL (${counts.all})` },
          { key: "verified", label: `✓ VERIFIED (${counts.verified})` },
          { key: "other", label: `WORKSHOPS (${counts.other})` },
        ]}
      />

      {/* Horizontal Paginated Product-Card Grid (3 cards per page + auto-scroll) */}
      <div className="mt-6 relative z-10">
        <CertificationGrid
          certifications={filteredCerts}
          loading={loading}
          isPaused={selectedCertIndex !== null}
          filterKey={filter}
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
