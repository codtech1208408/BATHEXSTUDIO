import { BookingRecord, OrderRecord } from '../types';
import { isSupabaseConfigured, supabase } from './supabase';

export async function fetchOrdersFromDb(): Promise<OrderRecord[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data || data.length === 0) return null;
    return data.map((row) => ({
      orderNumber: row.order_number,
      date: row.order_date || new Date(row.created_at).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: row.status,
      items: row.items || [],
      subtotal: Number(row.subtotal || 0),
      gstTotal: Number(row.gst_total || 0),
      deliveryCharge: Number(row.delivery_charge || 0),
      discount: Number(row.discount || 0),
      total: Number(row.total || 0),
      customerName: row.customer_name,
      mobile: row.mobile,
      email: row.email,
      shippingAddress: row.shipping_address,
      paymentMethod: row.payment_method,
    }));
  } catch {
    return null;
  }
}

export async function saveOrderToDb(order: OrderRecord): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    await supabase.from('orders').upsert(
      {
        order_number: order.orderNumber,
        order_date: order.date,
        status: order.status,
        items: order.items,
        subtotal: order.subtotal,
        gst_total: order.gstTotal,
        delivery_charge: order.deliveryCharge,
        discount: order.discount,
        total: order.total,
        customer_name: order.customerName,
        mobile: order.mobile,
        email: order.email,
        shipping_address: order.shippingAddress,
        payment_method: order.paymentMethod,
      },
      { onConflict: 'order_number' }
    );
  } catch (err) {
    console.warn('Supabase saveOrderToDb skipped:', err);
  }
}

export async function fetchBookingsFromDb(): Promise<BookingRecord[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data || data.length === 0) return null;
    return data.map((row) => ({
      id: row.id,
      fullName: row.full_name,
      mobile: row.mobile,
      whatsapp: row.whatsapp || '',
      email: row.email || '',
      propertyLocation: row.property_location || '',
      address: row.address || '',
      bathroomType: row.bathroom_type || 'Existing Bathroom',
      length: row.length || '',
      width: row.width || '',
      packageId: row.package_id || 'premium',
      visitDate: row.visit_date || '',
      visitTime: row.visit_time || '',
      requirements: row.requirements || '',
      status: row.status || 'Scheduled',
    }));
  } catch {
    return null;
  }
}

export async function saveBookingToDb(booking: BookingRecord): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    await supabase.from('bookings').upsert(
      {
        id: booking.id,
        full_name: booking.fullName,
        mobile: booking.mobile,
        whatsapp: booking.whatsapp,
        email: booking.email,
        property_location: booking.propertyLocation,
        address: booking.address,
        bathroom_type: booking.bathroomType,
        length: booking.length,
        width: booking.width,
        package_id: booking.packageId,
        visit_date: booking.visitDate,
        visit_time: booking.visitTime,
        requirements: booking.requirements,
        status: booking.status,
      },
      { onConflict: 'id' }
    );
  } catch (err) {
    console.warn('Supabase saveBookingToDb skipped:', err);
  }
}

export async function upsertTableRow(
  table: string,
  payload: Record<string, unknown>
): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    await supabase.from(table).upsert(payload);
  } catch (err) {
    console.warn(`Supabase upsertTableRow(${table}) skipped:`, err);
  }
}

export async function deleteTableRow(
  table: string,
  id: string
): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    await supabase.from(table).delete().eq('id', id);
  } catch (err) {
    console.warn(`Supabase deleteTableRow(${table}) skipped:`, err);
  }
}
