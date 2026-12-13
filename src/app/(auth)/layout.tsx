import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="mb-8 text-center">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          <span className="text-[var(--color-primary)]">Today</span>
          <span className="text-[var(--color-black)]">Bharat</span>
        </Link>
        <p className="mt-1 text-sm text-[var(--color-grey-500)]">Staff access</p>
      </div>
      {children}
    </div>
  );
}
