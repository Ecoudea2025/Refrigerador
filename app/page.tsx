export default function HomePage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return (
    <main className="fixed inset-0 w-screen h-screen overflow-hidden bg-slate-950">
      <iframe
        src={`${basePath}/simulador-termico-3d.html`}
        title="TermoFrío 3D — Simulador Térmico de Refrigeración"
        className="block w-full h-full border-0"
        allow="fullscreen"
      />
    </main>
  );
}
