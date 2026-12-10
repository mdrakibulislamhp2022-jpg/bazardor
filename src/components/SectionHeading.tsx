export default function SectionHeading({
  title,
  subtitle,
  color = "text-gray-900",
}: {
  title: string;
  subtitle?: string;
  color?: string;
}) {
  return (
    <div className="mb-5">
      <h2 className={`text-2xl font-bold ${color}`}>{title}</h2>
      {subtitle && <p className="mt-1 text-gray-600">{subtitle}</p>}
    </div>
  );
}