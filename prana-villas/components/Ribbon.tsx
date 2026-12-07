const ITEMS = [
  "Sustainable low-density living",
  "50 ft main roads",
  "Zero waste by design",
  "Dedicated temple garden",
  "Rooftop solar on every villa",
  "EV charging in every home",
  "Secure gated community",
];

export default function Ribbon() {
  return (
    <div className="overflow-hidden bg-maroon py-[22px] text-sage" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-14">
        {[...ITEMS, ...ITEMS].map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-14 whitespace-nowrap font-serif text-[24px] font-light italic after:text-[12px] after:not-italic after:opacity-70 after:content-['✦']"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
