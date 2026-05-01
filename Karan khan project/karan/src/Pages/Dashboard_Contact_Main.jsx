import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api';

export default function Dashboard_Contact_Main() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedContact, setSelectedContact] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`${API_URL}/contacts`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      setContacts(data.contacts || []);
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    
    try {
      const response = await fetch(`${API_URL}/contacts/${id}`, { method: 'DELETE' });
      
      if (!response.ok) throw new Error('Failed to delete');
      
      await fetchContacts();
      showMessage('Message deleted successfully!');
    } catch (err) {
      alert('Failed to delete message: ' + err.message);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`${API_URL}/contacts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (!response.ok) throw new Error('Failed to update');
      
      await fetchContacts();
      showMessage('Status updated successfully!');
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    }
  };

  const showMessage = (msg) => {
    setSuccessMessage(msg);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Filter contacts
  const filtered = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || contact.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: contacts.length,
    new: contacts.filter(c => c.status === 'new').length,
    read: contacts.filter(c => c.status === 'read').length,
    replied: contacts.filter(c => c.status === 'replied').length
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '3px solid #f3f3f3',
          borderTop: '3px solid #c41e3a',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 20px'
        }} />
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        <p>Loading contact messages...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: '#c41e3a' }}>
        <p>❌ Error: {error}</p>
        <button 
          onClick={fetchContacts}
          style={{ marginTop: '20px', padding: '10px 20px', background: '#c41e3a', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      {/* Success Message */}
      {showSuccess && (
        <div style={{
          marginBottom: '20px',
          background: '#d4edda',
          border: '1px solid #c3e6cb',
          borderRadius: '6px',
          padding: '12px 16px',
          color: '#155724'
        }}>
          ✅ {successMessage}
        </div>
      )}

      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ marginBottom: '8px', color: '#111' }}>📧 Contact Messages</h2>
        <p style={{ color: '#666', margin: 0 }}>View and manage all messages from visitors</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div style={{ background: 'white', padding: '16px', borderRadius: '8px', border: '1px solid #ebebeb' }}>
          <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>TOTAL MESSAGES</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#111' }}>{stats.total}</div>
        </div>
        <div style={{ background: 'white', padding: '16px', borderRadius: '8px', border: '1px solid #ebebeb' }}>
          <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>NEW</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#c41e3a' }}>{stats.new}</div>
        </div>
        <div style={{ background: 'white', padding: '16px', borderRadius: '8px', border: '1px solid #ebebeb' }}>
          <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>READ</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#2196f3' }}>{stats.read}</div>
        </div>
        <div style={{ background: 'white', padding: '16px', borderRadius: '8px', border: '1px solid #ebebeb' }}>
          <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>REPLIED</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#4caf50' }}>{stats.replied}</div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            minWidth: '250px',
            padding: '10px 12px',
            border: '1px solid #ddd',
            borderRadius: '6px',
            fontSize: '14px'
          }}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: '10px 12px',
            border: '1px solid #ddd',
            borderRadius: '6px',
            fontSize: '14px',
            background: 'white'
          }}
        >
          <option value="all">All Status</option>
          <option value="new">New</option>
          <option value="read">Read</option>
          <option value="replied">Replied</option>
        </select>
      </div>

      {/* Messages Table */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', background: 'white', borderRadius: '8px' }}>
          <p style={{ color: '#999' }}>No messages found</p>
        </div>
      ) : (
        <div style={{ background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f9f9f9', borderBottom: '1px solid #ebebeb' }}>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#666', textTransform: 'uppercase' }}>Name</th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#666', textTransform: 'uppercase' }}>Email</th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#666', textTransform: 'uppercase' }}>Subject</th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#666', textTransform: 'uppercase' }}>Status</th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#666', textTransform: 'uppercase' }}>Date</th>
                  <th style={{ padding: '16px', textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#666', textTransform: 'uppercase' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((contact) => (
                  <tr key={contact.id} style={{ borderBottom: '1px solid #ebebeb', hover: { background: '#f9f9f9' } }}>
                    <td style={{ padding: '16px', fontSize: '14px', color: '#111', fontWeight: '500' }}>{contact.name}</td>
                    <td style={{ padding: '16px', fontSize: '14px', color: '#666' }}>{contact.email}</td>
                    <td style={{ padding: '16px', fontSize: '14px', color: '#666', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{contact.subject || '—'}</td>
                    <td style={{ padding: '16px' }}>
                      <select
                        value={contact.status}
                        onChange={(e) => handleStatusChange(contact.id, e.target.value)}
                        style={{
                          padding: '6px 10px',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                          fontSize: '12px',
                          background: contact.status === 'new' ? '#ffebee' : contact.status === 'read' ? '#e3f2fd' : '#e8f5e9',
                          color: contact.status === 'new' ? '#c41e3a' : contact.status === 'read' ? '#2196f3' : '#4caf50',
                          fontWeight: '500',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="new">New</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                      </select>
                    </td>
                    <td style={{ padding: '16px', fontSize: '13px', color: '#999' }}>
                      {new Date(contact.created_at).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      <button
                        onClick={() => setSelectedContact(contact)}
                        style={{
                          marginRight: '8px',
                          padding: '6px 12px',
                          background: '#2196f3',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDelete(contact.id)}
                        style={{
                          padding: '6px 12px',
                          background: '#f44336',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Message Detail Modal */}
      {selectedContact && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '24px',
            maxWidth: '500px',
            width: '100%',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
          }}>
            <h3 style={{ marginBottom: '16px', color: '#111' }}>Message Details</h3>
            
            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px' }}>FROM</p>
              <p style={{ margin: '0', fontSize: '14px', fontWeight: '500', color: '#111' }}>{selectedContact.name}</p>
              <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#666' }}>{selectedContact.email}</p>
            </div>

            {selectedContact.subject && (
              <div style={{ marginBottom: '16px' }}>
                <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px' }}>SUBJECT</p>
                <p style={{ margin: '0', fontSize: '14px', color: '#111' }}>{selectedContact.subject}</p>
              </div>
            )}

            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px' }}>MESSAGE</p>
              <p style={{ margin: '0', fontSize: '14px', color: '#333', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{selectedContact.message}</p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '12px', color: '#999', margin: '0 0 4px' }}>RECEIVED</p>
              <p style={{ margin: '0', fontSize: '13px', color: '#666' }}>
                {new Date(selectedContact.created_at).toLocaleString()}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setSelectedContact(null)}
                style={{
                  padding: '10px 20px',
                  background: '#f0f0f0',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
