import { useState, useRef } from 'react';

const GST_RATE = 0.18;

export function useInvoiceItems(initialItems, dict) {
    const [items, setItems] = useState(initialItems);
    const nextId = useRef(initialItems.length + 1);

    const onItemChange = (id, field, value) => {
        setItems(prev =>
            prev.map(item => (item.id === id ? { ...item, [field]: value } : item))
        );
    };

    const onDelete = (id) => {
        setItems(prev => (prev.length > 1 ? prev.filter(item => item.id !== id) : prev));
    };

    const onAdd = () => {
        setItems(prev => [
            ...prev,
            { id: nextId.current++, name: dict.newItem, qty: 1, rate: 0 }
        ]);
    };

    const subtotal = items.reduce(
        (sum, item) => sum + (parseFloat(item.qty) || 0) * (parseFloat(item.rate) || 0),
        0
    );
    const gst = subtotal * GST_RATE;
    const grandTotal = subtotal + gst;

    return { items, onItemChange, onDelete, onAdd, subtotal, gst, grandTotal };
}