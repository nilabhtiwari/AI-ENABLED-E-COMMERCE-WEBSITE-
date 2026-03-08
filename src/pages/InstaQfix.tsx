import { Wrench, PhoneCall, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
const providers = [
  {
    id: 1,
    name: "Rajesh Mechanics",
    profession: "Car Mechanic",
    active: true,
    phone: "+91 9876543210",
    area: "Downtown / Main Square",
    rating: 4.8,
  },
  {
    id: 2,
    name: "ElectroFix Pro",
    profession: "Electrician",
    active: true,
    phone: "+91 8765432109",
    area: "Sector 4, North Block",
    rating: 4.6,
  },
  {
    id: 3,
    name: "QuickSpanner Auto",
    profession: "Auto Repair",
    active: false,
    phone: "+91 7654321098",
    area: "West End Industrial",
    rating: 4.9,
  },
  {
    id: 4,
    name: "HomeWire Solutions",
    profession: "Electrician",
    active: true,
    phone: "+91 6543210987",
    area: "East Avenue",
    rating: 4.5,
  },
];
export default function InstaQfix() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {" "}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        {" "}
        <div>
          {" "}
          <h1 className="text-3xl font-display font-bold text-foreground flex items-center gap-2">
            {" "}
            <Wrench className="w-8 h-8 text-primary-500" /> Insta Qfix
            Directory{" "}
          </h1>{" "}
          <p className="text-slate-500 mt-2">
            Find trusted local mechanics and electricians near you.
          </p>{" "}
        </div>{" "}
        <div className="mt-4 md:mt-0 flex gap-2">
          {" "}
          <Button variant="outline" className="rounded-full">
            All Pros
          </Button>{" "}
          <Button variant="secondary" className="rounded-full">
            Mechanics
          </Button>{" "}
          <Button variant="secondary" className="rounded-full">
            Electricians
          </Button>{" "}
        </div>{" "}
      </div>{" "}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {" "}
        {providers.map((pro) => (
          <div
            key={pro.id}
            className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            {" "}
            <div className="flex justify-between items-start mb-4">
              {" "}
              <div>
                {" "}
                <h3 className="text-lg font-bold text-foreground">
                  {pro.name}
                </h3>{" "}
                <p className="text-sm font-medium text-primary-600">
                  {pro.profession}
                </p>{" "}
              </div>{" "}
              <div className="bg-slate-100 dark:bg-slate-800 px-2 py-1 flex items-center gap-1 rounded font-bold text-sm">
                {" "}
                ⭐ {pro.rating}{" "}
              </div>{" "}
            </div>{" "}
            <div className="space-y-3 mb-6">
              {" "}
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                {" "}
                <MapPin className="w-4 h-4" /> <span>{pro.area}</span>{" "}
              </div>{" "}
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                {" "}
                <div
                  className={`w-3 h-3 rounded-full ${pro.active ? "bg-emerald-500" : "bg-red-500"}`}
                />{" "}
                <span>
                  {pro.active ? "Available Now" : "Busy / Closed"}
                </span>{" "}
              </div>{" "}
            </div>{" "}
            <Button className="w-full flex items-center justify-center gap-2">
              {" "}
              <PhoneCall className="w-4 h-4" /> Call: {pro.phone}{" "}
            </Button>{" "}
          </div>
        ))}{" "}
      </div>{" "}
    </div>
  );
}
