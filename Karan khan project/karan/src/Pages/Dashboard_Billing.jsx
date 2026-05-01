import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBilling } from '../Context/BillingContext';

// Add spinner animation keyframes
const spinnerStyle = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

export default function Dashboard_Billing() {
  const { billingInfo, orders, loading, refreshOrders } = useBilling();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const navigate = useNavigate();
  const handleLogout = () => navigate('/login');

  // Refresh orders when component mounts
  useEffect(() => {
    if (refreshOrders) {
      refreshOrders();
    }
  }, [refreshOrders]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#f59e0b';
      case 'Processing': return '#3b82f6';
      case 'Shipped': return '#8b5cf6';
      case 'Delivered': return '#10b981';
      case 'Cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const filteredOrders = orders.filter(order => {
    // Support both old field names (orderId, firstName) and new (order_id, first_name)
    const orderId = order.order_id || order.orderId || '';
    const firstName = order.first_name || order.firstName || '';
    const lastName = order.last_name || order.lastName || '';
    const email = order.email || '';
    
    const matchesSearch = 
      orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusOptions = ['all', 'Processing', 'Pending', 'Shipped', 'Delivered', 'Cancelled'];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7fb' }}>
      {/* Sidebar */}
      <aside style={{ width: '260px', background: '#ffffff', borderRight: '1px solid #eef2f6', position: 'fixed', height: '100vh', overflowY: 'auto', zIndex: 100 }}>
        <div style={{ padding: '24px 20px', borderBottom: '1px solid #eef2f6' }}>
          <h2 style={{ fontSize: '22px', fontWeight: 600, letterSpacing: '-0.01em', color: '#1e293b' }}>Dashboard</h2>
          <p style={{ fontSize: '11px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}>Admin Panel</p>
        </div>
        <nav style={{ padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
            <span style={{ fontSize: '16px' }}>🏠</span> <span>Home</span>
          </Link>
          <Link to="/Dashboard_Shop" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
            <span style={{ fontSize: '16px' }}>🛍️</span> <span>Shop</span>
          </Link>
          <Link to="/Dashboard_Blog" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
            <span style={{ fontSize: '16px' }}>📝</span> <span>Blog</span>
          </Link>
          <Link to="/Home_product" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
            <span style={{ fontSize: '16px' }}>🏠</span> <span>Home_Products</span>
          </Link>
          <Link to="/Dashboard_Contact" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
            <span style={{ fontSize: '16px' }}>📧</span> <span>Contact</span>
          </Link>
          <Link to="/Dashboard_Billing" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', background: '#f1f5f9', color: '#1e293b', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
            <span style={{ fontSize: '16px' }}>💳</span> <span>Billing</span>
          </Link>
        </nav>
        <button onClick={handleLogout} style={{ margin: '16px 12px', padding: '8px 14px', background: '#fef2f2', border: 'none', color: '#dc2626', borderRadius: '8px', cursor: 'pointer', width: 'calc(100% - 24px)', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '16px' }}>🚪</span> <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, marginLeft: '260px' }}>
        {/* Header */}
        <div style={{ background: 'white', padding: '12px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eef2f6' }}>
          <div>
            <span style={{ fontWeight: 600, color: '#1e293b', fontSize: '14px' }}>John Doe</span><br />
            <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 500 }}>Billing Administrator</span>
          </div>
          <div>
            <button style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', padding: '6px', borderRadius: '8px', color: '#64748b' }}>🔔</button>
            <button style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', padding: '6px', borderRadius: '8px', marginLeft: '6px', color: '#64748b' }}>⚙️</button>
          </div>
        </div>

        {/* Content Area */}
        <div style={{ padding: '20px 28px', minHeight: 'calc(100vh - 60px)' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            
            {/* Page Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h1 style={{ fontSize: '24px', fontWeight: 600, letterSpacing: '-0.01em', color: '#1e293b' }}>Billing Details</h1>
                <p style={{ color: '#64748b', fontSize: '13px', marginTop: '2px' }}>{orders.length} total orders</p>
              </div>
            </div>

            {/* Current Billing Info Card */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', marginBottom: '24px', border: '1px solid #eef2f6', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1e293b', margin: 0 }}>📋 Current Billing Information</h3>
                {billingInfo && (
                  <span style={{ padding: '4px 12px', borderRadius: '20px', background: getStatusColor(billingInfo.status) + '20', color: getStatusColor(billingInfo.status), fontSize: '11px', fontWeight: 600 }}>
                    {billingInfo.status}
                  </span>
                )}
              </div>

              {billingInfo ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                  <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                    <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Order ID</p>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: '#c41e3a' }}>{billingInfo.order_id || billingInfo.orderId}</p>
                  </div>
                  <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                    <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Order Date</p>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: '#1e293b' }}>{billingInfo.order_date || billingInfo.orderDate}</p>
                  </div>
                  <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                    <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Customer Name</p>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: '#1e293b' }}>{billingInfo.first_name || billingInfo.firstName} {billingInfo.last_name || billingInfo.lastName}</p>
                  </div>
                  <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                    <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Email</p>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: '#1e293b' }}>{billingInfo.email}</p>
                  </div>
                  <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                    <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Phone</p>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: '#1e293b' }}>{billingInfo.phone || 'N/A'}</p>
                  </div>
                  <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                    <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>City</p>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: '#1e293b' }}>{billingInfo.city || 'N/A'}</p>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
                  <h4 style={{ fontSize: '16px', color: '#1e293b', marginBottom: '8px' }}>No Billing Information</h4>
                  <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '20px' }}>Complete a checkout to see your billing details here.</p>
                  <Link to="/checkout" style={{ display: 'inline-block', padding: '10px 24px', background: '#c41e3a', color: 'white', textDecoration: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: 500 }}>
                    Go to Checkout
                  </Link>
                </div>
              )}

              {billingInfo && (
                <>
                  <div style={{ marginTop: '20px', padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                    <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Shipping Address</p>
                    <p style={{ fontSize: '14px', color: '#1e293b', lineHeight: '1.6' }}>
                      {billingInfo.address || billingInfo.street1}
                      {billingInfo.street2 && <>, {billingInfo.street2}</>}<br />
                      {billingInfo.city}, {billingInfo.state}<br />
                      {billingInfo.zip_code || billingInfo.postcode}, {billingInfo.country}
                    </p>
                  </div>
                  {billingInfo.notes && (
                    <div style={{ marginTop: '16px', padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                      <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Order Notes</p>
                      <p style={{ fontSize: '14px', color: '#1e293b' }}>{billingInfo.notes}</p>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Order History Section */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #eef2f6', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1e293b', marginBottom: '20px' }}>📊 Order History</h3>

              {/* Filters */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', gap: '12px', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: 1, maxWidth: '280px' }}>
                  <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '12px' }}>🔍</span>
                  <input 
                    type="text" 
                    placeholder="Search orders..." 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)} 
                    style={{ padding: '8px 12px 8px 32px', border: '1px solid #e2e8f0', borderRadius: '8px', width: '100%', fontSize: '13px', background: 'white', outline: 'none' }} 
                  />
                </div>
                <select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)} 
                  style={{ padding: '8px 14px', border: '1px solid #e2e8f0', borderRadius: '8px', background: 'white', cursor: 'pointer', fontSize: '13px', color: '#334155', outline: 'none' }}
                >
                  {statusOptions.map(status => (
                    <option key={status} value={status}>
                      {status === 'all' ? 'All Status' : status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Orders Table */}
              {loading ? (
                <div style={{ minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ textAlign: 'center', padding: '50px 20px', color: '#94a3b8', fontSize: '14px' }}>
                    <div style={{ width: '40px', height: '40px', border: '3px solid #e2e8f0', borderTop: '3px solid #c41e3a', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px' }}></div>
                    Loading orders...
                  </div>
                </div>
              ) : filteredOrders.length > 0 ? (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #eef2f6' }}>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Order ID</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Product</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Qty</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Customer</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((order) => (
                        <tr key={order.order_id || order.orderId} style={{ borderBottom: '1px solid #eef2f6' }}>
                          <td style={{ padding: '16px', fontSize: '13px', fontWeight: 600, color: '#c41e3a' }}>{order.order_id || order.orderId}</td>
                          <td style={{ padding: '16px', fontSize: '13px', color: '#475569' }}>{order.order_date || order.orderDate}</td>
                          <td style={{ padding: '16px', fontSize: '13px', color: '#1e293b', fontWeight: 500, maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{order.product_name || 'N/A'}</td>
                          <td style={{ padding: '16px', fontSize: '13px', color: '#475569' }}>{order.product_quantity || 1}</td>
                          <td style={{ padding: '16px', fontSize: '13px', fontWeight: 600, color: '#10b981' }}>Rs. {order.total_amount || order.total_amount}</td>
                          <td style={{ padding: '16px', fontSize: '13px', color: '#1e293b', fontWeight: 500 }}>{(order.first_name || order.firstName)} {(order.last_name || order.lastName)}</td>
                          <td style={{ padding: '16px', fontSize: '13px', color: '#475569' }}>{order.email}</td>
                          <td style={{ padding: '16px' }}>
                            <span style={{ padding: '4px 12px', borderRadius: '20px', background: getStatusColor(order.status) + '20', color: getStatusColor(order.status), fontSize: '11px', fontWeight: 600 }}>
                              {order.status}
                            </span>
                          </td>
                          <td style={{ padding: '16px' }}>
                            <button 
                              onClick={() => setSelectedOrder(order)} 
                              style={{ padding: '6px 16px', background: '#f1f5f9', border: 'none', borderRadius: '8px', color: '#475569', fontSize: '12px', fontWeight: 500, cursor: 'pointer' }}
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '50px 20px', color: '#94a3b8', fontSize: '14px' }}>
                  No orders found.
                </div>
              )}

              {/* Stats Footer */}
              {orders.length > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', padding: '12px 20px', background: '#f8fafc', borderRadius: '12px', fontSize: '12px', fontWeight: 500, color: '#475569' }}>
                  <span>📦 {orders.length} orders</span>
                  <span>✅ {orders.filter(o => o.status === 'Delivered').length} delivered</span>
                  <span>⏳ {orders.filter(o => o.status === 'Pending').length} pending</span>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div 
          onClick={() => setSelectedOrder(null)} 
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            style={{ background: 'white', padding: '32px', borderRadius: '20px', maxWidth: '550px', width: '90%', maxHeight: '80vh', overflowY: 'auto', position: 'relative' }}
          >
            <button 
              onClick={() => setSelectedOrder(null)} 
              style={{ position: 'absolute', top: '16px', right: '20px', background: 'none', border: 'none', fontSize: '28px', cursor: 'pointer', color: '#64748b' }}
            >
              ×
            </button>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#1e293b', margin: 0 }}>Order Details</h2>
              <span style={{ padding: '4px 12px', borderRadius: '20px', background: getStatusColor(selectedOrder.status) + '20', color: getStatusColor(selectedOrder.status), fontSize: '12px', fontWeight: 600 }}>
                {selectedOrder.status}
              </span>
            </div>

            <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px', marginBottom: '20px' }}>
              <p style={{ fontSize: '14px', fontWeight: 600, color: '#c41e3a' }}>{selectedOrder.order_id || selectedOrder.orderId}</p>
              <p style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>{selectedOrder.order_date || selectedOrder.orderDate}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b', marginBottom: '10px' }}>�️ Product Information</h4>
                <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                  <p style={{ fontSize: '13px', color: '#475569', marginBottom: '6px' }}><strong>Product:</strong> {selectedOrder.product_name || 'N/A'}</p>
                  <p style={{ fontSize: '13px', color: '#475569', marginBottom: '6px' }}><strong>Price:</strong> Rs. {selectedOrder.product_price || 0}</p>
                  <p style={{ fontSize: '13px', color: '#475569', marginBottom: '6px' }}><strong>Quantity:</strong> {selectedOrder.product_quantity || 1}</p>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: '#10b981', marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #e2e8f0' }}><strong>Total:</strong> Rs. {selectedOrder.total_amount || 0}</p>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b', marginBottom: '10px' }}>�👤 Customer Information</h4>
                <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                  <p style={{ fontSize: '13px', color: '#475569', marginBottom: '6px' }}><strong>Name:</strong> {(selectedOrder.first_name || selectedOrder.firstName)} {(selectedOrder.last_name || selectedOrder.lastName)}</p>
                  <p style={{ fontSize: '13px', color: '#475569', marginBottom: '6px' }}><strong>Email:</strong> {selectedOrder.email}</p>
                  <p style={{ fontSize: '13px', color: '#475569', marginBottom: '6px' }}><strong>Phone:</strong> {selectedOrder.phone || 'N/A'}</p>
                  {selectedOrder.company && <p style={{ fontSize: '13px', color: '#475569' }}><strong>Company:</strong> {selectedOrder.company}</p>}
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b', marginBottom: '10px' }}>📍 Shipping Address</h4>
                <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                  <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.6' }}>
                    {selectedOrder.address || selectedOrder.street1 || 'N/A'}
                    {selectedOrder.street2 && <>, {selectedOrder.street2}</>}<br />
                    {selectedOrder.city || 'N/A'}, {selectedOrder.state || 'N/A'}<br />
                    {selectedOrder.zip_code || selectedOrder.postcode || 'N/A'}, {selectedOrder.country || 'N/A'}
                  </p>
                </div>
              </div>

              {selectedOrder.notes && (
                <div>
                  <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b', marginBottom: '10px' }}>📝 Order Notes</h4>
                  <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px' }}>
                    <p style={{ fontSize: '13px', color: '#475569' }}>{selectedOrder.notes}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}