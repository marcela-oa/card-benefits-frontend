import type { Benefit } from "../interfaces/benefit.interface";
import type { cardBenefit } from "../interfaces/cardBenefit.interface";

export async function PostCardBenefit(cardBenefit: cardBenefit): Promise<boolean> {
    const response = await fetch(`http://localhost:8080/benefits`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(cardBenefit),
    });

    return response.ok;
}

export async function DeleteCardBenefit(cardBenefit: cardBenefit): Promise<boolean> {
    const response = await fetch(`http://localhost:8080/benefits`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(cardBenefit),
    });
    
    return response.ok;
}

export async function getBenefits(cardId: number): Promise<Benefit[]> {
    const response = await fetch(`http://localhost:8080/benefits/${cardId}`);
    if (!response.ok) {
        return Promise.reject('Failed to fetch benefits');
    }

    const json = await response.json();
    const data: Benefit[] =
        json.map((benefit: any) => ({
            id: benefit.id,
            title: benefit.title,
            description: benefit.description,
            price: benefit.price,
            insight: benefit.insight,
            isActive: benefit.isActive,
        }));
    
    return data;
}