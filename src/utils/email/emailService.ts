
import { OrderInvoiceProps } from "./types";
import { generateInvoiceEmailContent } from "./emailTemplates";

/**
 * Sends order invoice email to the customer
 * In a real application, this would be a backend function
 * For this demo, we'll simulate sending an email
 */
export const sendOrderInvoice = async (orderData: OrderInvoiceProps): Promise<void> => {
  try {
    // Ensure email is koushikprathu16@gmail.com
    const recipientEmail = "koushikprathu16@gmail.com";
    console.log('Sending invoice email to:', recipientEmail);
    
    // In a real implementation with a backend, you would call your API endpoint here
    // Example with fetch:
    /*
    const response = await fetch('/api/send-invoice', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({...orderData, email: recipientEmail}),
    });
    
    if (!response.ok) {
      throw new Error('Failed to send invoice email');
    }
    */
    
    // For demo purposes, we'll just create and log the email content
    const emailContent = generateInvoiceEmailContent({...orderData, email: recipientEmail});
    console.log('Email content:', emailContent);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return Promise.resolve();
  } catch (error) {
    console.error('Failed to send invoice email:', error);
    throw error;
  }
};
