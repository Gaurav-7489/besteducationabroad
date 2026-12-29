import clsx from "clsx";
import { useId } from "react";

const base =
  "peer w-full rounded-2xl border border-line bg-white/70 px-4 pb-2.5 pt-6 text-base text-ink sm:text-[15px] outline-none transition-all duration-300 placeholder:text-transparent hover:border-ink/25 focus:-translate-y-0.5 focus:border-ink focus:bg-white focus:shadow-[0_0_0_4px_rgba(242,207,91,0.35),0_10px_24px_-14px_rgba(13,13,15,0.4)]";

const labelCls =
  "pointer-events-none absolute left-4 top-4 origin-left text-[15px] text-muted transition-all duration-300 ease-out-expo peer-focus:top-2 peer-focus:scale-[0.78] peer-focus:-translate-y-0.5 peer-focus:text-ink peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:scale-[0.78]";

const invalidCls = "!border-[#c2410c]";

type Common = { label: string; name: string; required?: boolean; className?: string; error?: string; hint?: string };

/** Error (announced) or hint under a field. */
export function FieldNote({ id, error, hint }: { id: string; error?: string; hint?: string }) {
  if (!error && !hint) return null;
  return (
    <span id={id} role={error ? "alert" : undefined} className={clsx("mt-1.5 block px-1 text-sm", error ? "font-medium text-[#c2410c]" : "text-muted")}>
      {error ?? hint}
    </span>
  );
}

export function Input({ label, name, type = "text", required, className, error, hint, ...rest }: Common & React.InputHTMLAttributes<HTMLInputElement>) {
  const note = useId();
  return (
    <label className={clsx("relative block", className)}>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={label}
        aria-invalid={!!error}
        aria-describedby={error || hint ? note : undefined}
        className={clsx(base, type === "date" && "min-h-[58px] appearance-none", error && invalidCls)}
        {...rest}
      />
      <span className={labelCls}>
        {label}
        {required && " *"}
      </span>
      <FieldNote id={note} error={error} hint={hint} />
    </label>
  );
}

export function Textarea({ label, name, required, className, maxLength = 2000, error, hint, ...rest }: Common & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const note = useId();
  return (
    <label className={clsx("relative block", className)}>
      <textarea
        name={name}
        required={required}
        maxLength={maxLength}
        placeholder={label}
        rows={4}
        aria-invalid={!!error}
        aria-describedby={error || hint ? note : undefined}
        className={clsx(base, "resize-none", error && invalidCls)}
        {...rest}
      />
      <span className={labelCls}>{label}</span>
      <FieldNote id={note} error={error} hint={hint} />
    </label>
  );
}
