function isSameRoute(a, b) {
  return a.origin === b.origin && a.destination === b.destination;
}

function parseDate(dateStr) {
  return new Date(dateStr).getTime();
}

function isTimeWindowValid(order) {
  const pickup = parseDate(order.pickup_date);
  const delivery = parseDate(order.delivery_date);
  return pickup <= delivery;
}

function isHazmatMixAllowed(selectedOrders, candidate) {
  if (selectedOrders.length === 0) return true;

  const hasHazmat = selectedOrders.some(o => o.is_hazmat);
  const hasNonHazmat = selectedOrders.some(o => !o.is_hazmat);

  if (candidate.is_hazmat && hasNonHazmat) return false;
  if (!candidate.is_hazmat && hasHazmat) return false;

  return true;
}

function isTimeWindowCompatible(selectedOrders, candidate) {
  const cPickup = parseDate(candidate.pickup_date);
  const cDelivery = parseDate(candidate.delivery_date);

  for (const o of selectedOrders) {
    const oPickup = parseDate(o.pickup_date);
    const oDelivery = parseDate(o.delivery_date);

    if (cPickup > oDelivery || cDelivery < oPickup) {
      return false;
    }
  }

  return true;
}

function filterCompatibleOrders(orders) {
  if (orders.length === 0) return [];

  let filtered = orders.filter(isTimeWindowValid);

  if (filtered.length === 0) return [];

  const base = filtered[0];
  filtered = filtered.filter(o => isSameRoute(base, o));

  if (filtered.length === 0) return [];

  const hasHazmat = filtered.some(o => o.is_hazmat);
  const hasNonHazmat = filtered.some(o => !o.is_hazmat);

  if (hasHazmat && hasNonHazmat) {
    filtered = filtered.filter(o => !o.is_hazmat);
  }

  return filtered;
}

module.exports = {
  isSameRoute,
  isHazmatMixAllowed,
  isTimeWindowCompatible,
  filterCompatibleOrders
};
