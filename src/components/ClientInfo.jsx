function ClientInfo({ dict, client, payment }) {
    return (
        <div className="info-grid">
            <div className="info-card">
                <h3><span className="dot"></span><span>{dict.billTo}</span></h3>
                <p className="primary-line">{client.name}</p>
                <p>{client.email}</p>
                <p>{client.phone}</p>
                <p>{client.address}</p>
            </div>

            <div className="info-card">
                <h3><span className="dot"></span><span>{dict.paymentDetails}</span></h3>
                <p><span className="label">{dict.bank}</span> {payment.bank}</p>
                <p><span className="label">{dict.accountNo}</span> {payment.accountNo}</p>
                <p><span className="label">{dict.ifsc}</span> {payment.ifsc}</p>
                <p><span className="label">{dict.upi}</span> {payment.upi}</p>
            </div>
        </div>
    );
}

export default ClientInfo;