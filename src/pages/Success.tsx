import { Link } from 'react-router-dom';
import { CheckCircle, Download, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import jsPDF from 'jspdf';

export default function Success() {
    const generateInvoice = () => {
        const doc = new jsPDF();
        doc.setFontSize(22);
        doc.text("DIRACT", 20, 20);
        doc.setFontSize(16);
        doc.text("Invoice / Receipt", 20, 30);
        doc.setFontSize(12);
        doc.text("Thank you for your purchase!", 20, 45);
        doc.text("Order ID: #" + Math.random().toString(36).substring(2, 10).toUpperCase(), 20, 55);
        doc.save("diract-invoice.pdf");
    };

    return (
        <div className="max-w-xl mx-auto px-4 py-24 text-center">
            <CheckCircle className="w-20 h-20 mx-auto text-emerald-500 mb-6" />
            <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
            <p className="text-slate-600 mb-8">Your order has been processed. You will receive an email confirmation shortly.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button onClick={generateInvoice} className="flex gap-2" size="lg">
                    <Download className="w-5 h-5" /> Download PDF Invoice
                </Button>
                <Button variant="outline" asChild className="flex gap-2" size="lg">
                    <Link to="/"><Home className="w-5 h-5" /> Return Home</Link>
                </Button>
            </div>
        </div>
    );
}
