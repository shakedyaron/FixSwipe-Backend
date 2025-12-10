import { PlumberModel, IPlumber } from "../models/Plumber";

export const getAllPlumbers = async (): Promise<IPlumber[]> => {
  return PlumberModel.find();
};

// פונקציה זמנית ליצירת אינסטלטורים לדוגמה (SEED)
export const seedPlumbersIfEmpty = async () => {
  const count = await PlumberModel.countDocuments();
  if (count > 0) return;

  await PlumberModel.insertMany([
    {
      name: "איתי לוי",
      city: "חולון",
      distanceMinutes: 18,
      is24h: true,
      visitPrice: 250,
      services: ["סתימות", "נזילות", "תיקון ניאגרה"],
      rating: 4.9,
      jobsCount: 320,
      imageUrl: "https://via.placeholder.com/200",
      phone: "050-1111111",
    },
    {
      name: "דניאל כהן",
      city: "תל אביב",
      distanceMinutes: 25,
      is24h: false,
      visitPrice: 220,
      services: ["פתיחת סתימות", "החלפת ברזים"],
      rating: 4.7,
      jobsCount: 210,
      imageUrl: "https://via.placeholder.com/200",
      phone: "050-2222222",
    },
  ]);

  console.log("✅ Seeded plumbers collection");
};
