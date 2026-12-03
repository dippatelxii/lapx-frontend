/** comparison: ComparisonDto { laptops: LaptopDto[], rows: { [spec]: string[] } } */
export default function CompareTable({ comparison }) {
  const { laptops, rows } = comparison;
  const render = (v) =>
    v == null ? '—' : /^https?:\/\//.test(v) ? <a href={v} target="_blank" rel="noreferrer">View on site</a> : v;
  return (
    <table className="table compare">
      <thead>
        <tr><th>Spec</th>{laptops.map((l) => <th key={l.id}>{l.title}</th>)}</tr>
      </thead>
      <tbody>
        {Object.entries(rows).map(([spec, values]) => (
          <tr key={spec} className={values[0] !== values[1] ? 'differs' : ''}>
            <th>{spec}</th>{values.map((v, i) => <td key={i}>{render(v)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
