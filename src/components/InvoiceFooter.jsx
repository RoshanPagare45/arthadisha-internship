function InvoiceFooter({ subtotal, gst, grandTotal, dict }) {
    const format = (value) =>
        '₹' + value.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    return (
        <>
            <div className="totals-wrapper">
                <div className="totals">
                    <div className="totals-sheen"></div>
                    <div className="totals-row">
                        <span>{dict.subtotal}</span>
                        <span>{format(subtotal)}</span>
                    </div>
                    <div className="totals-row">
                        <span>{dict.gst}</span>
                        <span>{format(gst)}</span>
                    </div>
                    <div className="totals-row grand-total">
                        <span>{dict.grandTotal}</span>
                        <span>{format(grandTotal)}</span>
                    </div>
                </div>
            </div>

            <div className="footer-note">
                <p>{dict.thankYou}</p>
            </div>
        </>
    );
}

export default InvoiceFooter;