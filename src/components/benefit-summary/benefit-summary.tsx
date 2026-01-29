import './benefit-summary.css';

export type Props = {
  total: number;
};

export function BenefitsSummary({ total }: Props) {
var formattedTotal = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <footer className="benefits-summary text primary background-surface">
      <span>Total mensal</span>
      <strong>{formattedTotal}</strong>
    </footer>
  );
}
