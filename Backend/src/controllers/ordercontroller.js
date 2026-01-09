import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";
import { ROLES, ORDER_STATUS, ERROR_MESSAGES, SUCCESS_MESSAGES } from "../utils/constant.js";
import Order from "../models/ordermodel.js";
import Product from "../models/productmodel.js";
import User from "../models/usermodel.js";

// ---------------------
// CREATE ORDER WITH MULTIPLE PRODUCTS (SALESPERSON)
// ---------------------
export const createOrderWithProducts = asyncHandler(async (req, res) => {
  const { customerInfo, products, notes } = req.body;

  console.log('Creating order with data:', { customerInfo, products: products?.length, notes });

  // Validate input
  if (!customerInfo || !customerInfo.name || !customerInfo.email || !customerInfo.phone) {
    console.log('Validation failed: Missing customer info');
    return res.status(400).json({
      success: false,
      message: "Customer information is required (name, email, phone)",
    });
  }

  if (!products || products.length === 0) {
    console.log('Validation failed: No products');
    return res.status(400).json({
      success: false,
      message: "At least one product is required",
    });
  }

  try {
    // Check if customer already exists (only look for CUSTOMER role), if not create one
    let customer = await User.findOne({ 
      email: customerInfo.email,
      role: "CUSTOMER"
    });
    
    console.log('Existing customer found:', !!customer);
    
    if (!customer) {
      console.log('Creating new customer...');
      // Create new customer with a default password
      // They can reset it later if they want to login
      const defaultPassword = await bcrypt.hash('customer123', 12);
      
      customer = await User.create({
        name: customerInfo.name,
        email: customerInfo.email,
        phone: customerInfo.phone,
        address: customerInfo.address || '',
        role: "CUSTOMER",
        password: defaultPassword, // Default password for customers created via orders
        isActive: true,
      });
      
      console.log('New customer created:', customer._id);
    }

    // Validate products and calculate total
    let totalAmount = 0;
    const orderProducts = [];

    for (const item of products) {
      const product = await Product.findById(item._id);
      if (!product || product.isDeleted || !product.isActive) {
        return res.status(404).json({
          success: false,
          message: `Product ${item.name} not found or inactive`,
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`,
        });
      }

      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;

      orderProducts.push({
        product: product._id,
        quantity: item.quantity,
        priceAtOrderTime: product.price,
      });
    }

    // Get salesperson's manager
    const salesperson = await User.findById(req.user.id);
    
    if (!salesperson.manager) {
      return res.status(400).json({
        success: false,
        message: "Salesperson must be assigned to a manager",
      });
    }

    console.log('Creating order...');
    
    // Create the order
    const order = await Order.create({
      customer: customer._id,
      salesperson: req.user.id,
      manager: salesperson.manager,
      products: orderProducts,
      totalAmount,
      status: "PENDING",
      notes: notes || '',
    });

    console.log('Order created:', order._id);

    // Reserve stock (reduce available stock) when order is created
    // Stock will be permanently reduced when order is approved
    for (const item of products) {
      await Product.findByIdAndUpdate(
        item._id,
        { $inc: { stock: -item.quantity } }
      );
      console.log(`Reserved ${item.quantity} units of ${item.name}`);
    }

    // Populate the order for response
    const populatedOrder = await Order.findById(order._id)
      .populate('customer', 'name email phone')
      .populate('salesperson', 'name email')
      .populate('manager', 'name email')
      .populate('products.product', 'name price category');

    console.log('Order creation successful');

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: populatedOrder,
    });
    
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({
      success: false,
      message: "Failed to create order",
      error: error.message
    });
  }
});

// ---------------------
// CREATE ORDER (SALESPERSON) - Original single product version
// ---------------------
export const createOrder = asyncHandler(async (req, res) => {
  const { customerId, productId, quantity } = req.body;

  const product = await Product.findById(productId);
  if (!product || product.isDeleted) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  const customer = await User.findById(customerId);
  if (!customer || customer.role !== "customer") {
    return res.status(404).json({
      success: false,
      message: "Valid customer not found",
    });
  }

  const order = await Order.create({
    product: productId,
    customer: customerId,
    salesperson: req.user.id,
    manager: req.user.manager, // IMPORTANT
    quantity,
    status: "PENDING",
  });

  res.status(201).json({
    success: true,
    message: "Order created successfully",
    order,
  });
});

// ---------------------
// ASSIGN CUSTOMER TO ORDER (SALESPERSON)
// ---------------------
export const assignCustomerToOrder = asyncHandler(async (req, res) => {
  const { orderId, customerId } = req.body;

  const order = await Order.findOne({
    _id: orderId,
    salesperson: req.user.id,
  });

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found or unauthorized",
    });
  }

  const customer = await User.findById(customerId);
  if (!customer || customer.role !== "customer") {
    return res.status(404).json({
      success: false,
      message: "Valid customer not found",
    });
  }

  order.customer = customerId;
  await order.save();

  res.status(200).json({
    success: true,
    message: "Customer assigned successfully",
    order,
  });
});

// ---------------------
// VIEW OWN ORDERS (SALESPERSON)
// ---------------------
export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({
    salesperson: req.user.id,
  })
    .populate("products.product")
    .populate("customer")
    .populate("salesperson", "name email")
    .populate("manager", "name email")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: orders.length,
    orders,
  });
});

// ---------------------
// VIEW TEAM ORDERS (MANAGER)
// ---------------------
export const getTeamOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({
    manager: req.user.id,
  })
    .populate("products.product")
    .populate("customer")
    .populate("salesperson")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: orders.length,
    orders,
  });
});

// ---------------------
// APPROVE ORDER (MANAGER)
// ---------------------
export const approveOrder = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const order = await Order.findOne({
    _id: id,
    manager: req.user.id,
  }).populate('products.product');

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found or unauthorized",
    });
  }

  // Update order status and set approval timestamp
  order.status = ORDER_STATUS.APPROVED;
  order.approvedAt = new Date();
  await order.save();

  console.log(`Order ${order._id} approved - stock already reserved during order creation`);

  res.status(200).json({
    success: true,
    message: "Order approved successfully",
    order,
  });
});

// ---------------------
// REJECT ORDER (MANAGER)
// ---------------------
export const rejectOrder = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const order = await Order.findOne({
    _id: id,
    manager: req.user.id,
  }).populate('products.product');

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found or unauthorized",
    });
  }

  // Restore stock when order is rejected
  for (const item of order.products) {
    await Product.findByIdAndUpdate(
      item.product._id,
      { $inc: { stock: item.quantity } }
    );
    console.log(`Restored ${item.quantity} units of ${item.product.name} to stock`);
  }

  order.status = ORDER_STATUS.REJECTED;
  await order.save();

  res.status(200).json({
    success: true,
    message: "Order rejected successfully - stock restored",
    order,
  });
});

// ---------------------
// GET SINGLE ORDER BY ID (MANAGER/SALESPERSON/CUSTOMER)
// ---------------------
export const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  let order;
  
  // Check user role and permissions
  if (req.user.role === "MANAGER") {
    // Manager can see orders from their team
    order = await Order.findOne({
      _id: id,
      manager: req.user.id,
    });
  } else if (req.user.role === "SALESPERSON") {
    // Salesperson can see their own orders
    order = await Order.findOne({
      _id: id,
      salesperson: req.user.id,
    });
  } else if (req.user.role === "CUSTOMER") {
    // Customer can see their own orders
    order = await Order.findOne({
      _id: id,
      customer: req.user.id,
    });
  }

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found or unauthorized",
    });
  }

  // Populate the order with full details
  const populatedOrder = await Order.findById(order._id)
    .populate('customer', 'name email phone address')
    .populate('salesperson', 'name email')
    .populate('manager', 'name email')
    .populate('products.product', 'name description price category');

  res.status(200).json({
    success: true,
    order: populatedOrder,
  });
});

export const cancelOrder = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const order = await Order.findOne({
    _id: id,
    manager: req.user.id,
  }).populate('products.product');

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found or unauthorized",
    });
  }

  // Restore stock when order is cancelled (only if not already approved/delivered)
  if (order.status === 'PENDING' || order.status === 'PROCESSING') {
    for (const item of order.products) {
      await Product.findByIdAndUpdate(
        item.product._id,
        { $inc: { stock: item.quantity } }
      );
      console.log(`Restored ${item.quantity} units of ${item.product.name} to stock`);
    }
  }

  order.status = ORDER_STATUS.CANCELLED;
  await order.save();

  res.status(200).json({
    success: true,
    message: "Order cancelled successfully - stock restored",
    order,
  });
});
