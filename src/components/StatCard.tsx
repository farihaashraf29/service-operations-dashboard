interface StatCardProps {
  label: string;
  value: string;
  detail: string;
}

/**
 * One summary statistic. Rendered as an <li> so the grid of cards is a
 * list; the label is a heading so screen-reader users can jump between
 * statistics by heading navigation.
 */
export default function StatCard({ label, value, detail }: StatCardProps) {
  return (
    <li className="stat-card">
      <h2>{label}</h2>
      <p className="stat-value">{value}</p>
      <p>{detail}</p>
    </li>
  );
}
