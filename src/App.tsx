// Starting shell only. The real layout comes from design/E.dc.html (desktop)
// and design/M.dc.html (mobile).
export default function App() {
  return (
    <>
      <header className="border-b-2 border-ink px-4 py-4 font-mono">Geri Rosenberg</header>
      <main className="px-4 py-8">
        <h1 className="text-2xl">[positioning line]</h1>
        <div id="map" className="mt-6 h-96 border border-ink" />
      </main>
      <footer className="bg-bark px-4 py-6 text-paper font-mono">[footer]</footer>
    </>
  )
}
