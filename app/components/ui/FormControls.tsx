import type { ComponentProps } from "react";

type SelectProps = ComponentProps<"select">;

export function FormSelect({ className, ...props }: SelectProps) {
    return <select {...props} className={["form-select", className].filter(Boolean).join(" ")} />;
}

type FieldProps = {
    label: string;
    value: string;
    onChange: (value: string) => void;
};

export function TextField({ label, value, onChange, required, type = "text", onBlur }: FieldProps &
    Pick<ComponentProps<"input">, "required" | "type" | "onBlur">) {
    return (
        <label className="form-field">
            <span>{label}{required && " *"}</span>
            <input type={type} required={required} value={value}
                onChange={(event) => onChange(event.target.value)} onBlur={onBlur} />
        </label>
    );
}

export function SelectField({ label, value, onChange, options }: FieldProps & {
    options: readonly { value: string; label: string }[];
}) {
    return (
        <label className="form-field">
            <span>{label}</span>
            <FormSelect value={value} onChange={(event) => onChange(event.target.value)}>
                <option value="">—</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </FormSelect>
        </label>
    );
}

type CheckboxProps = Omit<ComponentProps<"input">, "type" | "children"> & {
    children: React.ReactNode;
};

export function CheckboxField({ children, className, ...props }: CheckboxProps) {
    return (
        <label className={["checkbox-field", className].filter(Boolean).join(" ")}>
            <input {...props} type="checkbox" />
            <span>{children}</span>
        </label>
    );
}
