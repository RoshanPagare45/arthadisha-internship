function CompanyHeader({ dict, company, meta }) {
    return (
        <div className="header">
            <div className="header-pattern"></div>
            <div className="header-lines"></div>

            <div className="header-top">
                <div className="company-info">
                    <div className="logo"><span>UW</span></div>
                    <div>
                        <h1>{company.name}</h1>
                        <p className="contact-line">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            {company.address}
                        </p>
                        <p className="contact-line">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8 10.1a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z" />
                            </svg>
                            {company.phone}
                        </p>
                        <p className="contact-line">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 4h16v16H4z" stroke="none" />
                                <path d="M22 6l-10 7L2 6" />
                                <rect x="2" y="4" width="20" height="16" rx="2" />
                            </svg>
                            {company.email}
                        </p>
                        <p className="gst-line"><span>{dict.gstin}</span>: {company.gstin}</p>
                    </div>
                </div>

                <div className="invoice-meta">
                    <h2>{dict.invoice}</h2>
                    <div className="meta-row"><span>{dict.invoiceNo}</span><strong>{meta.invoiceNo}</strong></div>
                    <div className="meta-row"><span>{dict.date}</span><strong>{meta.date}</strong></div>
                    <div className="meta-row"><span>{dict.dueDate}</span><strong>{meta.dueDate}</strong></div>
                </div>
            </div>
        </div>
    );
}

export default CompanyHeader;