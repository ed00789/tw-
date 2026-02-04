import clsx from 'clsx';

type StatCardProps = {
  label: string;
  value: string;
  highlight?: boolean;
};

export default function StatCard({ label, value, highlight }: StatCardProps) {
  return (
    <div
      className={clsx(
        'glass rounded-2xl border border-white/10 p-5 shadow-lg transition',
        highlight && 'shadow-glow border-accent/60'
      )}
    >
      <p className="text-sm text-white/60">{label}</p>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
    </div>
  );
}
