import { Button } from "./ui/Button";
import { Price } from "./CurrencyProvider";

/** Mobile-only bar. Replaces the bottom navigation on product pages. */
export function StickyBookingBar({ priceTHB }: { priceTHB: number }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-white/95 px-4 pt-3 backdrop-blur md:hidden" style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}>
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <Price thb={priceTHB} perPerson />
        <Button href="#booking" variant="booking">Check availability</Button>
      </div>
    </div>
  );
}
