import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  Package,
  Clock,
  CheckCircle,
  Truck,
  ArrowRight,
  ExternalLink,
  Copy,
  ShoppingBag,
} from 'lucide-react';

export const OrdersPage: React.FC = () => {
  const { orders, navigate, formatPrice, addToast } = useStore();

  const handleCopyTracking = (tracking: string) => {
    navigator.clipboard.writeText(tracking);
    addToast('success', 'Tracking Copied', tracking);
  };

  return (
    <div id="orders-page-container" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Your Order History
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Track packages, view itemized receipts, and manage your shipments.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border border-slate-200/80 rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
            <Package className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No past orders found</h3>
          <p className="text-xs text-slate-500">
            You haven't placed an order yet. Check out our store catalog to find your next favorite tech gear.
          </p>
          <button
            onClick={() => navigate('shop')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Browse Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const statusConfig = {
              processing: {
                label: 'Processing in Warehouse',
                color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
                icon: Clock,
              },
              shipped: {
                label: 'In Transit with Courier',
                color: 'bg-amber-50 text-amber-800 border-amber-200',
                icon: Truck,
              },
              delivered: {
                label: 'Delivered',
                color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                icon: CheckCircle,
              },
            }[order.status] || {
              label: order.status,
              color: 'bg-slate-100 text-slate-700 border-slate-200',
              icon: Package,
            };

            const StatusIcon = statusConfig.icon;

            return (
              <div
                key={order.id}
                className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6"
              >
                {/* Header summary */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono font-bold text-sm text-slate-900">
                      Order #{order.id}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${statusConfig.color}`}
                    >
                      <StatusIcon className="w-3 h-3" />
                      <span>{statusConfig.label}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span>Placed on {new Date(order.createdAt).toLocaleDateString()}</span>
                    <span className="font-extrabold text-slate-900 text-sm">
                      {formatPrice(order.total)}
                    </span>
                  </div>
                </div>

                {/* Items preview list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {order.items.map((item) => (
                    <div
                      key={item.product.id}
                      onClick={() => navigate('product', { id: item.product.id })}
                      className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors cursor-pointer group"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-xl object-cover bg-slate-100 border border-slate-200/60"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                          {item.product.name}
                        </h4>
                        <span className="text-[11px] text-slate-500 block">
                          Qty: {item.quantity} {item.selectedColor && `• ${item.selectedColor}`}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-slate-900">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer metadata & buttons */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    {order.trackingNumber && (
                      <button
                        onClick={() => handleCopyTracking(order.trackingNumber!)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors font-medium"
                      >
                        <span>Tracking: {order.trackingNumber}</span>
                        <Copy className="w-3 h-3" />
                      </button>
                    )}
                    <span className="text-slate-400">
                      Est. Arrival: {order.estimatedDelivery}
                    </span>
                  </div>

                  <button
                    onClick={() => navigate('order-success', { id: order.id })}
                    className="text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1 self-start sm:self-auto"
                  >
                    <span>View Full Receipt & Progress</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
