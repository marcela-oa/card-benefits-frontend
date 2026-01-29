import { useState, useEffect } from "react";
import { BenefitCard } from "../../components/benefit-card/benefit-card";
import "./benefits.css";
import { BenefitsSummary } from "../../components/benefit-summary/benefit-summary";
import type { Benefit } from "../../interfaces/benefit.interface";
import { DeleteCardBenefit, getBenefits, PostCardBenefit } from "../../services/benefits.service";

export function BenefitsPage({ mode }: { mode: "ACTIVE" | "AVAILABLE" }) {
  const [allBenefits, setAllBenefits] = useState<Benefit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBenefits = async () => {
      try {
        const benefits = await getBenefits(1); 
        setAllBenefits(benefits);
      } catch (error) {
        console.error('Failed to fetch benefits:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBenefits();
  }, []);

  const activeBenefits = allBenefits.filter(b => b.isActive);
  const availableBenefits = allBenefits.filter(b => !b.isActive);

  const isActiveMode = mode === "ACTIVE";
  
  const benefitsList = isActiveMode
    ? activeBenefits
    : availableBenefits;

  const total = activeBenefits.reduce(
    (sum, b) => sum + b.price,
    0
  );

  function addBenefit(benefit: Benefit) {
    PostCardBenefit({ cardId: 1, benefitId: benefit.id });
    setAllBenefits(allBenefits.map(b => b.id === benefit.id ? { ...b, isActive: true } : b));
  }

  function removeBenefit(benefit: Benefit) {
    DeleteCardBenefit({ cardId: 1, benefitId: benefit.id });
    setAllBenefits(allBenefits.map(b => b.id === benefit.id ? { ...b, isActive: false } : b));
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <main className="benefits-page">
        {benefitsList.map((benefit) => (
          <BenefitCard
            key={benefit.id}
            {...benefit}
            mode={isActiveMode ? "REMOVE" : "ADD"}
            onAction={() =>
              isActiveMode
                ? removeBenefit(benefit)
                : addBenefit(benefit)
            }
          />
        ))}
      </main>

      <BenefitsSummary total={total} />
    </>
  );
}
