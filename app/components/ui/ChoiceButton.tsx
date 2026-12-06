type ChoiceButtonProps = {
    children: React.ReactNode;
    selected: boolean;
    onClick: () => void;
};

export default function ChoiceButton({ children, selected, onClick }: ChoiceButtonProps) {
    return (
        <button
            type="button"
            className="choice-button control-focus"
            aria-pressed={selected}
            onClick={onClick}
        >
            {children}
        </button>
    );
}
