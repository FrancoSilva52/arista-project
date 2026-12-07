import HealthStatus from '@/components/HealthStatus';

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-16">
      <h1 className="text-3xl font-bold">Proyecto Final</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Esqueleto del proyecto. Esta página comprueba que el frontend llega al backend.
      </p>
      <HealthStatus />
    </main>
  );
}
