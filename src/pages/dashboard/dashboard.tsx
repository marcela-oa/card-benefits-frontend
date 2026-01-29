import { SvgIcon } from "@mui/material";
import { CardSummary } from "../../components/card-summary/card-summary";
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import './dashboard.css'
import { useState, useEffect } from "react";
import { getDashboardData } from "../../services/dashboard.service";
import type { DashboardProps } from "../../interfaces/dashboardProps.interface";

export function Dashboard() {
    const [dashboardProps, setDashboardProps] = useState<DashboardProps | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getDashboardData(1);
                setDashboardProps(data);
            } catch (error) {
                console.error('Failed to fetch dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!dashboardProps) {
        return <div>Error loading dashboard data.</div>;
    }

    const { cardSummary } = dashboardProps;
    const formattedTotalBenefitsCosts = dashboardProps.totalBenefitsCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    return (
        <>
            <div className="card-section">
                <CardSummary
                    cardName={cardSummary.cardName}
                    cardType={cardSummary.cardType}
                    lastFourDigits={cardSummary.lastFourDigits}
                    averageMonthlySpend={cardSummary.averageMonthlySpend}
                    activeBenefitsCount={cardSummary.activeBenefitsCount} />
            </div>
            <div className="benefits-section">
                <section className="benefits-cost-summary text background-surface">
                    <span className="label secondary">Custo mensal dos benefícios</span>
                    <span className="value primary">{formattedTotalBenefitsCosts}<span className="period secondary">/ mês</span></span>
                </section>
                <button
                    className="btn-primary-icon"
                    onClick={() => window.location.href = '/benefits'}>
                    Meus Benefícios
                    <SvgIcon component={ArrowForwardRoundedIcon} />
                </button>
                <button
                    className="btn-primary-icon"
                    onClick={() => window.location.href = '/add-benefits'}>
                    Adicionar benefícios
                    <SvgIcon component={ArrowForwardRoundedIcon} />
                </button>
            </div>
        </>
    );
}