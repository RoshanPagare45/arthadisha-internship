import { useState } from 'react';
import CompanyHeader from './components/CompanyHeader';
import ClientInfo from './components/ClientInfo';
import InvoiceTable from './components/InvoiceTable';
import InvoiceFooter from './components/InvoiceFooter';
import { translations } from './translations';
import { useInvoiceItems } from './useInvoiceItems';
import './App.css';

// ============ SHARED COMPANY + PAYMENT DATA ============
const company = {
    name: 'UrbanWear Pvt. Ltd.',
    address: 'MG Road, Pune, Maharashtra - 411001',
    phone: '+91 98765 43210',
    email: 'support@urbanwear.com',
    gstin: '27ABCDE1234F1Z5'
};

const payment = {
    bank: 'HDFC Bank, MG Road Branch',
    accountNo: '5020 0123 4567 890',
    ifsc: 'HDFC0001234',
    upi: 'urbanwear@hdfcbank'
};

// ============ INVOICE #1 DATA ============
const invoice1Meta = { invoiceNo: 'INV-2026-0001', date: '06 Aug 2026', dueDate: '20 Aug 2026' };

const invoice1Client = {
    name: 'Riya Sharma',
    email: 'riya.sharma@example.com',
    phone: '+91 91234 56789',
    address: '12 Lake View Society, Pune, Maharashtra - 411004'
};

const invoice1Items = [
    { id: 1, name: 'Classic T-Shirt', qty: 2, rate: 999 },
    { id: 2, name: 'Denim Jacket', qty: 1, rate: 2999 },
    { id: 3, name: 'Formal Suit', qty: 1, rate: 5999 },
    { id: 4, name: 'Leather Bag', qty: 1, rate: 3499 },
    { id: 5, name: 'Sneakers', qty: 2, rate: 1999 }
];

// ============ INVOICE #2 DATA (different client) ============
const invoice2Meta = { invoiceNo: 'INV-2026-0002', date: '06 Aug 2026', dueDate: '18 Aug 2026' };

const invoice2Client = {
    name: 'Arjun Mehta',
    email: 'arjun.mehta@example.com',
    phone: '+91 90123 45678',
    address: '45 Hilltop Residency, Mumbai, Maharashtra - 400058'
};

const invoice2Items = [
    { id: 1, name: 'Casual Hoodie', qty: 1, rate: 1799 },
    { id: 2, name: 'Slim Fit Jeans', qty: 2, rate: 2199 },
    { id: 3, name: 'Sports Sneakers', qty: 1, rate: 3499 },
    { id: 4, name: 'Wool Overcoat', qty: 1, rate: 6999 },
    { id: 5, name: 'Leather Wallet', qty: 1, rate: 1299 }
];

function App() {
    const [lang, setLang] = useState('en');
    const dict = translations[lang] || translations.en;

    // Two independent, fully interactive invoice states —
    // same hook, same components, different data.
    const invoice1 = useInvoiceItems(invoice1Items, dict);
    const invoice2 = useInvoiceItems(invoice2Items, dict);

    return (
        <>
            <div className="lang-bar">
                <label htmlFor="langSwitch">{dict.langLabel}</label>
                <select
                    id="langSwitch"
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                >
                    <option value="en">English</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                    <option value="mr">मराठी (Marathi)</option>
                </select>
            </div>

            <h2 className="invoice-section-label">Invoice #1</h2>
            <div className="invoice-box">
                <CompanyHeader dict={dict} company={company} meta={invoice1Meta} />
                <ClientInfo dict={dict} client={invoice1Client} payment={payment} />
                <InvoiceTable
                    items={invoice1.items}
                    dict={dict}
                    onItemChange={invoice1.onItemChange}
                    onDelete={invoice1.onDelete}
                    onAdd={invoice1.onAdd}
                />
                <InvoiceFooter
                    subtotal={invoice1.subtotal}
                    gst={invoice1.gst}
                    grandTotal={invoice1.grandTotal}
                    dict={dict}
                />
            </div>

            <h2 className="invoice-section-label">Invoice #2</h2>
            <div className="invoice-box">
                <CompanyHeader dict={dict} company={company} meta={invoice2Meta} />
                <ClientInfo dict={dict} client={invoice2Client} payment={payment} />
                <InvoiceTable
                    items={invoice2.items}
                    dict={dict}
                    onItemChange={invoice2.onItemChange}
                    onDelete={invoice2.onDelete}
                    onAdd={invoice2.onAdd}
                />
                <InvoiceFooter
                    subtotal={invoice2.subtotal}
                    gst={invoice2.gst}
                    grandTotal={invoice2.grandTotal}
                    dict={dict}
                />
            </div>
        </>
    );
}

export default App;