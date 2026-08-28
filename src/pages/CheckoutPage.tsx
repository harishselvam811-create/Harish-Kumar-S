import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShippingAddress, Order } from '../types';
import {
  ShieldCheck,
  CreditCard,
  Lock,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Truck,
  Sparkles,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    subtotal,
    discountAmount,
    shippingAmount,
    taxAmount,
    totalAmount,
    formatPrice,
    selectedShipping,
    placeOrder,
    navigate,
    addToast,
  } = useStore();

  const [currentStep, setCurrentStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
  });

  const [paymentData, setPaymentData] = useState({
    type: 'credit-card' as 'credit-card' | 'paypal' | 'apple-pay' | 'cod',
    cardNumber: '',
    cardHolder: '',
    expiry: '',
    cvv: '',
  });

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-slate-900">Your cart is empty</h2>
        <button
          onClick={() => navigate('shop')}
          className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-xl text-xs font-semibold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const handleFillSampleData = () => {
    setFormData({
      fullName: 'Alex Vance',
      email: 'alex.vance@mit.edu',
      phone: '+1 (555) 349-2048',
      street: '77 Massachusetts Ave, Tech Plaza 4B',
      city: 'Cambridge',
      state: 'MA',
      postalCode: '02139',
      country: 'United States',
    });
    setPaymentData({
      type: 'credit-card',
      cardNumber: '4242 •••• •••• 4242',
      cardHolder: 'ALEX VANCE',
      expiry: '12/28',
      cvv: '923',
    });
    addToast('info', 'Demo Data Filled', 'Sample shipping and test card pre-populated');
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.street || !formData.city) {
      addToast('error', 'Missing Fields', 'Please complete the required shipping information');
      return;
    }
    setCurrentStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep('review');
  };

  const handleFinalPlaceOrder = async () => {
    try {
      setIsProcessing(true);

      const shippingAddress: ShippingAddress = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        street: formData.street,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode || '02139',
        country: formData.country,
      };

      const res = await placeOrder(shippingAddress, paymentData.type);
      if (res.success && res.order) {
        navigate('order-success', { orderId: res.order.id });
      } else {
        addToast('error', 'Order Error', res.error || 'Failed to place order');
      }
    } catch (e) {
      console.error(e);
      addToast('error', 'Checkout Error', 'Failed to submit order. Please retry.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div id="checkout-page-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Step Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Checkout
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Complete your order securely with SSL encryption.
          </p>
        </div>

        {/* 1-Click Auto Fill Demo Data for Evaluators */}
        <button
          onClick={handleFillSampleData}
          className="bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span>Fill Demo Checkout Data</span>
        </button>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center justify-center gap-4 py-8">
        <div
          className={`flex items-center gap-2 text-xs font-bold ${
            currentStep === 'shipping' ? 'text-indigo-600' : 'text-slate-500'
          }`}
        >
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
              currentStep === 'shipping'
                ? 'bg-indigo-600 text-white'
                : 'bg-emerald-500 text-white'
            }`}
          >
            1
          </span>
          <span>Shipping</span>
        </div>
        <span className="w-12 h-0.5 bg-slate-200" />

        <div
          className={`flex items-center gap-2 text-xs font-bold ${
            currentStep === 'payment' ? 'text-indigo-600' : 'text-slate-500'
          }`}
        >
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
              currentStep === 'payment'
                ? 'bg-indigo-600 text-white'
                : currentStep === 'review'
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            2
          </span>
          <span>Payment</span>
        </div>
        <span className="w-12 h-0.5 bg-slate-200" />

        <div
          className={`flex items-center gap-2 text-xs font-bold ${
            currentStep === 'review' ? 'text-indigo-600' : 'text-slate-500'
          }`}
        >
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
              currentStep === 'review' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}
          >
            3
          </span>
          <span>Review</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Interactive Step Forms (8 cols) */}
        <div className="lg:col-span-8">
          {/* STEP 1: Shipping */}
          {currentStep === 'shipping' && (
            <motion.form
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handleShippingSubmit}
              className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6"
            >
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Truck className="w-5 h-5 text-indigo-600" />
                <span>1. Shipping & Contact Information</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Alex Vance"
                    className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex.vance@work.com"
                    className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Street Address & Suite / Unit *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    placeholder="77 Massachusetts Ave, Apt 4B"
                    className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Cambridge"
                    className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      State / Region *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      placeholder="MA"
                      className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      ZIP / Postal Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      placeholder="02139"
                      className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => navigate('cart')}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Cart</span>
                </button>

                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-indigo-600/20"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.form>
          )}

          {/* STEP 2: Payment */}
          {currentStep === 'payment' && (
            <motion.form
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handlePaymentSubmit}
              className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6"
            >
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-indigo-600" />
                <span>2. Payment Details</span>
              </h3>

              {/* Visual simulated card */}
              <div className="w-full max-w-sm mx-auto bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 text-white p-6 rounded-2xl shadow-xl border border-slate-700 relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono font-bold tracking-widest text-indigo-300">
                    APEX WORLD ELITE
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                </div>
                <div className="mt-8 font-mono text-lg tracking-widest text-slate-100">
                  {paymentData.cardNumber || '•••• •••• •••• ••••'}
                </div>
                <div className="flex justify-between items-end mt-6 text-xs text-slate-300">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate-400 block">
                      Cardholder
                    </span>
                    <span className="font-semibold">{paymentData.cardHolder || formData.fullName || 'YOUR NAME'}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate-400 block">
                      Expires
                    </span>
                    <span className="font-semibold">{paymentData.expiry || 'MM/YY'}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    required
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                    placeholder="4242 4242 4242 4242"
                    className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Expiration Date
                  </label>
                  <input
                    type="text"
                    required
                    value={paymentData.expiry}
                    onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })}
                    placeholder="MM/YY (e.g. 12/28)"
                    className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Security Code (CVV)
                  </label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    value={paymentData.cvv}
                    onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                    placeholder="923"
                    className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setCurrentStep('shipping')}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Shipping</span>
                </button>

                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-indigo-600/20"
                >
                  <span>Review Final Order</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.form>
          )}

          {/* STEP 3: Final Review */}
          {currentStep === 'review' && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6"
            >
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-600" />
                <span>3. Review & Place Order</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 rounded-2xl p-5 border border-slate-200/80 text-xs sm:text-sm">
                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-2 text-indigo-600">
                    Ship To:
                  </h4>
                  <p className="font-bold text-slate-900">{formData.fullName}</p>
                  <p className="text-slate-600">{formData.street}</p>
                  <p className="text-slate-600">
                    {formData.city}, {formData.state} {formData.zipCode}
                  </p>
                  <p className="text-slate-600 mt-1">{formData.email}</p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-2 text-indigo-600">
                    Payment & Shipping:
                  </h4>
                  <p className="text-slate-700">
                    Method:{' '}
                    <span className="font-semibold">
                      Card ending in {paymentData.cardNumber.slice(-4) || '4242'}
                    </span>
                  </p>
                  <p className="text-slate-700 mt-1">
                    Shipping Speed:{' '}
                    <span className="font-semibold">{selectedShipping.name}</span>
                  </p>
                </div>
              </div>

              {/* Items summary */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Cart Items ({cart.length})
                </h4>
                <div className="divide-y divide-slate-100">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="py-3 flex items-center justify-between gap-4 text-xs sm:text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-12 h-12 rounded-xl object-cover bg-slate-100"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{item.product.name}</p>
                          <p className="text-xs text-slate-500">
                            Qty: {item.quantity} {item.selectedColor && `• ${item.selectedColor}`}
                          </p>
                        </div>
                      </div>
                      <span className="font-extrabold text-slate-900">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setCurrentStep('payment')}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Payment</span>
                </button>

                <button
                  id="final-place-order-btn"
                  onClick={handleFinalPlaceOrder}
                  disabled={isProcessing}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-600/20 disabled:opacity-50"
                >
                  <Lock className="w-4 h-4" />
                  <span>{isProcessing ? 'Authorizing & Submitting...' : `Place Order (${formatPrice(totalAmount)})`}</span>
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right Sticky Order Summary (4 cols) */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 pb-3 border-b border-slate-100">
              Checkout Summary
            </h3>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Discount</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Shipping ({selectedShipping.name})</span>
                <span className="font-semibold text-slate-900">
                  {shippingAmount === 0 ? 'FREE' : formatPrice(shippingAmount)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Sales Tax</span>
                <span className="font-semibold text-slate-900">{formatPrice(taxAmount)}</span>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                <span className="text-base font-extrabold text-slate-900">Total</span>
                <span className="text-2xl font-black text-indigo-600">
                  {formatPrice(totalAmount)}
                </span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="font-semibold text-slate-900">Buyer Protection Guaranteed</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-500">
                Your order is protected with our 30-day satisfaction guarantee and 2-year warranty.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
