import React from 'react'

// Class component: manages name, phone, email via state
export default class ContactForm extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      name: '',
      phone: '',
      email: ''
    }
  }

  handleChange = (e) => {
    const { name, value } = e.target
    this.setState({ [name]: value })
  }

  handleAdd = (e) => {
    e.preventDefault()
    const { name, phone, email } = this.state
    if (!name.trim() || !email.trim()) {
      alert('Please provide at least a name and email')
      return
    }

    const contact = { name, phone, email }
    this.props.onAdd(contact)

    // reset state
    this.setState({ name: '', phone: '', email: '' })
  }

  render() {
    const { name, phone, email } = this.state

    const formStyle = {
      maxWidth: 480,
      padding: 16,
      border: '1px solid #ddd',
      borderRadius: 6,
      background: '#fafafa'
    }

    const inputStyle = {
      display: 'block',
      width: '100%',
      padding: '8px 10px',
      marginBottom: 12,
      borderRadius: 4,
      border: '1px solid #ccc'
    }

    return (
      <div>
        <h2>Add Contact</h2>
        <form style={formStyle} onSubmit={this.handleAdd}>
          <label>
            Name
            <input name="name" value={name} onChange={this.handleChange} style={inputStyle} placeholder="Full name" />
          </label>

          <label>
            Phone
            <input name="phone" value={phone} onChange={this.handleChange} style={inputStyle} placeholder="Phone number" />
          </label>

          <label>
            Email
            <input name="email" value={email} onChange={this.handleChange} style={inputStyle} placeholder="Email address" />
          </label>

          <button type="submit" style={{ padding: '8px 14px', borderRadius: 4, cursor: 'pointer' }}>Add Contact</button>
        </form>
      </div>
    )
  }
}
