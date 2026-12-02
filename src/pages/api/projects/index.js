import { getDb } from '@/lib/mongodb';
import { defaultProjects } from '@/data/defaultProjects';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const db = await getDb();
    if (db) {
      const projects = await db.collection('projects').find({}).toArray();
      if (projects && projects.length > 0) {
        return res.status(200).json({ success: true, data: projects, source: 'mongodb' });
      }
    }
  } catch (error) {
    console.warn('MongoDB query failed, using default projects:', error.message);
  }

  // Graceful fallback to default seed data
  return res.status(200).json({ success: true, data: defaultProjects, source: 'local' });
}
