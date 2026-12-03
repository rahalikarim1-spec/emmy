export function AdminTable({ title, note, head, rows, empty }: { title: string; note?: string; head: string[]; rows: React.ReactNode[][]; empty?: string }) {
  return (<><h1 className="!text-3xl text-primary-dark">{title}</h1>{note && <p className="mt-1 text-sm text-muted">{note}</p>}
    <div className="card mt-4 overflow-x-auto">{rows.length ? <table className="w-full text-left text-sm"><thead className="border-b border-hairline text-xs uppercase text-muted"><tr>{head.map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i} className="border-b border-hairline align-top last:border-0">{r.map((c, j) => <td key={j} className="p-3">{c}</td>)}</tr>)}</tbody></table> : <p className="p-6 text-sm text-muted">{empty ?? "No records."}</p>}</div></>);
}
