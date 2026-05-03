require('dotenv').config();
const mongoose = require('mongoose');
const Child = require('./models/Child');
const DailyData = require('./models/DailyData');

const seedHistory = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const children = await Child.find({});
    
    for (let child of children) {
      console.log(`Seeding history for ${child.email}...`);
      // Clear existing data for this child to avoid duplicates
      await DailyData.deleteMany({ userId: child._id });
      
      const history = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        // Create a realistic fluctuating trend
        const baseScore = 60 + Math.random() * 20;
        const trendScore = i === 0 ? 35 : baseScore; // Make today look like the screenshot

        history.push({
          userId: child._id,
          date,
          sleepHours: 6 + Math.random() * 2,
          screenTime: 3 + Math.random() * 3,
          studyHours: 4 + Math.random() * 2,
          sleepQuality: 6,
          stressLevel: i === 0 ? 8 : 4,
          physicalActivity: 30,
          caffeineIntake: 1,
          academicPressure: 5,
          deviceBeforeSleep: "No",
          mood: i === 0 ? "sad" : "happy",
          activityLevel: "medium",
          immuneScore: trendScore,
          anxietyRisk: i === 0 ? "HIGH" : "LOW",
          burnoutRisk: i === 0 ? "HIGH" : "LOW",
          suggestions: ["Get more sleep", "Take a walk"]
        });
      }
      await DailyData.insertMany(history);
    }
    
    console.log("✅ 7-Day History Seeded for all users!");
    process.exit();
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
};

seedHistory();
