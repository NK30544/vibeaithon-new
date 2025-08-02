import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

interface BulkEmailParams {
  to: string[];
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await mailService.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text || "",
      html: params.html || "",
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export async function sendBulkEmail(params: BulkEmailParams): Promise<{ 
  success: boolean; 
  sent: number; 
  failed: number; 
  errors: string[] 
}> {
  const results = {
    success: true,
    sent: 0,
    failed: 0,
    errors: [] as string[]
  };

  // Send emails in batches to avoid rate limiting
  const batchSize = 100;
  for (let i = 0; i < params.to.length; i += batchSize) {
    const batch = params.to.slice(i, i + batchSize);
    
    try {
      await mailService.send({
        to: batch,
        from: params.from,
        subject: params.subject,
        text: params.text || "",
        html: params.html || "",
      });
      results.sent += batch.length;
    } catch (error: any) {
      console.error('Batch email error:', error);
      results.failed += batch.length;
      
      // Extract detailed SendGrid error information
      if (error.response?.body?.errors) {
        console.log('Full SendGrid error response:', JSON.stringify(error.response.body, null, 2));
        const sgErrors = error.response.body.errors.map((e: any) => 
          e.message || e.field || JSON.stringify(e) || 'SendGrid error'
        );
        results.errors.push(...sgErrors);
      } else {
        results.errors.push(error.message || 'Unknown error');
      }
      results.success = false;
    }
  }

  return results;
}

export function generateEmailTemplate(content: string, subject: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${subject}</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f9fafb;
        }
        .email-container {
            background: white;
            border-radius: 12px;
            padding: 40px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
        }
        .logo {
            font-size: 28px;
            font-weight: bold;
            color: #333;
            margin-bottom: 10px;
        }
        .logo .red {
            color: #dc2626;
        }
        .tagline {
            color: #6b7280;
            font-size: 14px;
        }
        .content {
            margin: 30px 0;
            white-space: pre-line;
        }
        .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            text-align: center;
            color: #6b7280;
            font-size: 14px;
        }
        .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            margin: 20px 0;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <div class="logo">vibe<span class="red">AI</span>thon</div>
            <div class="tagline">AI Innovation Hackathon Platform</div>
        </div>
        
        <div class="content">
            ${content}
        </div>
        
        <div class="footer">
            <p>Best regards,<br>The vibeAIthon Team</p>
            <p>Follow us for updates and AI innovation insights</p>
        </div>
    </div>
</body>
</html>
  `;
}