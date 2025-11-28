import React, { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import Footer from './components/Footer'

const headerStyle = {
  padding: '16px',
  backgroundColor: '#282c34',
  color: 'white',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
}

export default function App() {
  const [contacts, setContacts] = useState([])

  const addContact = (contact) => {
    setContacts(prev => [...prev, contact])
    console.log(`Added contact: ${contact.name} <${contact.email}>`)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={headerStyle}>
        <div>
          <h1 style={{ margin: 0 }}>Contact Manager</h1>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>Keep your contacts organized</p>
        </div>
        <nav>
          <Link to="/" style={{ color: 'white', marginRight: 12 }}>Add Contact</Link>
          <Link to="/contacts" style={{ color: 'white' }}>Contact List</Link>
        </nav>
      </header>

      <main style={{ padding: 20, flex: 1 }}>
        <Routes>
          <Route path="/" element={<ContactForm onAdd={addContact} />} />
          <Route path="/contacts" element={<ContactList contacts={contacts} />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
