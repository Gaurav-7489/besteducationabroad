import FindOutKit from "@/components/findout/FindOutKit";

export default function FindOutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <FindOutKit />
    </>
  );
}
