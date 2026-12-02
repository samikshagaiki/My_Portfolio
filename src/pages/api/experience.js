import { getDb } from '@/lib/mongodb';
import { defaultExperience, defaultEducation } from '@/data/defaultExperience';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const db = await getDb();
    if (db) {
      const exp = await db.collection('experience').find({}).toArray();
      const edu = await db.collection('education').findOne({});
      if (exp && exp.length > 0) {
        return res.status(200).json({
          success: true,
          data: {
            experience: exp,
            education: edu || defaultEducation,
          },
          source: 'mongodb',
        });
      }
    }
  } catch (error) {
    console.warn('MongoDB query for experience failed, using fallback:', error.message);
  }

  return res.status(200).json({
    success: true,
    data: {
      experience: defaultExperience,
      education: defaultEducation,
    },
    source: 'local',
  });
}
