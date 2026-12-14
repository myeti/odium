export default function Combined() {
  return (
    <>
      <div>
        <p className="text strong">Ada Lovelace</p>
        <p className="text muted xsmall">ada@example.com</p>
      </div>
      <div>
        <p className="text">Quarterly report</p>
        <p className="text muted small">Updated 2 minutes ago</p>
      </div>
      <p className="text">
        Inline too: 1,204 orders, <span className="text strong">+12%</span>{' '}
        <span className="text muted small">since last month</span>.
      </p>
    </>
  )
}
