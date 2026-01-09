import asyncHandler from "express-async-handler";
import Order from "../models/ordermodel.js";
import Product from "../models/productmodel.js";
import User from "../models/usermodel.js";

// ---------------------
// GET ANALYTICS DATA (MANAGER)
// ---------------------
export const getAnalytics = asyncHandler(async (req, res) => {
  const { days = 30 } = req.query;
  const managerId = req.user.id;
  
  // Calculate date range
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - parseInt(days));

  try {
    // Get all orders for this manager's team within date range
    const orders = await Order.find({
      manager: managerId,
      createdAt: { $gte: startDate, $lte: endDate }
    }).populate('products.product').populate('salesperson', 'name');

    // Calculate previous period for comparison
    const prevStartDate = new Date(startDate);
    prevStartDate.setDate(prevStartDate.getDate() - parseInt(days));
    const prevEndDate = new Date(startDate);

    const prevOrders = await Order.find({
      manager: managerId,
      createdAt: { $gte: prevStartDate, $lt: prevEndDate }
    });

    // Calculate metrics
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    const totalOrders = orders.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    const prevTotalRevenue = prevOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    const prevTotalOrders = prevOrders.length;
    const prevAvgOrderValue = prevTotalOrders > 0 ? prevTotalRevenue / prevTotalOrders : 0;

    // Calculate percentage changes
    const revenueChange = prevTotalRevenue > 0 ? ((totalRevenue - prevTotalRevenue) / prevTotalRevenue) * 100 : 0;
    const ordersChange = prevTotalOrders > 0 ? ((totalOrders - prevTotalOrders) / prevTotalOrders) * 100 : 0;
    const avgOrderValueChange = prevAvgOrderValue > 0 ? ((avgOrderValue - prevAvgOrderValue) / prevAvgOrderValue) * 100 : 0;

    // Calculate conversion rate (approved orders / total orders)
    const approvedOrders = orders.filter(order => order.status === 'APPROVED').length;
    const conversionRate = totalOrders > 0 ? (approvedOrders / totalOrders) * 100 : 0;
    
    const prevApprovedOrders = prevOrders.filter(order => order.status === 'APPROVED').length;
    const prevConversionRate = prevTotalOrders > 0 ? (prevApprovedOrders / prevTotalOrders) * 100 : 0;
    const conversionRateChange = prevConversionRate > 0 ? ((conversionRate - prevConversionRate) / prevConversionRate) * 100 : 0;

    // Get top products
    const productSales = {};
    orders.forEach(order => {
      order.products.forEach(item => {
        const productId = item.product._id.toString();
        const productName = item.product.name;
        if (!productSales[productId]) {
          productSales[productId] = {
            name: productName,
            quantity: 0,
            revenue: 0
          };
        }
        productSales[productId].quantity += item.quantity;
        productSales[productId].revenue += item.priceAtOrderTime * item.quantity;
      });
    });

    const topProducts = Object.values(productSales)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    // Get sales trend (daily data for the period)
    const salesTrend = [];
    for (let i = 0; i < parseInt(days); i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dayStart = new Date(date.setHours(0, 0, 0, 0));
      const dayEnd = new Date(date.setHours(23, 59, 59, 999));
      
      const dayOrders = orders.filter(order => 
        order.createdAt >= dayStart && order.createdAt <= dayEnd
      );
      
      const dayRevenue = dayOrders.reduce((sum, order) => sum + order.totalAmount, 0);
      
      salesTrend.push({
        date: dayStart.toISOString().split('T')[0],
        revenue: dayRevenue,
        orders: dayOrders.length
      });
    }

    // Get team performance
    const teamPerformance = {};
    orders.forEach(order => {
      const salespersonId = order.salesperson._id.toString();
      const salespersonName = order.salesperson.name;
      
      if (!teamPerformance[salespersonId]) {
        teamPerformance[salespersonId] = {
          name: salespersonName,
          orders: 0,
          revenue: 0,
          approvedOrders: 0
        };
      }
      
      teamPerformance[salespersonId].orders += 1;
      teamPerformance[salespersonId].revenue += order.totalAmount;
      if (order.status === 'APPROVED') {
        teamPerformance[salespersonId].approvedOrders += 1;
      }
    });

    const teamStats = Object.values(teamPerformance)
      .sort((a, b) => b.revenue - a.revenue);

    // Get order status distribution
    const statusDistribution = {
      PENDING: orders.filter(o => o.status === 'PENDING').length,
      APPROVED: orders.filter(o => o.status === 'APPROVED').length,
      REJECTED: orders.filter(o => o.status === 'REJECTED').length,
      PROCESSING: orders.filter(o => o.status === 'PROCESSING').length,
      SHIPPED: orders.filter(o => o.status === 'SHIPPED').length,
      DELIVERED: orders.filter(o => o.status === 'DELIVERED').length,
      CANCELLED: orders.filter(o => o.status === 'CANCELLED').length
    };

    res.status(200).json({
      success: true,
      data: {
        metrics: {
          totalRevenue: {
            value: totalRevenue,
            change: revenueChange,
            previous: prevTotalRevenue
          },
          totalOrders: {
            value: totalOrders,
            change: ordersChange,
            previous: prevTotalOrders
          },
          avgOrderValue: {
            value: avgOrderValue,
            change: avgOrderValueChange,
            previous: prevAvgOrderValue
          },
          conversionRate: {
            value: conversionRate,
            change: conversionRateChange,
            previous: prevConversionRate
          }
        },
        topProducts,
        salesTrend,
        teamPerformance: teamStats,
        statusDistribution,
        period: {
          days: parseInt(days),
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString()
        }
      }
    });

  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch analytics data",
      error: error.message
    });
  }
});

// ---------------------
// GET STOCK ANALYTICS (MANAGER)
// ---------------------
export const getStockAnalytics = asyncHandler(async (req, res) => {
  try {
    // Get all products created by this manager
    const products = await Product.find({
      createdBy: req.user.id,
      isDeleted: false
    });

    // Calculate stock metrics
    const totalProducts = products.length;
    const lowStockProducts = products.filter(p => p.stock <= 5).length;
    const outOfStockProducts = products.filter(p => p.stock === 0).length;
    const totalStockValue = products.reduce((sum, p) => sum + (p.stock * p.price), 0);

    // Get products by stock status
    const stockStatus = {
      inStock: products.filter(p => p.stock > 5),
      lowStock: products.filter(p => p.stock > 0 && p.stock <= 5),
      outOfStock: products.filter(p => p.stock === 0)
    };

    // Get top products by stock value
    const topValueProducts = products
      .map(p => ({
        name: p.name,
        stock: p.stock,
        price: p.price,
        value: p.stock * p.price
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);

    res.status(200).json({
      success: true,
      data: {
        summary: {
          totalProducts,
          lowStockProducts,
          outOfStockProducts,
          totalStockValue
        },
        stockStatus,
        topValueProducts
      }
    });

  } catch (error) {
    console.error('Stock analytics error:', error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch stock analytics",
      error: error.message
    });
  }
});