const {
  filterCompatibleOrders
} = require('../utils/compatibility.util');

function optimizeLoad(truck, orders) {
  const compatibleOrders = filterCompatibleOrders(orders);

  if (compatibleOrders.length === 0) {
    return {
      selected_order_ids: [],
      total_payout_cents: 0,
      total_weight_lbs: 0,
      total_volume_cuft: 0,
      utilization_weight_percent: 0,
      utilization_volume_percent: 0
    };
  }

  const n = compatibleOrders.length;
  const maxWeight = truck.max_weight_lbs;
  const maxVolume = truck.max_volume_cuft;

  const totalStates = 1 << n;

  let bestMask = 0;
  let bestPayout = 0;

  const weights = compatibleOrders.map(o => o.weight_lbs);
  const volumes = compatibleOrders.map(o => o.volume_cuft);
  const payouts = compatibleOrders.map(o => o.payout_cents);

  for (let mask = 1; mask < totalStates; mask++) {
    let w = 0, v = 0, p = 0;
    let valid = true;

    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) {
        w += weights[i];
        v += volumes[i];
        p += payouts[i];

        if (w > maxWeight || v > maxVolume) {
          valid = false;
          break;
        }
      }
    }

    if (!valid) continue;

    if (p > bestPayout) {
      bestPayout = p;
      bestMask = mask;
    }
  }

  const selectedOrders = [];
  let totalWeight = 0;
  let totalVolume = 0;

  for (let i = 0; i < n; i++) {
    if (bestMask & (1 << i)) {
      selectedOrders.push(compatibleOrders[i].id);
      totalWeight += compatibleOrders[i].weight_lbs;
      totalVolume += compatibleOrders[i].volume_cuft;
    }
  }

  return {
    selected_order_ids: selectedOrders,
    total_payout_cents: bestPayout,
    total_weight_lbs: totalWeight,
    total_volume_cuft: totalVolume,
    utilization_weight_percent: Number(((totalWeight / maxWeight) * 100).toFixed(2)),
    utilization_volume_percent: Number(((totalVolume / maxVolume) * 100).toFixed(2)),
  };
}

module.exports = { optimizeLoad };
