import type { DashboardProps } from "../interfaces/dashboardProps.interface";

export async function getDashboardData(cardId: number): Promise<DashboardProps> {
    const response = await fetch(`http://localhost:8080/dashboard/${cardId}`);
    if (!response.ok) {
        return Promise.reject('Failed to fetch dashboard data');
    }
    const json = await response.json();
    const data: DashboardProps = {
        cardSummary: {
            cardName: json.cardSummary.name,
            cardType: json.cardSummary.type,
            lastFourDigits: json.cardSummary.lastFourDigits,
            averageMonthlySpend: json.cardSummary.averageMonthlySpending,
            activeBenefitsCount: json.cardSummary.activeBenefits,
        },
        totalBenefitsCost: json.totalBenefitsCost
    };
    return data;
}