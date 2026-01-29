import type { CardSummary } from '../../interfaces/cardSummary.interface';
import './card-summary.css'

export function CardSummary({ cardName, cardType, lastFourDigits, averageMonthlySpend, activeBenefitsCount }: CardSummary) {
    var formattedAverageMonthlySpend = averageMonthlySpend.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    return (
        <section className="card-summary text white">
            <div className="card-header">
                <div className="card-title">Seu Cartão</div>
                <div className="card-type text">{cardType}</div>
            </div>

            <div className="card-name">{cardName}</div>
            <div className="card-number">•••• •••• •••• {lastFourDigits}</div>
            
            <div className="card-footer">
                <div className="stat">
                    <div className="stat-label">Gasto médio mensal</div>
                    <div className="stat-value">{formattedAverageMonthlySpend}</div>
                </div>

                <div className="stat">
                    <div className="stat-label">Benefícios Ativos</div>
                    <div className="stat-value">{activeBenefitsCount}</div>
                </div>
            </div>
        </section>
    );
}
