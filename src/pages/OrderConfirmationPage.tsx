import React from 'react';
import { CheckCircle2, Download, PackageCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OrderConfirmationPage: React.FC = () => {
  const { lastOrder, navigate, showToast } = useApp();

  if (!lastOrder) {
    return (
      <div className="bg-cream py-16 text-center">
        <p className="font-serif text-xl font-bold text-navy">No recent order found.</p>
        <button
          onClick={() => navigate('home')}
          className="gold-gradient mt-4 rounded-lg px-6 py-2.5 text-sm font-bold text-navy"
        >
          Go Home
        </button>
      </div>
    );
  }

  const handleDownloadInvoice = () => {
    const content = [
      'BATHEX STUDIO — TAX INVOICE (DEMO)',
      '===================================',
      `Order Number: ${lastOrder.orderNumber}`,
      `Date: ${lastOrder.date}`,
      `Customer: ${lastOrder.customerName} (${lastOrder.mobile})`,
      `Address: ${lastOrder.shippingAddress}`,
      `Payment: ${lastOrder.paymentMethod}`,
      '',
      'Items:',
      ...lastOrder.items.map(
        (i) =>
          `- ${i.product.name} x ${i.quantity} = Rs. ${(
            i.product.price * i.quantity
          ).toLocaleString('en-IN')}`
      ),
      '',
      `Subtotal: Rs. ${lastOrder.subtotal.toLocaleString('en-IN')}`,
      `GST (18%): Rs. ${lastOrder.gstTotal.toLocaleString('en-IN')}`,
      `Total Paid: Rs. ${lastOrder.total.toLocaleString('en-IN')}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invoice-${lastOrder.orderNumber}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Invoice downloaded');
  };

  return (
    <div className="bg-cream py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="rounded-2xl border border-gold/30 bg-white p-8 text-center shadow-card">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="mt-4 font-serif text-3xl font-bold text-navy">
            Order Confirmed!
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Thank you for shopping with Bathex Studio. Your order has been placed
            successfully.
          </p>

          <div className="mt-5 inline-block rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-gold-light">
            Order Number: {lastOrder.orderNumber}
          </div>

          <div className="mt-6 rounded-xl bg-cream p-5 text-left text-sm">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div>
                <span className="text-gray-500">Customer:</span>{' '}
                <strong className="text-navy">{lastOrder.customerName}</strong>
              </div>
              <div>
                <span className="text-gray-500">Payment:</span>{' '}
                <strong className="text-navy">{lastOrder.paymentMethod}</strong>
              </div>
              <div className="sm:col-span-2">
                <span className="text-gray-500">Shipping Address:</span>{' '}
                <strong className="text-navy">{lastOrder.shippingAddress}</strong>
              </div>
            </div>

            <div className="mt-4 border-t border-gray-200 pt-3">
              {lastOrder.items.map((item) => (
                <div key={item.product.id} className="flex justify-between py-1">
                  <span>
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="font-semibold">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
              <div className="mt-2 flex justify-between border-t border-gray-200 pt-2 font-bold text-navy">
                <span>Total Amount (incl. GST)</span>
                <span className="text-gold-dark">
                  ₹{lastOrder.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleDownloadInvoice}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-navy py-2.5 text-sm font-bold text-navy hover:bg-navy hover:text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download Invoice</span>
            </button>
            <button
              onClick={() => navigate('account')}
              className="gold-gradient gold-gradient-hover flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold text-navy shadow-gold"
            >
              <PackageCheck className="h-4 w-4" />
              <span>Track Order</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
