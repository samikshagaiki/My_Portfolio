import { getDb } from '@/lib/mongodb';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { name, email, subject, message } = req.body || {};

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and message are required fields.',
    });
  }

  // Email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  const contactSubmission = {
    name: name.trim(),
    email: email.trim(),
    subject: subject ? subject.trim() : 'General Inquiry',
    message: message.trim(),
    createdAt: new Date(),
    status: 'unread',
    ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown',
  };

  try {
    const db = await getDb();
    if (db) {
      const result = await db.collection('contacts').insertOne(contactSubmission);
      return res.status(200).json({
        success: true,
        message: "Thank you! Your message has been received and saved.",
        id: result.insertedId,
        source: 'mongodb',
      });
    }
  } catch (error) {
    console.warn('Could not persist contact to MongoDB, logging submission:', error.message);
  }

  // Fallback if MongoDB is not connected in local dev environment
  console.log('--- NEW CONTACT SUBMISSION (LOCAL FALLBACK) ---');
  console.log(contactSubmission);
  console.log('------------------------------------------------');

  return res.status(200).json({
    success: true,
    message: "Thank you! Your message has been received.",
    source: 'local',
  });
}
