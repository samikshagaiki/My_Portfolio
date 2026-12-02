import { getDb } from '@/lib/mongodb';
import { defaultProjects } from '@/data/defaultProjects';

export default async function handler(req, res) {
  const { slug } = req.query;

  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const db = await getDb();
    if (db) {
      const project = await db.collection('projects').findOne({ slug });
      if (project) {
        return res.status(200).json({ success: true, data: project, source: 'mongodb' });
      }
    }
  } catch (error) {
    console.warn(`MongoDB query for project slug ${slug} failed, using fallback:`, error.message);
  }

  const fallback = defaultProjects.find((p) => p.slug === slug);
  if (fallback) {
    return res.status(200).json({ success: true, data: fallback, source: 'local' });
  }

  return res.status(404).json({ success: false, message: 'Project not found' });
}
