// lib/mail.ts
import { Resend } from "resend";
import "server-only";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmailVerification = async (email: string, token: string) => {
  try {
    const { data, error } = await resend.emails.send({
      from: "NextAuth <onboarding@resend.dev>",
      to: [email],
      subject: "✨ Verify your email for NextAuth",
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #f4f4f7; padding: 40px; color: #333;">
          <div style="max-width: 480px; margin: auto; background: #ffffff; border-radius: 10px; padding: 30px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
            
            <h2 style="text-align: center; color: #4CAF50; margin-bottom: 20px;">
              Welcome to <span style="color:#111">NextAuth</span> 🎉
            </h2>
            
            <p style="font-size: 15px; line-height: 1.6; text-align: center;">
              Thanks for signing up! Please verify your email address to get started. 
              Just click the button below:
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXTAUTH_URL}/api/auth/verify-email?token=${token}" 
                 style="background: linear-gradient(90deg, #4CAF50, #45A049); 
                        padding: 14px 28px; 
                        color: white; 
                        text-decoration: none; 
                        border-radius: 6px; 
                        font-weight: bold; 
                        display: inline-block;">
                ✅ Verify Email
              </a>
            </div>
            
            <p style="font-size: 13px; color: #777; text-align: center; margin-top: 20px;">
              If you didn’t request this, you can safely ignore this email.<br>
              The link will expire in 30 minutes.
            </p>
          </div>
          
          <p style="text-align: center; font-size: 12px; color: #aaa; margin-top: 25px;">
            © ${new Date().getFullYear()} NextAuth Inc. All rights reserved.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return { success: false, error };
    }

    return { success: true, id: data?.id };
  } catch (error) {
    console.error("Send verification error:", error);
    return { success: false, error };
  }
};
