import { createContext, useContext, useState, useEffect, useCallback } from "react";

const BillingContext = createContext(null);

export function BillingProvider({ children }) {
  const [billingInfo, setBillingInfo] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBillingOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔄 Fetching billing orders from API...');
      const response = await fetch('http://localhost:5000/api/billing-orders');
      
      // Check if response is ok
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('📦 API Response:', result);
      
      // Check different possible response structures
      let ordersData = [];
      
      if (result.success) {
        // Try different possible field names
        if (result.orders && Array.isArray(result.orders)) {
          ordersData = result.orders;
        } else if (result.data && Array.isArray(result.data)) {
          ordersData = result.data;
        } else if (Array.isArray(result)) {
          ordersData = result;
        } else {
          console.warn('Unexpected response structure:', result);
          ordersData = [];
        }
        
        setOrders(ordersData);
        
        // Set the most recent order as current billing info
        if (ordersData.length > 0) {
          setBillingInfo(ordersData[0]);
        } else {
          setBillingInfo(null);
        }
        
        console.log(`✅ Billing orders loaded: ${ordersData.length} orders`);
      } else {
        console.error('❌ API returned error:', result.message);
        setError(result.message || 'Failed to fetch orders');
        setOrders([]);
      }
    } catch (error) {
      console.error('❌ Error fetching billing orders:', error);
      setError(error.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch orders from API on mount
  useEffect(() => {
    fetchBillingOrders();
  }, [fetchBillingOrders]);

  // Rest of your functions remain the same...
  const saveBillingInfo = async (info, cartItems = []) => {
    const baseOrderId = `ORD-${Date.now()}`;
    const orderDate = new Date().toISOString().split('T')[0];
    
    if (cartItems && cartItems.length > 0) {
      const savedOrders = [];
      
      for (let i = 0; i < cartItems.length; i++) {
        const item = cartItems[i];
        const orderData = {
          order_id: `${baseOrderId}-${i + 1}`,
          order_date: orderDate,
          status: 'Processing',
          first_name: info.firstName || info.first_name,
          last_name: info.lastName || info.last_name,
          email: info.email,
          phone: info.phone || '',
          address: info.street1 || info.address || '',
          city: info.city || '',
          state: info.state || '',
          zip_code: info.postcode || info.zip_code || '',
          country: info.country || 'Pakistan',
          product_name: item.name,
          product_price: item.price || item.salePrice || 0,
          product_quantity: item.quantity || 1,
          total_amount: (item.price || item.salePrice || 0) * (item.quantity || 1),
          payment_method: info.paymentMethod || 'Cash on Delivery',
        };

        try {
          const response = await fetch('http://localhost:5000/api/billing-orders', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData),
          });
          
          const result = await response.json();
          
          if (result.success) {
            savedOrders.push(orderData);
            console.log(`✅ Order ${i + 1} saved successfully`);
          } else {
            console.error(`❌ Failed to save order ${i + 1}:`, result.message);
          }
        } catch (error) {
          console.error('❌ Error saving product order:', error);
        }
      }
      
      await fetchBillingOrders();
      
      if (savedOrders.length > 0) {
        setBillingInfo(savedOrders[0]);
        return savedOrders;
      }
    }
    
    const orderData = {
      order_id: baseOrderId,
      order_date: orderDate,
      status: 'Pending',
      first_name: info.firstName || info.first_name,
      last_name: info.lastName || info.last_name,
      email: info.email,
      phone: info.phone || '',
      address: info.street1 || info.address,
      city: info.city || '',
      state: info.state || '',
      zip_code: info.postcode || info.zip_code,
      country: info.country || 'Pakistan',
      product_name: 'Order',
      product_price: 0,
      product_quantity: 1,
      total_amount: 0,
      payment_method: info.paymentMethod || 'Cash on Delivery',
    };

    try {
      const response = await fetch('http://localhost:5000/api/billing-orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        await fetchBillingOrders();
        setBillingInfo(orderData);
        console.log('✅ Order saved successfully');
        return orderData;
      } else {
        throw new Error(result.message || 'Failed to save order');
      }
    } catch (error) {
      console.error('❌ Error saving billing info:', error);
      setBillingInfo(orderData);
      setOrders(prev => [orderData, ...prev]);
      return orderData;
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/billing-orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        await fetchBillingOrders();
        console.log('✅ Order status updated successfully');
        return true;
      } else {
        console.error('❌ Failed to update status:', result.message);
        return false;
      }
    } catch (error) {
      console.error('❌ Error updating order status:', error);
      setOrders(prev => prev.map(order => 
        (order.order_id === orderId || order.orderId === orderId) 
          ? { ...order, status } 
          : order
      ));
      return false;
    }
  };

  const clearBillingInfo = () => setBillingInfo(null);

  return (
    <BillingContext.Provider
      value={{
        billingInfo,
        orders,
        loading,
        error,
        saveBillingInfo,
        updateOrderStatus,
        clearBillingInfo,
        refreshOrders: fetchBillingOrders
      }}
    >
      {children}
    </BillingContext.Provider>
  );
}

export function useBilling() {
  const ctx = useContext(BillingContext);
  if (!ctx) {
    throw new Error("useBilling must be used inside BillingProvider");
  }
  return ctx;
}