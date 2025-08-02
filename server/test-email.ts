import { MailService } from '@sendgrid/mail';

// Test SendGrid configuration
export async function testSendGrid() {
  if (!process.env.SENDGRID_API_KEY) {
    console.log('❌ SENDGRID_API_KEY not found');
    return;
  }

  console.log('✅ SENDGRID_API_KEY found');
  
  const mailService = new MailService();
  mailService.setApiKey(process.env.SENDGRID_API_KEY);

  try {
    // Test with a simple email
    const result = await mailService.send({
      to: 'test@example.com', // This will fail but show us the exact error
      from: 'test@example.com',
      subject: 'Test',
      text: 'Test message',
    });
    
    console.log('✅ Email test successful:', result);
  } catch (error: any) {
    console.log('❌ Email test failed:');
    console.log('Error code:', error.code);
    console.log('Error message:', error.message);
    
    if (error.response?.body?.errors) {
      console.log('SendGrid errors:', error.response.body.errors);
    }
  }
}

// Run test if this file is executed directly
if (require.main === module) {
  testSendGrid();
}