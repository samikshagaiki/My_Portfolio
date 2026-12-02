import { getDb } from '@/lib/mongodb';
import { defaultSkills } from '@/data/defaultSkills';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const db = await getDb();
    if (db) {
      const skills = await db.collection('skills').find({}).toArray();
      if (skills && skills.length > 0) {
        return res.status(200).json({ success: true, data: skills, source: 'mongodb' });
      }
    }
  } catch (error) {
    console.warn('MongoDB query for skills failed, using fallback:', error.message);
  }

  return res.status(200).json({ success: true, data: defaultSkills, source: 'local' });
}
