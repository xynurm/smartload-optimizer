function validateOptimizeRequest(body) {
  if (!body.truck || !body.orders) return 'truck and orders are required';

  const { truck, orders } = body;

  if (!Number.isInteger(truck.max_weight_lbs) || truck.max_weight_lbs <= 0) {
    return 'Invalid max_weight_lbs';
  }

  if (!Number.isInteger(truck.max_volume_cuft) || truck.max_volume_cuft <= 0) {
    return 'Invalid max_volume_cuft';
  }

  if (!Array.isArray(orders) || orders.length === 0) {
    return 'orders must be a non-empty array';
  }

  if (orders.length > 22) {
    return 'Maximum 22 orders allowed';
  }

  for (const o of orders) {
    if (!o.id) return 'order id is required';
    if (!Number.isInteger(o.payout_cents)) return 'payout_cents must be integer';
    if (!Number.isInteger(o.weight_lbs)) return 'weight_lbs must be integer';
    if (!Number.isInteger(o.volume_cuft)) return 'volume_cuft must be integer';
    if (!o.origin || !o.destination) return 'origin and destination required';
    if (!o.pickup_date || !o.delivery_date) return 'pickup_date and delivery_date required';
  }

  return null;
}

module.exports = { validateOptimizeRequest };
