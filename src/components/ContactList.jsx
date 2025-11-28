import React from 'react'

// Functional component: renders list of contacts passed via props
export default function ContactList({ contacts = [] }) {
  return (
    <div>
      <h2>Contacts ({contacts.length})</h2>
      {contacts.length === 0 ? (
        <p>No contacts yet. Add some!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {contacts.map((c, idx) => (
            <li key={idx} style={{ marginBottom: 12, borderBottom: '1px solid #eee', paddingBottom: 8 }}>
              <strong>{c.name}</strong>
              <div>Email: <a href={`mailto:${c.email}`}>{c.email}</a></div>
              <div>Phone: {c.phone}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
