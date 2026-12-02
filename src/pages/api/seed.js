import { getDb } from '@/lib/mongodb';
import { defaultProjects } from '@/data/defaultProjects';
import { defaultSkills } from '@/data/defaultSkills';
import { defaultExperience, defaultEducation } from '@/data/defaultExperience';
import { defaultAchievements, defaultProfiles } from '@/data/defaultAchievements';

export default async function handler(req, res) {
  try {
    const db = await getDb();
    if (!db) {
      return res.status(200).json({
        success: false,
        message: 'MongoDB is not connected (MONGODB_URI not set). Data is safely served from local files.',
      });
    }

    // Seed Projects
    await db.collection('projects').deleteMany({});
    await db.collection('projects').insertMany(defaultProjects);

    // Seed Skills
    await db.collection('skills').deleteMany({});
    await db.collection('skills').insertMany(defaultSkills);

    // Seed Experience
    await db.collection('experience').deleteMany({});
    await db.collection('experience').insertMany(defaultExperience);

    // Seed Education
    await db.collection('education').deleteMany({});
    await db.collection('education').insertOne(defaultEducation);

    // Seed Achievements & Profiles
    await db.collection('achievements').deleteMany({});
    await db.collection('achievements').insertMany(defaultAchievements);

    return res.status(200).json({
      success: true,
      message: 'MongoDB database successfully seeded with portfolio data!',
      counts: {
        projects: defaultProjects.length,
        skills: defaultSkills.length,
        experience: defaultExperience.length,
      },
    });
  } catch (error) {
    console.error('Error seeding MongoDB:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
