import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

interface MockEmail {
  id: string;
  to: string;
  customerName: string;
  orderId: string;
  subject: string;
  body: string;
  triggerStatus: string;
  timestamp: string;
}

interface OrderRecord {
  id: string;
  event: string;
  customerName: string;
  email: string;
  plates: number;
  time: string;
  amount: string;
  status: 'pending' | 'confirmed' | 'sourcing' | 'cooking' | 'delivered';
}

let sentEmails: MockEmail[] = [
  {
    id: "mail-init-1",
    to: "suresh.gouni@example.com",
    customerName: "Suresh Gouni",
    orderId: "ORD-9912",
    subject: "🍽️ Order #ORD-9912 is now CONFIRMED - Inti Bhojanam",
    body: "Namaskaram Suresh Gouni! Your Telugu traditional catering order for 'Suresh & Kavya Wedding' is confirmed. Our culinary team has initiated raw material sourcing.",
    triggerStatus: "confirmed",
    timestamp: new Date(Date.now() - 3600000).toISOString()
  }
];

let ordersStore: OrderRecord[] = [
  { id: 'ORD-9912', event: 'Suresh & Kavya Wedding', customerName: 'Suresh Gouni', email: 'suresh.gouni@example.com', plates: 650, time: 'Today, 12:30 PM', amount: '₹2,08,000', status: 'pending' },
  { id: 'ORD-9884', event: 'TechCorp Annual Lunch', customerName: 'Rajesh Sharma', email: 'rajesh.sharma@techcorp.in', plates: 220, time: 'Tomorrow, 1:00 PM', amount: '₹68,200', status: 'pending' },
  { id: 'ORD-9840', event: 'Reddy Griha Pravesham', customerName: 'Anitha Reddy', email: 'anitha.reddy@gmail.com', plates: 150, time: 'June 29, 11:00 AM', amount: '₹49,500', status: 'pending' },
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check API
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "Inti Bhojanam", version: "1.0.0" });
  });

  // Get orders list
  app.get("/api/orders", (req, res) => {
    res.json({ status: "success", orders: ordersStore });
  });

  // Get sent mock emails
  app.get("/api/notifications/emails", (req, res) => {
    res.json({ status: "success", count: sentEmails.length, emails: sentEmails });
  });

  // Order status update endpoint triggering mock email notification service
  app.post("/api/orders/status", (req, res) => {
    const { orderId, oldStatus, newStatus, customerName, customerEmail, eventName } = req.body;

    if (!orderId || !newStatus) {
      return res.status(400).json({ status: "error", message: "orderId and newStatus are required" });
    }

    // Find order in memory store
    const orderIndex = ordersStore.findIndex(o => o.id === orderId);
    let targetOrder = orderIndex !== -1 ? ordersStore[orderIndex] : null;

    const prev = (oldStatus || (targetOrder ? targetOrder.status : "pending")).toLowerCase();
    const curr = newStatus.toLowerCase();

    if (targetOrder) {
      targetOrder.status = curr as any;
    }

    let emailTriggered = false;
    let createdEmail: MockEmail | null = null;

    // Trigger notification when status transitions from 'pending' to 'confirmed' or 'delivered'
    const isTransitionFromPending = prev === "pending" && (curr === "confirmed" || curr === "delivered");

    if (isTransitionFromPending) {
      emailTriggered = true;
      const recEmail = customerEmail || (targetOrder ? targetOrder.email : 'host@example.com');
      const recName = customerName || (targetOrder ? targetOrder.customerName : 'Valued Host');
      const evt = eventName || (targetOrder ? targetOrder.event : 'Authentic Telugu Feast');

      const subject = curr === 'confirmed'
        ? `✅ Order #${orderId} CONFIRMED - Inti Bhojanam Catering`
        : `🎉 Order #${orderId} DELIVERED - Inti Bhojanam Catering`;

      const body = curr === 'confirmed'
        ? `Namaskaram ${recName}!\n\nGreat news! Your order #${orderId} for "${evt}" has been officially updated from '${prev}' to 'CONFIRMED'.\n\nOur Master Chefs have locked in your traditional Telugu banquet menu and booked farm-fresh banana leaves and organic spices. We look forward to serving your guests!`
        : `Namaskaram ${recName}!\n\nYour order #${orderId} for "${evt}" has been marked as 'DELIVERED'.\n\nWe hope the authentic Guntur & Godavari flavors delighted your esteemed guests. Thank you for making Inti Bhojanam part of your celebration!`;

      createdEmail = {
        id: `mail-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        to: recEmail,
        customerName: recName,
        orderId,
        subject,
        body,
        triggerStatus: curr,
        timestamp: new Date().toISOString()
      };

      sentEmails.unshift(createdEmail);

      console.log("\n==========================================================");
      console.log("📨 [MOCK EMAIL NOTIFICATION SERVICE TRIGGERED]");
      console.log(`TO: ${createdEmail.to} (${createdEmail.customerName})`);
      console.log(`SUBJECT: ${createdEmail.subject}`);
      console.log(`STATUS TRANSITION: [${prev.toUpperCase()}] -> [${curr.toUpperCase()}]`);
      console.log("BODY:");
      console.log(createdEmail.body);
      console.log("==========================================================\n");
    }

    res.json({
      status: "success",
      orderId,
      previousStatus: prev,
      currentStatus: curr,
      emailTriggered,
      notification: createdEmail
    });
  });

  // Mock catering backend API routes
  app.get("/api/platters", (req, res) => {
    res.json({
      status: "success",
      count: 3,
      data: [
        { id: "p1", title: 'The "Vana Bhojanam" Festive Platter', price: 320 },
        { id: "p2", title: "Royal Nizam & Andhra Feast", price: 480 },
        { id: "p3", title: "Corporate Smart Box & Tiffins", price: 180 },
      ]
    });
  });

  app.post("/api/orders", (req, res) => {
    const order = req.body;
    res.status(201).json({
      status: "success",
      message: "ఇంటి భోజనం order confirmed",
      orderId: `IB-${Date.now()}`,
      data: order
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Inti Bhojanam server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
