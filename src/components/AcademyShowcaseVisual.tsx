interface AcademyShowcaseVisualProps {
  compact?: boolean;
}

export function AcademyShowcaseVisual({ compact: _compact = false }: AcademyShowcaseVisualProps) {
  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-charcoal-border bg-charcoal-black">
      <img
        src="/src/assets/images/academy_masterclass_1797595941951.jpg"
        alt="Studio Batch · Barasat — Small-Batch Bridal & HD Artistry Training, personally mentored by Aditi with live model practice, pro kit access, and portfolio shoots (Max 8 Seats)"
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}
