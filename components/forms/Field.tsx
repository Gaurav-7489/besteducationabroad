import clsx from "clsx";

const base =
  "peer w-full rounded-2xl border border-line bg-white/70 px-4 pb-2.5 pt-6 text-base text-ink sm:text-[15px] outline-none transition-all duration-300 placeholder:text-transparent hover:border-ink/25 focus:-translate-y-0.5 focus:border-ink focus:bg-white focus:shadow-[0_0_0_4px_rgba(242,207,91,0.35),0_10px_24px_-14px_rgba(13,13,15,0.4)]";

const labelCls =
  "pointer-events-none absolute left-4 top-4 origin-left text-[15px] text-muted transition-all duration-300 ease-out-expo peer-focus:top-2 peer-focus:scale-[0.78] peer-focus:-translate-y-0.5 peer-focus:text-ink peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:scale-[0.78]";

type Common = { label: string; name: string; required?: boolean; className?: string };

export function Input({ label, name, type = "text", required, className, ...rest }: Common & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={clsx("relative block", className)}>
      <input name={name} type={type} required={required} placeholder={label} className={base} {...rest} />
      <span className={labelCls}>
        {label}
        {required && " *"}
      </span>
    </label>
  );
}

export function Textarea({ label, name, required, className, maxLength = 2000 }: Common & { maxLength?: number }) {
  return (
    <label className={clsx("relative block", className)}>
      <textarea name={name} required={required} maxLength={maxLength} placeholder={label} rows={4} className={clsx(base, "resize-none")} />
      <span className={labelCls}>{label}</span>
    </label>
  );
}

export function Select({ label, name, options, required, className }: Common & { options: string[] }) {
  return (
    <label className={clsx("relative block", className)}>
      <select
        name={name}
        required={required}
        defaultValue=""
        className={clsx(base, "appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2212%22%20height=%2212%22%20fill=%22none%22%20stroke=%22%2366645e%22%20stroke-width=%221.6%22%3E%3Cpath%20d=%22M2%204l4%204%204-4%22/%3E%3C/svg%3E')] bg-[position:right_1rem_center] bg-no-repeat pr-10 invalid:text-transparent")}
      >
        <option value="" disabled hidden />
        {options.map((o) => (
          <option key={o} value={o} className="text-ink">
            {o}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute left-4 top-2 origin-left scale-[0.78] text-[15px] text-muted">
        {label}
        {required && " *"}
      </span>
    </label>
  );
}
