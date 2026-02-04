import clsx from 'clsx';

type ProductCardProps = {
  title: string;
  price: number;
  size: string;
  brand: string;
  condition: string;
  image: string;
  date: string;
  priority?: boolean;
};

export default function ProductCard({
  title,
  price,
  size,
  brand,
  condition,
  image,
  date,
  priority
}: ProductCardProps) {
  return (
    <div
      className={clsx(
        'group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-panel/80 shadow-xl transition hover:-translate-y-1 hover:border-accent/60',
        priority && 'border-accent/40'
      )}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white/80">
          {date}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-lg font-semibold">{title}</p>
          <p className="text-sm text-white/60">
            {brand} • Taille {size}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase text-white/40">Prix</p>
            <p className="text-xl font-semibold">{price} €</p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            {condition}
          </span>
        </div>
        <button className="mt-auto rounded-full bg-accent px-4 py-2 text-sm font-medium shadow-glow transition hover:bg-accent/90">
          Acheter en 1 clic
        </button>
      </div>
    </div>
  );
}
