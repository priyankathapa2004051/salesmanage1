import asyncHandler from "express-async-handler";
import Product from "../models/productmodel.js";
import Order from "../models/ordermodel.js";

// ---------------------
// ADJUST PRODUCT STOCK (MANAGER)
// ---------------------
export const adjustStock = asyncHandler(async (req, res) => {
  const { productId, adjustment, reason } = req.body;

  if (!productId || adjustment === undefined) {
    return res.status(400).json({
      success: false,
      message: "Product ID and adjustment amount are required",
    });
  }

  const product = await Product.findOne({
    _id: productId,
    isDeleted: false
  });

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found or unauthorized",
    });
  }

  const oldStock = product.stock;
  const newStock = Math.max(0, oldStock + adjustment);

  await Product.findByIdAndUpdate(productId, { stock: newStock });

  console.log(`Stock adjusted for ${product.name}: ${oldStock} → ${newStock} (${adjustment > 0 ? '+' : ''}${adjustment})`);
  if (reason) {
    console.log(`Reason: ${reason}`);
  }

  res.status(200).json({
    success: true,
    message: "Stock adjusted successfully",
    data: {
      productName: product.name,
      oldStock,
      newStock,
      adjustment,
      reason: reason || 'Manual adjustment'
    }
  });
});

// ---------------------
// RESTORE STOCK FOR REJECTED/CANCELLED ORDERS (UTILITY)
// ---------------------
export const restoreStockForOrder = asyncHandler(async (req, res) => {
  const { orderId } = req.params;

  const order = await Order.findById(orderId).populate('products.product');

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  if (order.status !== 'REJECTED' && order.status !== 'CANCELLED') {
    return res.status(400).json({
      success: false,
      message: "Stock can only be restored for rejected or cancelled orders",
    });
  }

  // Restore stock
  for (const item of order.products) {
    await Product.findByIdAndUpdate(
      item.product._id,
      { $inc: { stock: item.quantity } }
    );
    console.log(`Restored ${item.quantity} units of ${item.product.name}`);
  }

  res.status(200).json({
    success: true,
    message: "Stock restored successfully",
    orderId: order._id
  });
});

// ---------------------
// GET STOCK MOVEMENTS (MANAGER)
// ---------------------
export const getStockMovements = asyncHandler(async (req, res) => {
  const { days = 30 } = req.query;
  
  // Calculate date range
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - parseInt(days));

  // Get orders that affected stock
  const orders = await Order.find({
    manager: req.user.id,
    createdAt: { $gte: startDate, $lte: endDate }
  })
  .populate('products.product', 'name')
  .populate('salesperson', 'name')
  .sort({ createdAt: -1 });

  const stockMovements = [];

  orders.forEach(order => {
    order.products.forEach(item => {
      // Stock reserved when order created
      stockMovements.push({
        date: order.createdAt,
        productName: item.product.name,
        type: 'RESERVED',
        quantity: -item.quantity,
        orderId: order._id,
        orderStatus: order.status,
        salesperson: order.salesperson.name,
        reason: `Order created by ${order.salesperson.name}`
      });

      // Stock restored if order rejected/cancelled
      if (order.status === 'REJECTED' || order.status === 'CANCELLED') {
        stockMovements.push({
          date: order.updatedAt,
          productName: item.product.name,
          type: order.status === 'REJECTED' ? 'RESTORED_REJECTED' : 'RESTORED_CANCELLED',
          quantity: item.quantity,
          orderId: order._id,
          orderStatus: order.status,
          salesperson: order.salesperson.name,
          reason: `Order ${order.status.toLowerCase()} - stock restored`
        });
      }
    });
  });

  // Sort by date (most recent first)
  stockMovements.sort((a, b) => new Date(b.date) - new Date(a.date));

  res.status(200).json({
    success: true,
    data: {
      movements: stockMovements,
      period: {
        days: parseInt(days),
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString()
      }
    }
  });
});