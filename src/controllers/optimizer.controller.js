const { validateOptimizeRequest } = require('../validators/optimizer.validator');
const { optimizeLoad } = require('../services/optimizer.service');

function optimize(req, res, next) {
  try {
    const error = validateOptimizeRequest(req.body);
    if (error) {
      const err = new Error(error);
      err.statusCode = 400;
      throw err;
    }

    const { truck, orders } = req.body;
    const result = optimizeLoad(truck, orders);

    res.status(200).json({
      truck_id: truck.id,
      ...result
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { optimize };
