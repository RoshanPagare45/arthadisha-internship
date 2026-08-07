import { useState, useEffect } from 'react';

function InvoiceTable({ items, dict, onItemChange, onDelete, onAdd }) {
    const [flashingRow, setFlashingRow] = useState(null);

    useEffect(() => {
        if (flashingRow === null) return;
        const timer = setTimeout(() => setFlashingRow(null), 350);
        return () => clearTimeout(timer);
    }, [flashingRow]);

    const handleNumberChange = (id, field, value) => {
        onItemChange(id, field, value);
        setFlashingRow(id);
    };

    return (
        <div className="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>{dict.item}</th>
                        <th>{dict.quantity}</th>
                        <th>{dict.rate}</th>
                        <th>{dict.amount}</th>
                        <th className="action-col"></th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(item => {
                        const amount = (parseFloat(item.qty) || 0) * (parseFloat(item.rate) || 0);
                        const formattedAmount = amount.toLocaleString('en-IN', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        });

                        return (
                            <tr key={item.id}>
                                <td data-label={dict.item}>
                                    <input
                                        type="text"
                                        className="item-name"
                                        value={item.name}
                                        onChange={(e) => onItemChange(item.id, 'name', e.target.value)}
                                    />
                                </td>
                                <td data-label={dict.quantity}>
                                    <input
                                        type="number"
                                        className="qty"
                                        min="0"
                                        value={item.qty}
                                        onChange={(e) => handleNumberChange(item.id, 'qty', e.target.value)}
                                    />
                                </td>
                                <td data-label={dict.rate}>
                                    <input
                                        type="number"
                                        className="rate"
                                        min="0"
                                        value={item.rate}
                                        onChange={(e) => handleNumberChange(item.id, 'rate', e.target.value)}
                                    />
                                </td>
                                <td
                                    data-label={dict.amount}
                                    className={flashingRow === item.id ? 'amount flash' : 'amount'}
                                >
                                    {formattedAmount}
                                </td>
                                <td data-label="" className="action-col">
                                    <button
                                        className="delete-btn"
                                        title={dict.removeItem}
                                        onClick={() => onDelete(item.id)}
                                    >
                                        ×
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            <button className="add-item-btn" onClick={onAdd}>{dict.addItem}</button>
        </div>
    );
}

export default InvoiceTable; 