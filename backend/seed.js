require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Child = require('./models/Child');
const Parent = require('./models/Parent');
const DailyData = require('./models/DailyData');
const HabitStreak = require('./models/HabitStreak');
const Alert = require('./models/Alert');

const seedData = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI;
    await mongoose.connect(MONGO_URI);
    console.log('Connected to Atlas for seeding...');

    // Clear existing data
    await Child.deleteMany({});
    await Parent.deleteMany({});
    await DailyData.deleteMany({});
    await HabitStreak.deleteMany({});
    await Alert.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    // Create Demo Child
    const child = new Child({
      name: "Alex Johnson",
      email: "child@demo.com",
      password: password,
      role: "child"
    });
    await child.save();

    // Create Demo Parent
    const parent = new Parent({
      name: "Sarah Johnson",
      email: "parent@demo.com",
      password: password,
      role: "parent",
      linkedChildId: child._id
    });
    await parent.save();

    // Seed some daily data for the child
    const history = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      history.push({
        userId: child._id,
        date,
        sleepHours: 8,
        screenTime: 3,
        studyHours: 5,
        mood: "happy",
        activityLevel: "medium",
        immuneScore: 85,
        anxietyRisk: "LOW",
        burnoutRisk: "LOW"
      });
    }
    await DailyData.insertMany(history);

    // Seed streaks
    const streaks = [
      { userId: child._id, habitType: "sleep", habitName: "Sleep Streak", count: 5, icon: "🌙" },
      { userId: child._id, habitType: "screen", habitName: "Screen Control", count: 3, icon: "📱" },
      { userId: child._id, habitType: "mood", habitName: "Positive Mood", count: 2, icon: "😊" },
      { userId: child._id, habitType: "activity", habitName: "Active Days", count: 4, icon: "🏃" }
    ];
    await HabitStreak.insertMany(streaks);

    console.log('✅ Seeding complete! Parents and Children are now in separate collections.');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
