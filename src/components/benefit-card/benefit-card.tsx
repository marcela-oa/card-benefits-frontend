import { useState } from "react";
import "./benefit-card.css";
import { SvgIcon } from "@mui/material";
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';
import EmojiObjectsRoundedIcon from '@mui/icons-material/EmojiObjectsRounded';

export type Props = {
    title: string;
    description: string;
    price: number;
    insight?: string;
    mode: "ADD" | "REMOVE";
    loading?: boolean;
    onAction: () => void;
};

export function BenefitCard({
    title,
    description,
    price,
    insight,
    mode,
    loading,
    onAction,
}: Props) {
    const [open, setOpen] = useState(false);
    var formattedPrice = price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    return (
        <div className="benefit-card text primary background-surface">
            <button
                className="benefit-header"
                onClick={() => setOpen(!open)}
            >
                <div className="title">
                    <span>{title}</span>
                    <span className="text secondary">{formattedPrice}</span>
                </div>
                <div className="actions">
                    { mode === "ADD" && insight && <span className="badge">Recomendado</span> }
                    {open ? <SvgIcon component={KeyboardArrowUpRoundedIcon} /> : <SvgIcon component={KeyboardArrowDownRoundedIcon} />}
                </div>
            </button>

            {open && (
                <div className="benefit-body text">
                    <p className="text secondary">{description}</p>

                    {insight && (
                        <div className="insight background-surface-highlight">
                            <SvgIcon component={EmojiObjectsRoundedIcon} fontSize="small" /> {insight}
                        </div>
                    )}
                    <button
                        className={mode == 'ADD' ? `btn-primary` : `btn-secondary`}
                        onClick={onAction}
                        disabled={loading}
                    >
                        {loading
                            ? "Processando..."
                            : mode === "ADD"
                                ? "Adicionar benefício"
                                : "Remover benefício"}
                    </button>
                </div>
            )}
        </div>
    );
}
