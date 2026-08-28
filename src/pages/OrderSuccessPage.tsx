import React, { useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import {
  CheckCircle2,
  Package,
  Truck,
  ArrowRight,
  Printer,
  Copy,
  Clock,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import { motion } from 'motion/react';

export const OrderSuccessPage: React.FC = () => {
  const { routeParams, orders, navigate, formatPrice, addToast } = useStore();

  const orderId = routeParams.orderId || routeParams.id;
  const order = orders.find((o) => o.id === orderId) || orders[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-slate-900">Order not found</h2>
        <button
          onClick={() => navigate('shop')}
          className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-xl text-xs font-semibold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const handleCopyTracking = () => {
    if (order.trackingNumber) {
      navigator.clipboard.writeText(order.trackingNumber);
      addToast('success', 'Tracking Copied', order.trackingNumber);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="order-success-page" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      {/* Success Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-12 text-center shadow-xs space-y-4 relative overflow-hidden"
      >
        <div className="w-20 h-20 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            Payment & Order Confirmed
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Thank You For Your Order!
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            A confirmation receipt and courier tracking details have been emailed to{' '}
            <span className="font-semibold text-slate-800">
              {order.shippingAddress.fullName}
            </span>.
          </p>
        </div>

        {/* Order Meta Pills */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
          <div className="bg-slate-100 px-3.5 py-1.5 rounded-xl text-slate-700 font-mono">
            Order ID: <span className="font-bold text-slate-900">{order.id}</span>
          </div>

          {order.trackingNumber && (
            <button
              onClick={handleCopyTracking}
              className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-mono px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-colors"
            >
              <span>Tracking: {order.trackingNumber}</span>
              <Copy className="w-3.5 h-3.5" />
            </button>
          )}

          <div className="bg-amber-50 text-amber-800 px-3.5 py-1.5 rounded-xl font-semibold flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>Estimated Delivery: {order.estimatedDelivery}</span>
          </div>
        </div>
      </motion.div>

      {/* Live Order Timeline Progress */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Delivery Status & Timeline
        </h3>

        <div className="relative">
          <div className="hidden sm:block absolute top-1/2 left-6 right-6 -translate-y-1/2 h-1 bg-slate-100" />
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative z-10">
            {/* Step 1 */}
            <div className="bg-white p-3 sm:p-0 rounded-2xl flex sm:flex-col items-center sm:text-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-900">Order Placed</h5>
                <span className="text-[11px] text-emerald-600 font-medium">Completed</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-3 sm:p-0 rounded-2xl flex sm:flex-col items-center sm:text-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-900">Warehouse Prep</h5>
                <span className="text-[11px] text-indigo-600 font-medium animate-pulse">
                  In Progress
                </span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-3 sm:p-0 rounded-2xl flex sm:flex-col items-center sm:text-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center font-bold text-xs">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-700">Courier Dispatch</h5>
                <span className="text-[11px] text-slate-400">Pending Hand-off</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-3 sm:p-0 rounded-2xl flex sm:flex-col items-center sm:text-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center font-bold text-xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-700">Delivered</h5>
                <span className="text-[11px] text-slate-400">{order.estimatedDelivery}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Itemized Receipt Details */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">Receipt Breakdown</h3>
          <button
            onClick={handlePrint}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Invoice</span>
          </button>
        </div>

        {/* Ordered items */}
        <div className="divide-y divide-slate-100">
          {order.items.map((item) => (
            <div key={item.product.id} className="py-3 flex items-center justify-between gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-3">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-12 h-12 rounded-xl object-cover bg-slate-100"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{item.product.name}</h4>
                  <span className="text-xs text-slate-500">
                    Qty: {item.quantity} {item.selectedColor && `• ${item.selectedColor}`}
                  </span>
                </div>
              </div>
              <span className="font-extrabold text-slate-900">
                {formatPrice(item.product.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        {/* Cost breakdown */}
        <div className="pt-4 border-t border-slate-100 space-y-2 text-xs sm:text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-emerald-600 font-semibold">
              <span>Promo Discount</span>
              <span>-{formatPrice(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-slate-600">
            <span>Shipping ({order.shippingMethod})</span>
            <span>{order.shippingCost === 0 ? 'FREE' : formatPrice(order.shippingCost)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Sales Tax</span>
            <span>{formatPrice(order.tax)}</span>
          </div>
          <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline font-bold text-slate-900 text-base">
            <span>Total Paid</span>
            <span className="text-xl font-black text-indigo-600">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
        <button
          onClick={() => navigate('orders')}
          className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-5 py-3 rounded-xl text-xs transition-colors"
        >
          View Order History
        </button>

        <button
          onClick={() => navigate('shop')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow-md shadow-indigo-600/20"
        >
          <span>Continue Shopping Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
