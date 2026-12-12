import { AuthPanel } from "@/domains/identity/presentation/components/auth-panel";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-12">
      <AuthPanel/>
    </main>
  );
}