import { User, Package, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {" "}
      <div className="flex flex-col md:flex-row gap-8">
        {" "}
        {/* Sidebar */}{" "}
        <aside className="w-full md:w-64 flex-shrink-0">
          {" "}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm sticky top-24">
            {" "}
            <div className="flex items-center gap-4 mb-8">
              {" "}
              <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold text-lg">
                {" "}
                JD{" "}
              </div>{" "}
              <div>
                {" "}
                <h2 className="font-bold">John Doe</h2>{" "}
                <p className="text-xs text-slate-500">john@example.com</p>{" "}
              </div>{" "}
            </div>{" "}
            <nav className="space-y-2">
              {" "}
              <a
                href="#"
                className="flex items-center gap-3 px-4 py-2.5 bg-primary-50 text-primary-700 rounded-lg font-medium"
              >
                {" "}
                <Package className="w-5 h-5" /> Orders{" "}
              </a>{" "}
              <a
                href="#"
                className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-colors"
              >
                {" "}
                <User className="w-5 h-5" /> Profile{" "}
              </a>{" "}
              <a
                href="#"
                className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-colors"
              >
                {" "}
                <Settings className="w-5 h-5" /> Settings{" "}
              </a>{" "}
              <hr className="my-4 border-border" />{" "}
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors">
                {" "}
                <LogOut className="w-5 h-5" /> Sign Out{" "}
              </button>{" "}
            </nav>{" "}
          </div>{" "}
        </aside>{" "}
        {/* Main Content */}{" "}
        <div className="flex-1">
          {" "}
          <h1 className="text-2xl font-bold mb-6">Recent Orders</h1>{" "}
          <div className="space-y-4">
            {" "}
            {/* Mock Order */}{" "}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
              {" "}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4 pb-4 border-b border-border">
                {" "}
                <div>
                  {" "}
                  <p className="text-sm text-slate-500">
                    Order{" "}
                    <span className="text-foreground font-medium">
                      #ORD-94218
                    </span>
                  </p>{" "}
                  <p className="text-xs text-slate-500 mt-1">
                    Placed on October 24, 2024
                  </p>{" "}
                </div>{" "}
                <div className="text-left sm:text-right">
                  {" "}
                  <p className="font-bold text-lg">$249.00</p>{" "}
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 mt-1">
                    {" "}
                    Delivered{" "}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              <div className="flex items-center gap-4">
                {" "}
                <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden">
                  {" "}
                  <img
                    src="https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=100&q=80"
                    alt="AirPods"
                    className="w-full h-full object-cover"
                  />{" "}
                </div>{" "}
                <div className="flex-1">
                  {" "}
                  <h4 className="font-medium">AirPods Pro 2</h4>{" "}
                  <p className="text-sm text-slate-500">Qty: 1</p>{" "}
                </div>{" "}
                <Button variant="outline" size="sm">
                  View Invoice
                </Button>{" "}
              </div>{" "}
            </div>{" "}
            {/* Empty State Mock for demonstration */}{" "}
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm text-center">
              {" "}
              <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />{" "}
              <h3 className="font-medium text-lg">No more orders</h3>{" "}
              <p className="text-slate-500 text-sm mt-1">
                When you place orders, they will appear here.
              </p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
