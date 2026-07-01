import Order from "../models/order.model.js";
import User from "../models/userModel.js";
import { v2 as cloudinary } from "cloudinary";

// Global Place Order (Handles COD, EasyPaisa, JazzCash)
export const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address, paymentMethod } = req.body;
    const screenshotFile = req.file;

    // Parse data if coming as string from FormData
    const parsedItems =
      typeof items === "string" ? JSON.parse(items) : items;

    const parsedAddress =
      typeof address === "string" ? JSON.parse(address) : address;

    let screenshotUrl = "";

    // Upload screenshot if exists
    if (screenshotFile) {
      const uploadResponse = await cloudinary.uploader.upload(
        screenshotFile.path,
        {
          resource_type: "image",
          folder: "payment_screenshots",
        }
      );

      screenshotUrl = uploadResponse.secure_url;
    }

    // Order Data
    const orderData = {
      userId,
      items: parsedItems,
      address: parsedAddress,
      amount: Number(amount),
      paymentMethod,
      payment: false,
      paymentScreenshot: screenshotUrl,
      date: Date.now(),
    };

    // Save Order
    const newOrder = new Order(orderData);
    await newOrder.save();

    // Clear Cart
    await User.findByIdAndUpdate(userId, {
      cartData: {},
    });

    res.status(200).json({
      success: true,
      message: "Order placed successfully. Awaiting verification.",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Orders
export const allOrders = async (req, res) => {
  try {
    const orders = await Order.find({});

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// User Orders
export const userOrders = async (req, res) => {
  try {
    const { userId } = req.body;

    const orders = await Order.find({ userId });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Order Status
export const updateStatus = async (req, res) => {
  try {
    const { orderId, status, payment } = req.body;

    const updateData = {};

    if (status) updateData.status = status;

    if (payment !== undefined) {
      updateData.payment = payment;
    }

    await Order.findByIdAndUpdate(orderId, updateData);

    res.status(200).json({
      success: true,
      message: "Updated Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};