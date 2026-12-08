import { Button } from "./ui/Button";
import { Price } from "./CurrencyProvider";

/** Mobile-only bar. Replaces the bottom navigation on product pages. */
export function StickyBookingBar({ priceTHB }: { priceTHB: number }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-white/95 px-4 pt-3 backdrop-blur md:hidden" style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}>
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <div className="min-w-0 shrink-0 whitespace-nowrap"><span className="min-[340px]:hidden"><Price thb={priceTHB} prefix="" perPerson={false} /></span><span className="hidden min-[340px]:inline"><Price thb={priceTHB} perPerson /></span></div>
        <Button href="#booking" variant="booking" className="min-w-0 !px-3 max-[340px]:!text-sm">Check availability</Button>
      </div>
    </div>
  );
}
