import { ANNOUNCEMENTS } from "@/data/brand";

export function AnnouncementBar() {
  const repeated = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <div
      className="relative z-50 w-full overflow-hidden border-b border-[#F2F1ED]/15 bg-[#050505] text-[#F2F1ED]"
      role="region"
      aria-label="Brand announcements"
    >
      <div className="animate-marquee py-2">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="flex items-center font-mono text-[10px] tracking-[0.22em] text-[#BDBDBD] whitespace-nowrap"
          >
            <span className="px-6">{item}</span>
            <span
              className="h-1 w-1 bg-[#F2F1ED]/40"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
