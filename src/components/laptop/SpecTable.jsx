import { formatStorage } from '../../utils/format';

export default function SpecTable({ laptop }) {
  const rows = [
    ['Brand', laptop.brand],
    ['Series / Model', [laptop.series, laptop.model].filter(Boolean).join(' / ')],
    ['Processor', laptop.cpuModel],
    ['Graphics', laptop.gpuModel],
    ['RAM', laptop.ramGb && `${laptop.ramGb} GB`],
    ['Storage', laptop.storageGb && `${formatStorage(laptop.storageGb)} ${laptop.storageType ?? ''}`],
    ['Screen', laptop.screenIn && `${laptop.screenIn}" ${laptop.resolution ?? ''}`],
    ['Touchscreen', laptop.touchscreen == null ? null : laptop.touchscreen ? 'Yes' : 'No'],
    ['OS', laptop.os],
    ['Condition', laptop.condition],
  ];
  return (
    <table className="table">
      <tbody>
        {rows.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v || '—'}</td></tr>)}
      </tbody>
    </table>
  );
}
