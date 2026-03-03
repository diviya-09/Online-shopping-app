'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, X } from 'lucide-react';
import { Product, OrderItem } from '@/types';

interface OrderItemWithProduct extends OrderItem {
  product: Product;
}

interface Order {
  _id: string;
  items: OrderItemWithProduct[];
  total: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      if (res.status === 401) {
        router.push('/login');
        return;
      }
      const data = await res.json();
      setOrders(data || []);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    if (!confirm('Are you sure you want to cancel this order?')) return;

    setCancellingOrderId(orderId);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, action: 'cancel' }),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || 'Failed to cancel order');
        return;
      }

      // Update the order in the list
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: 'cancelled' } : order
      ));
      alert('Order cancelled successfully');
    } catch (error) {
      console.error('Error cancelling order:', error);
      alert('Failed to cancel order');
    } finally {
      setCancellingOrderId(null);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>Loading orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <Package className="h-16 w-16 mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
          <p className="text-gray-600 mb-6">Start shopping to see your orders here</p>
          <Link href="/products">
            <button>Browse Products</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order._id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Order #{order._id.slice(-8)}</CardTitle>
                  <p className="text-sm text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right flex items-end gap-4">
                  <div>
                    <p className="font-bold text-lg">₹{order.total}</p>
                    <p className={`text-sm capitalize ${
                      order.status === 'cancelled' ? 'text-red-600' :
                      order.status === 'delivered' ? 'text-green-600' :
                      'text-gray-600'
                    }`}>
                      {order.status}
                    </p>
                  </div>
                  {order.status !== 'delivered' && order.status !== 'cancelled' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => handleCancelOrder(order._id, e)}
                      disabled={cancellingOrderId === order._id}
                      className="text-red-600 hover:bg-red-50 border-red-300"
                    >
                      <X className="h-4 w-4 mr-1" />
                      {cancellingOrderId === order._id ? 'Cancelling...' : 'Cancel'}
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Link href={`/orders/${order._id}`}>
                <div className="space-y-2 hover:opacity-80 cursor-pointer">
                  {order.items.slice(0, 3).map((item, idx) => {
                    const product = item.product as any;
                    return (
                      <div key={idx} className="flex justify-between text-sm">
                        <span>
                          {product?.name || 'Product'} x {item.quantity}
                        </span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    );
                  })}
                  {order.items.length > 3 && (
                    <p className="text-sm text-gray-600">
                      +{order.items.length - 3} more items
                    </p>
                  )}
                </div>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}


