/**
 * Placeholder di caricamento per la pagina città: replica la struttura
 * della card attuale e delle righe dei giorni (stessa griglia di
 * DailyRow) con blocchi animati, invece del solo testo "Caricamento…".
 */
function DailyRowSkeleton() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_2rem_3.5rem_5.5rem] items-center rounded-lg bg-surface px-3 py-2.5">
      <span className="h-4 w-24 animate-pulse rounded bg-raised" />
      <span className="mx-auto size-[1.375rem] animate-pulse rounded-full bg-raised" />
      <span className="ml-auto h-3 w-8 animate-pulse rounded bg-raised" />
      <span className="ml-auto h-3 w-16 animate-pulse rounded bg-raised" />
    </div>
  )
}

function DailyListSkeleton({ title }) {
  return (
    <section>
      <h2 className="mb-2 text-[0.9375rem] font-semibold text-muted">{title}</h2>
      <div className="flex flex-col gap-1">
        {Array.from({ length: 7 }, (_, i) => (
          <DailyRowSkeleton key={i} />
        ))}
      </div>
    </section>
  )
}

export default function CityPageSkeleton() {
  return (
    <div className="grid gap-4" aria-hidden="true">
      <section className="mb-4 flex items-center gap-4 rounded-xl border border-line bg-surface p-5">
        <span className="size-14 animate-pulse rounded-full bg-raised" />
        <div className="flex flex-col gap-2">
          <span className="h-10 w-24 animate-pulse rounded bg-raised" />
          <span className="h-4 w-40 animate-pulse rounded bg-raised" />
          <span className="h-3 w-56 animate-pulse rounded bg-raised" />
        </div>
      </section>
      <div className="grid items-start gap-4 md:grid-cols-2">
        <DailyListSkeleton title="Prossimi 7 giorni" />
        <DailyListSkeleton title="Fino al 14° giorno" />
      </div>
    </div>
  )
}
