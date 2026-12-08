import type { LucideIcon } from "lucide-react";

import Reveal from "./Reveal";
import "@/app/style/ui/process-steps.css";

type ProcessStep = {
    title: string;
    description: React.ReactNode;
    icon: LucideIcon;
    variant: "primary" | "secondary" | "tertiary";
};

type ProcessStepsProps = {
    steps: readonly ProcessStep[];
    animated?: boolean;
};

export default function ProcessSteps({ steps, animated = false }: ProcessStepsProps) {
    return (
        <ol className="process-steps" role="list">
            {steps.map(({ title, description, variant, icon: Icon }, index) => {
                const className = `process-step process-step--${variant}`;
                const content = (
                    <>
                        <span className="process-step__icon" aria-hidden="true">
                            <Icon size={20} />
                        </span>

                        <div className="process-step__body">
                            <h3 className="type-card">{title}</h3>
                            <p className="type-body">{description}</p>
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
