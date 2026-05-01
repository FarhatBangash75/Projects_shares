import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const API_URL = "http://localhost:5000/api";

export default function ContactMessages() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/contact`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setContacts(data);
    } catch (err) {
      console.error(err);
      setError("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}/contact/${id}`, { method: "DELETE" });
      if (res.ok) {
        setContacts(contacts.filter(c => c.id !== id));
        setDeleteConfirm(null);
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: contacts.length,
    today: contacts.filter(c => new Date(c.created_at).toDateString() === new Date().toDateString()).length,
    recent: contacts.slice(0, 5)
  };

  // Sidebar Component - Matching Dashboard_Blog style (white background, subtle borders)
  function Sidebar() {
    const navigate = useNavigate();
    const handleLogout = () => navigate('/login');
    
    return (
      <aside style={{
        width: '260px',
        background: '#ffffff',
        borderRight: '1px solid #eef2f6',
        position: 'fixed',
        height: '100vh',
        overflowY: 'auto',
        zIndex: 100
      }}>
        <div style={{
          padding: '24px 20px',
          borderBottom: '1px solid #eef2f6'
        }}>
          <h2 style={{
            fontSize: '22px',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            color: '#1e293b',
            margin: 0
          }}>Dashboard</h2>
          <p style={{
            fontSize: '11px',
            color: '#64748b',
            fontWeight: 500,
            marginTop: '4px'
          }}>Admin Panel</p>
        </div>
        
        <nav style={{
          padding: '16px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}>
          <Link to="/dashboard" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 14px',
            color: '#475569',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 500,
            transition: 'all 0.2s'
          }} onMouseEnter={e => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#1e293b'; }}
             onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569'; }}>
            <span style={{ fontSize: '16px' }}>🏠</span>
            <span>Home</span>
          </Link>
          
          <Link to="/Dashboard_Shop" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 14px',
            color: '#475569',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 500,
            transition: 'all 0.2s'
          }} onMouseEnter={e => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#1e293b'; }}
             onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569'; }}>
            <span style={{ fontSize: '16px' }}>🛍️</span>
            <span>Shop</span>
          </Link>
          
          <Link to="/Dashboard_Blog" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 14px',
            color: '#475569',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 500,
            transition: 'all 0.2s'
          }} onMouseEnter={e => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#1e293b'; }}
             onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569'; }}>
            <span style={{ fontSize: '16px' }}>📝</span>
            <span>Blog</span>
          </Link>
          
          <Link to="/Home_product" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 14px',
            color: '#475569',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 500,
            transition: 'all 0.2s'
          }} onMouseEnter={e => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#1e293b'; }}
             onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569'; }}>
            <span style={{ fontSize: '16px' }}>🏠</span>
            <span>Home_Products</span>
          </Link>
          
          <Link to="/Dashboard_Contact" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 14px',
            background: '#f1f5f9',
            color: '#1e293b',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 500
          }}>
            <span style={{ fontSize: '16px' }}>📧</span>
            <span>Contact</span>
          </Link>
        </nav>
        
        <button onClick={handleLogout} style={{
          margin: '16px 12px',
          padding: '8px 14px',
          background: '#fef2f2',
          border: 'none',
          color: '#dc2626',
          borderRadius: '8px',
          cursor: 'pointer',
          width: 'calc(100% - 24px)',
          fontSize: '13px',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          transition: 'all 0.2s'
        }} onMouseEnter={e => { e.currentTarget.style.background = '#fee2e2'; }}
           onMouseLeave={e => { e.currentTarget.style.background = '#fef2f2'; }}>
          <span style={{ fontSize: '16px' }}>🚪</span>
          Logout
        </button>
      </aside>
    );
  }

  // Main Content
  const MainContent = () => (
    <div style={{ marginLeft: '260px', minHeight: '100vh', background: '#f5f7fb' }}>
      {/* Header */}
      <div style={{
        background: 'white',
        padding: '12px 28px',
        borderBottom: '1px solid #eef2f6',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: '#1e293b' }}>
            Contact Messages
          </h1>
          <p style={{ margin: '2px 0 0', color: '#64748b', fontSize: '12px' }}>
            Manage and respond to customer inquiries
          </p>
        </div>
        <div>
          <button style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', padding: '6px', borderRadius: '8px', color: '#64748b' }}>🔔</button>
          <button style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', padding: '6px', borderRadius: '8px', marginLeft: '6px', color: '#64748b' }}>⚙️</button>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ padding: '20px 28px', display: 'flex', gap: '16px' }}>
        <div style={{
          background: 'white',
          padding: '16px 20px',
          borderRadius: '12px',
          flex: 1,
          border: '1px solid #eef2f6',
          borderLeft: '3px solid #dc2626'
        }}>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '6px' }}>Total Messages</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{stats.total}</div>
        </div>
        <div style={{
          background: 'white',
          padding: '16px 20px',
          borderRadius: '12px',
          flex: 1,
          border: '1px solid #eef2f6',
          borderLeft: '3px solid #10b981'
        }}>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '6px' }}>Today's Messages</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{stats.today}</div>
        </div>
        <div style={{
          background: 'white',
          padding: '16px 20px',
          borderRadius: '12px',
          flex: 1,
          border: '1px solid #eef2f6',
          borderLeft: '3px solid #f59e0b'
        }}>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '6px' }}>Unread</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>0</div>
        </div>
      </div>

      {/* Search and Filter */}
      <div style={{ padding: '0 28px 20px 28px' }}>
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '16px 20px',
          border: '1px solid #eef2f6'
        }}>
          <div style={{ marginBottom: '16px' }}>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '14px' }}>🔍</span>
              <input
                type="text"
                placeholder="Search by name, email, or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px 10px 36px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  fontSize: '13px',
                  outline: 'none',
                  transition: 'all 0.2s'
                }}
                onFocus={e => e.currentTarget.style.borderColor = '#3b82f6'}
                onBlur={e => e.currentTarget.style.borderColor = '#e2e8f0'}
              />
            </div>
          </div>

          {/* Messages Table */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                border: '2px solid #e2e8f0',
                borderTop: '2px solid #3b82f6',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 16px'
              }} />
              <p style={{ color: '#64748b', fontSize: '13px' }}>Loading messages...</p>
            </div>
          ) : error ? (
            <div style={{
              background: '#fef2f2',
              color: '#dc2626',
              padding: '16px',
              borderRadius: '10px',
              textAlign: 'center',
              fontSize: '13px'
            }}>
              {error}
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '13px'
              }}>
                <thead>
                  <tr style={{
                    background: '#f8fafc',
                    borderBottom: '1px solid #eef2f6'
                  }}>
                    <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600, color: '#475569' }}>ID</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600, color: '#475569' }}>Name</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600, color: '#475569' }}>Email</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600, color: '#475569' }}>Subject</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600, color: '#475569' }}>Message</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600, color: '#475569' }}>Date</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontWeight: 600, color: '#475569' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContacts.length > 0 ? (
                    filteredContacts.map((contact) => (
                      <tr key={contact.id} style={{
                        borderBottom: '1px solid #eef2f6',
                        transition: 'background 0.2s',
                        cursor: 'pointer'
                      }} onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                         onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                        <td style={{ padding: '12px', color: '#64748b' }}>{contact.id}</td>
                        <td style={{ padding: '12px', fontWeight: 500, color: '#1e293b' }}>{contact.name}</td>
                        <td style={{ padding: '12px', color: '#64748b' }}>{contact.email}</td>
                        <td style={{ padding: '12px', color: '#64748b' }}>
                          <span style={{
                            background: '#f1f5f9',
                            padding: '4px 8px',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontWeight: 500,
                            color: '#475569'
                          }}>
                            {contact.subject}
                          </span>
                        </td>
                        <td style={{ padding: '12px', color: '#64748b', maxWidth: '250px' }}>
                          <div style={{
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}>
                            {contact.message.length > 50 ? contact.message.substring(0, 50) + '...' : contact.message}
                          </div>
                        </td>
                        <td style={{ padding: '12px', color: '#64748b', fontSize: '11px' }}>
                          {new Date(contact.created_at).toLocaleDateString()}
                        </td>
                        <td style={{ padding: '12px', textAlign: 'center' }}>
                          <button
                            onClick={() => setSelectedMessage(contact)}
                            style={{
                              padding: '5px 10px',
                              marginRight: '6px',
                              background: '#3b82f6',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              fontSize: '11px',
                              fontWeight: 500
                            }}
                          >
                            View
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(contact.id)}
                            style={{
                              padding: '5px 10px',
                              background: '#fef2f2',
                              color: '#dc2626',
                              border: 'none',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              fontSize: '11px',
                              fontWeight: 500
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" style={{ padding: '60px 20px', textAlign: 'center', color: '#94a3b8', fontSize: '13px' }}>
                        No messages found
                      </td>
                    </tr>
                  )}
                </tbody>
               </table>
            </div>
          )}
        </div>
      </div>

      {/* Message Detail Modal */}
      {selectedMessage && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000
        }} onClick={() => setSelectedMessage(null)}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            maxWidth: '550px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto',
            padding: '24px'
          }} onClick={e => e.stopPropagation()}>
            <h3 style={{ marginTop: 0, color: '#1e293b', fontSize: '18px', fontWeight: 600 }}>Message Details</h3>
            <div style={{ marginBottom: '12px' }}><strong style={{ color: '#475569' }}>Name:</strong> <span style={{ color: '#1e293b' }}>{selectedMessage.name}</span></div>
            <div style={{ marginBottom: '12px' }}><strong style={{ color: '#475569' }}>Email:</strong> <span style={{ color: '#1e293b' }}>{selectedMessage.email}</span></div>
            <div style={{ marginBottom: '12px' }}><strong style={{ color: '#475569' }}>Subject:</strong> <span style={{ color: '#1e293b' }}>{selectedMessage.subject}</span></div>
            <div style={{ marginBottom: '12px' }}><strong style={{ color: '#475569' }}>Date:</strong> <span style={{ color: '#1e293b' }}>{new Date(selectedMessage.created_at).toLocaleString()}</span></div>
            <div><strong style={{ color: '#475569' }}>Message:</strong></div>
            <div style={{
              background: '#f8fafc',
              padding: '14px',
              borderRadius: '10px',
              marginTop: '8px',
              whiteSpace: 'pre-wrap',
              fontSize: '13px',
              color: '#334155'
            }}>{selectedMessage.message}</div>
            <button onClick={() => setSelectedMessage(null)} style={{
              marginTop: '20px',
              padding: '8px 20px',
              background: '#0f172a',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: 500
            }}>Close</button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000
        }} onClick={() => setDeleteConfirm(null)}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            maxWidth: '350px',
            textAlign: 'center'
          }} onClick={e => e.stopPropagation()}>
            <h3 style={{ marginTop: 0, fontSize: '18px', fontWeight: 600, color: '#1e293b' }}>Confirm Delete</h3>
            <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '20px' }}>Are you sure you want to delete this message?</p>
            <div>
              <button onClick={() => handleDelete(deleteConfirm)} style={{
                padding: '8px 18px',
                marginRight: '10px',
                background: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500
              }}>Delete</button>
              <button onClick={() => setDeleteConfirm(null)} style={{
                padding: '8px 18px',
                background: '#f1f5f9',
                color: '#475569',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500
              }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <Sidebar />
      <MainContent />
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}