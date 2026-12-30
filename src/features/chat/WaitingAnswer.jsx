/** Shown where the answer will appear. */
export default function WaitingAnswer() {
  return (
    <div className="rounded-2xl rounded-bl-md border border-line bg-white/85 p-5">
      <p className="text-sm font-medium text-muted">Searching your PDF</p>
      <div aria-hidden="true" className="mt-4 space-y-3">
        <div className="waiting-line w-11/12" />
        <div className="waiting-line w-full" />
        <div className="waiting-line w-3/5" />
      </div>
    </div>
  )
}
