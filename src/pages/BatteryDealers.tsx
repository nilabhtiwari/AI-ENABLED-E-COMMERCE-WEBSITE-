import { Battery, PhoneCall, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
const dealers = [
  {
    id: 1,
    name: "PowerStart Autocare",
    type: "Car & Truck Batteries",
    phone: "+91 9988776655",
    area: "All City Coverage (Free Delivery)",
    inStock: true,
  },
  {
    id: 2,
    name: "Exide Premium Distributor",
    type: "Car Batteries Only",
    phone: "+91 8877665544",
    area: "Downtown & Suburbs",
    inStock: true,
  },
  {
    id: 3,
    name: "HeavyDuty Sparks",
    type: "Truck & Commercial",
    phone: "+91 7766554433",
    area: "Highway NH-1",
    inStock: false,
  },
  {
    id: 4,
    name: "City Voltage Points",
    type: "Car & Bike Batteries",
    phone: "+91 6655443322",
    area: "Sector 4, North",
    inStock: true,
  },
];
export default function BatteryDealers() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {" "}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        {" "}
        <div>
          {" "}
          <h1 className="text-3xl font-display font-bold text-foreground flex items-center gap-2">
            {" "}
            <Battery className="w-8 h-8 text-primary-500" /> Battery Dealers &
            Delivery{" "}
          </h1>{" "}
          <p className="text-slate-500 mt-2">
            Get emergency car and truck batteries delivered directly to your
            location.
          </p>{" "}
        </div>{" "}
      </div>{" "}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {" "}
        {dealers.map((dealer) => (
          <div
            key={dealer.id}
            className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:border-primary-500 transition-colors flex flex-col"
          >
            {" "}
            <div className="flex justify-between items-start mb-4">
              {" "}
              <div>
                {" "}
                <h3 className="text-lg font-bold text-foreground">
                  {dealer.name}
                </h3>{" "}
                <p className="text-sm font-medium text-slate-500">
                  {dealer.type}
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className="flex-grow space-y-3 mb-6">
              {" "}
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                {" "}
                <MapPin className="w-4 h-4 text-primary-500" />{" "}
                <span>{dealer.area}</span>{" "}
              </div>{" "}
              <div className="flex items-center gap-3 text-sm font-medium">
                {" "}
                {dealer.inStock ? (
                  <span className="text-emerald-500 flex items-center gap-1">
                    Available for delivery
                  </span>
                ) : (
                  <span className="text-red-500 flex items-center gap-1">
                    Currently Out of Stock
                  </span>
                )}{" "}
              </div>{" "}
            </div>{" "}
            <Button
              className="w-full flex items-center justify-center gap-2 mt-auto"
              variant={dealer.inStock ? "primary" : "outline"}
              disabled={!dealer.inStock}
            >
              {" "}
              <PhoneCall className="w-4 h-4" /> {dealer.phone}{" "}
            </Button>{" "}
          </div>
        ))}{" "}
      </div>{" "}
    </div>
  );
}
