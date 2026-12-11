
import { OrderInvoiceProps } from "./types";

/**
 * Generates HTML email content for the order invoice
 */
export const generateInvoiceEmailContent = (orderData: OrderInvoiceProps): string => {
  const { orderItems, orderTotal, shippingDetails, orderId, orderDate } = orderData;
  
  // Format date for display
  const formattedDate = new Date(orderDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  // Enhanced product list HTML with larger images
  const productsHTML = orderItems.map(item => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #e1e1e1;">
        <img src="${item.imageUrl}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 4px;">
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e1e1e1;">${item.name}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e1e1e1; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e1e1e1; text-align: right;">$${item.price.toFixed(2)}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e1e1e1; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `).join('');
  
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Confirmation - BANKAI-BOX</title>
      <style>
        body {
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f8f9fa;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .header {
          background: linear-gradient(135deg, #111827 0%, #1f2937 100%);
          color: #ffffff;
          padding: 25px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
          letter-spacing: 1px;
          color: #e63946;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        .content {
          padding: 25px;
        }
        .order-info {
          background: rgba(243, 244, 246, 0.8);
          padding: 18px;
          border-radius: 6px;
          margin-bottom: 25px;
          border-left: 4px solid #e63946;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin: 20px 0;
        }
        th {
          background: #f3f4f6;
          padding: 12px;
          text-align: left;
          font-weight: 600;
        }
        .footer {
          background: linear-gradient(135deg, #111827 0%, #1f2937 100%);
          color: #ffffff;
          text-align: center;
          padding: 20px;
          font-size: 14px;
        }
        .highlight {
          color: #e63946;
          font-weight: bold;
        }
        .btn {
          display: inline-block;
          background: #e63946;
          color: white;
          padding: 12px 24px;
          text-decoration: none;
          border-radius: 4px;
          margin-top: 15px;
          font-weight: 600;
          text-transform: uppercase;
          font-size: 14px;
          letter-spacing: 0.5px;
        }
        .anime-banner {
          width: 100%;
          height: 120px;
          background: url('https://i.imgur.com/JYmKrZ5.jpg') center/cover;
          position: relative;
        }
        .anime-banner:before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="anime-banner"></div>
        <div class="header">
          <h1>BANKAI-BOX</h1>
          <p>Thank You For Your Order!</p>
        </div>
        <div class="content">
          <h2>Order Confirmation</h2>
          <p>Hi there,</p>
          <p>Thank you for shopping with BANKAI-BOX! Your order has been received and is being processed.</p>
          
          <div class="order-info">
            <h3>Order Details</h3>
            <p><strong>Order Number:</strong> ${orderId}</p>
            <p><strong>Date:</strong> ${formattedDate}</p>
          </div>
          
          <h3>Items Ordered</h3>
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Product</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Price</th>
                <th style="text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${productsHTML}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="4" style="padding: 12px; text-align: right; font-weight: bold;">Subtotal:</td>
                <td style="padding: 12px; text-align: right;">$${orderTotal.toFixed(2)}</td>
              </tr>
              <tr>
                <td colspan="4" style="padding: 12px; text-align: right; font-weight: bold;">Shipping:</td>
                <td style="padding: 12px; text-align: right;">Free</td>
              </tr>
              <tr>
                <td colspan="4" style="padding: 12px; text-align: right; font-weight: bold;">Total:</td>
                <td style="padding: 12px; text-align: right; font-weight: bold; color: #e63946;">$${orderTotal.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
          
          <div class="order-info" style="margin-top: 20px;">
            <h3>Shipping Address</h3>
            <p>${shippingDetails.name}</p>
            <p>${shippingDetails.address}</p>
            <p>${shippingDetails.city}, ${shippingDetails.postalCode}</p>
            <p>${shippingDetails.country}</p>
            <p>Phone: ${shippingDetails.phone}</p>
          </div>
          
          <p>If you have any questions about your order, please contact our customer service.</p>
          
          <p>Track your order status in your account:</p>
          <a href="#" class="btn">Track My Order</a>
          
          <p style="margin-top: 30px;">Thank you for shopping with us!</p>
          <p>The BANKAI-BOX Team</p>
        </div>
        <div class="footer">
          <p>&copy; 2025 BANKAI-BOX - Your Ultimate Anime Merchandise Store</p>
        </div>
      </div>
    </body>
    </html>
  `;
};
