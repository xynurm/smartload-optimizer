# 🚚 SmartLoad Optimizer API

SmartLoad Optimizer is a **Node.js + Express** REST API designed to determine the optimal combination of shipment orders that can be loaded onto a single truck, maximizing revenue while respecting weight, volume, route, and compatibility constraints.

This project is built as a solution to the **"Optimal Truck Load Planner"** problem.

---

## 📦 Tech Stack

- Node.js
- Express.js
- Docker & Docker Compose

---

## 📁 Project Structure

```
smartload-optimizer/
│
├── src/
│   ├── app.js
│   ├── server.js
│   │
│   ├── routes/
│   │   └── optimizer.routes.js
│   │
│   ├── controllers/
│   │   └── optimizer.controller.js
│   │
│   ├── services/
│   │   └── optimizer.service.js
│   │
│   ├── validators/
│   │   └── optimizer.validator.js
│   │
│   ├── utils/
│   │   └── compatibility.util.js
│   │
│   └── middlewares/
│       └── error.middleware.js
│
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

---

## 🚀 How To Run
#### Running Locally

```bash
git clone https://github.com/xynurm/smartload-optimizer.git
cd smartload-optimizer
npm install
npm run start
```

Server will be available at:
```
http://localhost:8080
```

---

#### Running with Docker

```bash
git clone https://github.com/xynurm/smartload-optimizer.git
cd smartload-optimizer
npm install
docker-compose up --build
```


Server will be available at:

```
http://localhost:8080
```

## 📡 API Endpoint
### **GET /healthz**

Example URL: http://localhost:8080/healthz

### Successful Response (200)
```json
{
    "status": "ok"
}
```

### **POST /api/v1/load-optimizer/optimize**

Determines the optimal combination of orders for a given truck.

Example URL: http://localhost:8080/api/v1/load-optimizer/optimize

### Request Body

```json
{
  "truck": {
    "id": "truck-123",
    "max_weight_lbs": 44000,
    "max_volume_cuft": 3000
  },
  "orders": [
    {
      "id": "ord-001",
      "payout_cents": 250000,
      "weight_lbs": 18000,
      "volume_cuft": 1200,
      "origin": "Los Angeles, CA",
      "destination": "Dallas, TX",
      "pickup_date": "2025-12-05",
      "delivery_date": "2025-12-09",
      "is_hazmat": false
    },
    {
      "id": "ord-002",
      "payout_cents": 180000,
      "weight_lbs": 12000,
      "volume_cuft": 900,
      "origin": "Los Angeles, CA",
      "destination": "Dallas, TX",
      "pickup_date": "2025-12-04",
      "delivery_date": "2025-12-10",
      "is_hazmat": false
    },
    {
      "id": "ord-003",
      "payout_cents": 320000,
      "weight_lbs": 30000,
      "volume_cuft": 1800,
      "origin": "Los Angeles, CA",
      "destination": "Dallas, TX",
      "pickup_date": "2025-12-06",
      "delivery_date": "2025-12-08",
      "is_hazmat": true
    }
  ]
}
```

---

### Successful Response (200)

```json
{
  "truck_id": "truck-123",
  "selected_order_ids": ["ord-001", "ord-002"],
  "total_payout_cents": 430000,
  "total_weight_lbs": 30000,
  "total_volume_cuft": 2100,
  "utilization_weight_percent": 68.18,
  "utilization_volume_percent": 70.0
}
```

---

### Error Response (400)

```json
{
  "error": "Maximum 22 orders allowed"
}
```

---

## ⚠️ Constraints

| Rule       | Description                       |
| ---------- | --------------------------------- |
| Max orders | **22 orders maximum** per request |
| Algorithm  | Bitmask Dynamic Programming (2^n) |
| Execution  | Must complete under 2 seconds     |

If `orders.length > 22`, the request will be rejected with **HTTP 400**.

---

## 🧠 Algorithm Overview

The optimizer uses a **bitmask dynamic programming approach** to evaluate all possible order combinations:

- Each order is represented as a bit
- All subsets (2^n) are evaluated
- Invalid combinations (exceeding weight/volume) are pruned
- The combination with the highest total payout is selected

This is equivalent to a **0/1 Knapsack Problem with two constraints (weight & volume)**.

---

## 🛡 Validation Rules

- `truck.max_weight_lbs` → required, number
- `truck.max_volume_cuft` → required, number
- `orders` → array, **maximum 22 items**
- Each order must contain:
  - `id` → string
  - `payout_cents` → positive integer
  - `weight_lbs` → positive number
  - `volume_cuft` → positive number
  - `origin` → string
  - `destination` → string
  - `pickup_date` → ISO date string
  - `delivery_date` → ISO date string

---

## 🧩 Compatibility Rules

Orders can be combined only if:

- Same origin city
- Same destination city
- No time window conflict
- Hazmat compatibility is respected

All compatibility checks are handled in:

```
src/utils/compatibility.util.js
```

---

## 🛠 Error Handling

All unexpected errors are handled by:

```
src/middlewares/error.middleware.js
```

Standard error response format:

```json
{
  "error": "Human readable message"
}
```

---

## 🧪 Testing Tips

### Test Order Limit (Should Fail)

```bash
# Send more than 22 orders → expect HTTP 400
```

### Test Valid Scenario

```bash
# Send maximum 22 orders → expect optimal result
```

---

