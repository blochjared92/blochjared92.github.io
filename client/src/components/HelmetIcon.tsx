/* A simple crested Greek helmet, drawn for this site. There's no
   Spartan emoji, so this stands in for one next to "Go Green!". */
export default function HelmetIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Greek helmet">
      {/* crest */}
      <path d="M2.500 9.500C2.500 4.300 6.500 1 12 1s9.500 3.300 9.500 8.500h-3C18.500 6 16 4 12 4S5.500 6 5.500 9.500z" fill="#2fae72" />
      {/* helmet with a T-shaped opening */}
      <path d="M12 5.500c3.600 0 5.800 2.200 5.800 5.700 0 4.600-.9 8.300-2.800 11.800h-1.900v-8.300l3.100-.9v-1.600H7.800v1.600l3.100.9V23H9c-1.900-3.500-2.800-7.200-2.800-11.800 0-3.500 2.200-5.700 5.800-5.700z" fill="#dfe5ec" />
    </svg>
  );
}
