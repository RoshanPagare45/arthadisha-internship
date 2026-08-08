import { useState } from 'react';

export default function SimpleForm() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const [submittedData, setSubmittedData] = useState(null);

    function handleSubmit(event) {
        event.preventDefault();

        setSubmittedData({
            name: name,
            email: email,
            message: message
        });

        setName('');
        setEmail('');
        setMessage('');
    }

    return (
        <div>
            <h2>Simple Form</h2>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <textarea
                        placeholder="Message"
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                    />
                </div>

                <button type="submit">Submit</button>
            </form>

            {submittedData && (
                <div style={{ marginTop: '25px' }}>
                    <h3>Submitted Data</h3>

                    <p>Name: {submittedData.name}</p>
                    <p>Email: {submittedData.email}</p>
                    <p>Message: {submittedData.message}</p>
                </div>
            )}
        </div>
    );
}