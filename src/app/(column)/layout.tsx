export default function ColumnLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-xl px-4 py-7 sm:py-10">{children}</div>;
}