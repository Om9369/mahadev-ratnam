import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendOrderConfirmationEmail(order, userEmail) {
  if (!resend) return { success: false, error: 'Resend API key missing' };

  try {
    const { data, error } = await resend.emails.send({
      from: 'Mahadev Ratnam <orders@mahadevratnam.com>',
      to: [userEmail],
      subject: `Order Confirmation - ${order.order_number}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #C9A84C; margin: 0;">Mahadev Ratnam</h1>
            <p style="color: #7A6650; margin: 5px 0;">Gold Jewellery Wholesaler</p>
          </div>
          
          <div style="background: #FCF8F3; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #2D2219; margin-top: 0;">Order Confirmation</h2>
            <p style="color: #7A6650;">Order Number: <strong>${order.order_number}</strong></p>
            <p style="color: #7A6650;">Total Amount: <strong>₹${order.total_amount.toLocaleString('en-IN')}</strong></p>
            <p style="color: #7A6650;">Status: <strong>${order.status.toUpperCase()}</strong></p>
          </div>
          
          <div style="background: #0F0A06; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <h3 style="color: #C9A84C; margin-top: 0;">What's Next?</h3>
            <ul style="color: #E8C97A; line-height: 1.8;">
              <li>We'll contact you via WhatsApp to confirm exact pricing based on live gold rate</li>
              <li>Making charges will be confirmed before final payment</li>
              <li>Shipping details will be shared after confirmation</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="https://wa.me/919369895157" style="background: #25D366; color: white; padding: 12px 24px; text-decoration: none; border-radius: 25px; display: inline-block;">
              Contact on WhatsApp
            </a>
          </div>
          
          <p style="text-align: center; color: #9A8870; font-size: 12px; margin-top: 30px;">
            Thank you for choosing Mahadev Ratnam!
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Email error:', error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, error };
  }
}

export async function sendWelcomeEmail(userEmail, userName) {
  if (!resend) return { success: false, error: 'Resend API key missing' };
  try {
    const { data, error } = await resend.emails.send({
      from: 'Mahadev Ratnam <welcome@mahadevratnam.com>',
      to: [userEmail],
      subject: 'Welcome to Mahadev Ratnam!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #C9A84C; margin: 0;">Mahadev Ratnam</h1>
            <p style="color: #7A6650; margin: 5px 0;">Gold Jewellery Wholesaler</p>
          </div>
          
          <div style="background: #FCF8F3; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #2D2219; margin-top: 0;">Welcome, ${userName}!</h2>
            <p style="color: #7A6650; line-height: 1.6;">
              Thank you for registering with Mahadev Ratnam. We're excited to have you as part of our wholesale jewellery family.
            </p>
          </div>
          
          <div style="background: #0F0A06; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <h3 style="color: #C9A84C; margin-top: 0;">Exclusive Benefits</h3>
            <ul style="color: #E8C97A; line-height: 1.8;">
              <li>Access to wholesale pricing</li>
              <li>Priority customer support</li>
              <li>Early access to new collections</li>
              <li>Pan India delivery</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="https://mahadevratnam.com/products" style="background: #C9A84C; color: #0F0A06; padding: 12px 24px; text-decoration: none; border-radius: 25px; display: inline-block;">
              Browse Collections
            </a>
          </div>
          
          <p style="text-align: center; color: #9A8870; font-size: 12px; margin-top: 30px;">
            Questions? Contact us on WhatsApp: +91 93698 95157
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Email error:', error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, error };
  }
}
