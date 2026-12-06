import type { LucideIcon } from "lucide-react";

import Reveal from "./Reveal";
import "@/app/style/ui/process-steps.css";

type ProcessStep = {
    title: string;
    description: React.ReactNode;
    icon: LucideIcon;
    variant: "primary" | "secondary" | "tertiary";
    hint?: string;
};

type ProcessStepsProps = {
    steps: readonly ProcessStep[];
    animated?: boolean;
};

export default function ProcessSteps({ steps, animated = false }: ProcessStepsProps) {
    return (
        <ol className="process-steps" role="list">
            {steps.map(({ title, description, variant, icon: Icon, hint }, index) => {
                const className = `process-step process-step--${variant}`;
                const content = (
                    <>
                        <span className="process-step__number" aria-hidden="true">{index + 1}</span>

                        <div className="process-step__body">
                            <div className="process-step__title">
                                <Icon size={20} aria-hidden="true" />
                                <h3 className="type-card">{title}</h3>
                            </div>
                            <p className="type-body">{description}</p>
                            {hint && <p className="type-caption">{hint}</p>}
                        </div>
                    </>
                );

                return (
                    <li key={title}>
                        {animated
                            ? <Reveal className={className} delay={index * 70}>{content}</Reveal>
                            : <div className={className}>{content}</div>}
                    </li>
                );
            })}
        </ol>
    );
}
