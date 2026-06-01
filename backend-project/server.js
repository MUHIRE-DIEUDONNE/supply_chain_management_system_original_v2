const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const session = require("express-session");
const bcrypt = require("bcryptjs");

const app = express();

app.use(express.json());

/* =======================
   CORS
======================= */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* =======================
   SESSION
======================= */
app.use(
  session({
    secret: "scms_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);

/* =======================
   MYSQL
======================= */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "SCMS",
});

db.connect((err) => {
  if (err) {
    console.log("DB ERROR:", err);
  } else {
    console.log("MySQL Connected Successfully");
  }
});

/* =======================
   REGISTER
======================= */
app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users(username,password) VALUES (?,?)",
      [username, hashedPassword],
      (err) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: "User already exists or DB error",
            error: err,
          });
        }

        res.json({
          success: true,
          message: "User Registered Successfully",
        });
      }
    );
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

/* =======================
   LOGIN
======================= */
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=?",
    [username],
    async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(401).json({
          success: false,
          message: "User Not Found",
        });
      }

      const user = result[0];

      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(401).json({
          success: false,
          message: "Wrong Password",
        });
      }

      req.session.user = user;

      res.json({
        success: true,
        message: "Login Successful",
        user,
      });
    }
  );
});

/* =======================
   DASHBOARD
======================= */
app.get("/api/dashboard", (req, res) => {
  db.query("SELECT COUNT(*) AS total FROM supplier", (err, suppliers) => {
    if (err) return res.status(500).json(err);

    db.query("SELECT COUNT(*) AS total FROM shipment", (err2, shipments) => {
      if (err2) return res.status(500).json(err2);

      db.query("SELECT COUNT(*) AS total FROM delivery", (err3, deliveries) => {
        if (err3) return res.status(500).json(err3);

        db.query("SELECT COUNT(*) AS total FROM users", (err4, users) => {
          if (err4) return res.status(500).json(err4);

          res.json({
            suppliers: suppliers[0].total,
            shipments: shipments[0].total,
            deliveries: deliveries[0].total,
            users: users[0].total,
          });
        });
      });
    });
  });
});

/* =======================
   SUPPLIERS
======================= */
app.get("/api/suppliers", (req, res) => {
  db.query("SELECT * FROM supplier", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.post("/api/suppliers", (req, res) => {
  const { supplierCode, supplierName, telephone, address, email } = req.body;

  if (!supplierCode || !supplierName) {
    return res.status(400).json({
      message: "supplierCode and supplierName required",
    });
  }

  db.query(
    `INSERT INTO supplier (supplierCode, supplierName, telephone, address, email)
     VALUES (?, ?, ?, ?, ?)`,
    [supplierCode, supplierName, telephone, address, email],
    (err) => {
      if (err) {
        return res.status(500).json({ message: err.sqlMessage });
      }

      res.json({
        success: true,
        message: "Supplier added successfully",
      });
    }
  );
});

app.put("/api/suppliers/:id", (req, res) => {
  db.query(
    `UPDATE supplier SET
      supplierName=?,
      telephone=?,
      address=?,
      email=?
     WHERE supplierCode=?`,
    [
      req.body.supplierName,
      req.body.telephone,
      req.body.address,
      req.body.email,
      req.params.id,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Supplier updated",
      });
    }
  );
});

app.delete("/api/suppliers/:id", (req, res) => {
  db.query(
    "DELETE FROM supplier WHERE supplierCode=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Supplier deleted",
      });
    }
  );
});

/* =======================
   SHIPMENTS
======================= */
app.get("/api/shipments", (req, res) => {
  db.query("SELECT * FROM shipment", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.post("/api/shipments", (req, res) => {
  const {
    shipmentNumber,
    supplierCode,
    shipmentDate,
    shipmentStatus,
    destination,
  } = req.body;

  if (!shipmentNumber || !supplierCode) {
    return res.status(400).json({
      message: "shipmentNumber and supplierCode are required",
    });
  }

  db.query(
    `INSERT INTO shipment (shipmentNumber, supplierCode, shipmentDate, shipmentStatus, destination)
     VALUES (?, ?, ?, ?, ?)`,
    [shipmentNumber, supplierCode, shipmentDate, shipmentStatus, destination],
    (err) => {
      if (err) {
        return res.status(500).json({ message: err.sqlMessage });
      }

      res.json({
        success: true,
        message: "Shipment added successfully",
      });
    }
  );
});

app.put("/api/shipments/:id", (req, res) => {
  const { supplierCode, shipmentDate, shipmentStatus, destination } = req.body;

  db.query(
    `UPDATE shipment SET
      supplierCode=?,
      shipmentDate=?,
      shipmentStatus=?,
      destination=?
     WHERE shipmentNumber=?`,
    [supplierCode, shipmentDate, shipmentStatus, destination, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ message: err.sqlMessage });

      res.json({
        success: true,
        message: "Shipment updated",
      });
    }
  );
});

app.delete("/api/shipments/:id", (req, res) => {
  db.query(
    "DELETE FROM shipment WHERE shipmentNumber=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ message: err.sqlMessage });

      res.json({
        success: true,
        message: "Shipment deleted",
      });
    }
  );
});

/* =======================
   DELIVERIES
======================= */
app.get("/api/deliveries", (req, res) => {
  db.query("SELECT * FROM delivery", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.post("/api/deliveries", (req, res) => {
  const {
    deliveryCode,
    shipmentNumber,
    deliveryDate,
    quantityDelivered,
    deliveryStatus,
  } = req.body;

  if (!deliveryCode || !shipmentNumber) {
    return res.status(400).json({
      message: "deliveryCode and shipmentNumber are required",
    });
  }

  db.query(
    `INSERT INTO delivery (deliveryCode, shipmentNumber, deliveryDate, quantityDelivered, deliveryStatus)
     VALUES (?, ?, ?, ?, ?)`,
    [deliveryCode, shipmentNumber, deliveryDate, quantityDelivered, deliveryStatus],
    (err) => {
      if (err) return res.status(500).json({ message: err.sqlMessage });

      res.json({
        success: true,
        message: "Delivery added successfully",
      });
    }
  );
});

app.put("/api/deliveries/:id", (req, res) => {
  const {
    shipmentNumber,
    deliveryDate,
    quantityDelivered,
    deliveryStatus,
  } = req.body;

  db.query(
    `UPDATE delivery SET
      shipmentNumber=?,
      deliveryDate=?,
      quantityDelivered=?,
      deliveryStatus=?
     WHERE deliveryCode=?`,
    [shipmentNumber, deliveryDate, quantityDelivered, deliveryStatus, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ message: err.sqlMessage });

      res.json({
        success: true,
        message: "Delivery updated",
      });
    }
  );
});

app.delete("/api/deliveries/:id", (req, res) => {
  db.query(
    "DELETE FROM delivery WHERE deliveryCode=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ message: err.sqlMessage });

      res.json({
        success: true,
        message: "Delivery deleted",
      });
    }
  );
});

/* =======================
   REPORTS
======================= */
app.get("/api/reports/suppliers", (req, res) => {
  const { search, period } = req.query;

  let where = "WHERE 1=1";
  const params = [];

  if (search) {
    where += " AND (supplierCode LIKE ? OR supplierName LIKE ? OR email LIKE ? OR telephone LIKE ?)";
    const s = `%${search}%`;
    params.push(s, s, s, s);
  }

  if (period === "daily") {
    where += " AND DATE(createdAt) = CURDATE()";
  } else if (period === "weekly") {
    where += " AND createdAt >= DATE_SUB(NOW(), INTERVAL 7 DAY)";
  } else if (period === "monthly") {
    where += " AND createdAt >= DATE_SUB(NOW(), INTERVAL 30 DAY)";
  }

  db.query(`SELECT * FROM supplier ${where}`, params, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.get("/api/reports/shipments", (req, res) => {
  const { search, period } = req.query;

  let where = "WHERE 1=1";
  const params = [];

  if (search) {
    where += " AND (shipmentNumber LIKE ? OR supplierCode LIKE ? OR destination LIKE ? OR shipmentStatus LIKE ?)";
    const s = `%${search}%`;
    params.push(s, s, s, s);
  }

  if (period === "daily") {
    where += " AND DATE(shipmentDate) = CURDATE()";
  } else if (period === "weekly") {
    where += " AND shipmentDate >= DATE_SUB(NOW(), INTERVAL 7 DAY)";
  } else if (period === "monthly") {
    where += " AND shipmentDate >= DATE_SUB(NOW(), INTERVAL 30 DAY)";
  }

  db.query(`SELECT * FROM shipment ${where}`, params, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.get("/api/reports/deliveries", (req, res) => {
  const { search, period } = req.query;

  let where = "WHERE 1=1";
  const params = [];

  if (search) {
    where += " AND (deliveryCode LIKE ? OR shipmentNumber LIKE ? OR deliveryStatus LIKE ?)";
    const s = `%${search}%`;
    params.push(s, s, s);
  }

  if (period === "daily") {
    where += " AND DATE(deliveryDate) = CURDATE()";
  } else if (period === "weekly") {
    where += " AND deliveryDate >= DATE_SUB(NOW(), INTERVAL 7 DAY)";
  } else if (period === "monthly") {
    where += " AND deliveryDate >= DATE_SUB(NOW(), INTERVAL 30 DAY)";
  }

  db.query(`SELECT * FROM delivery ${where}`, params, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* =======================
   SERVER
======================= */
console.log("SERVER STARTING...");
app.listen(5000, () => {
  console.log("Server running on port 5000");
});