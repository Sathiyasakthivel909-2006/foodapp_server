import mongoose from 'mongoose';

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://sathiyasakthivel909_db_user:foodapp@cluster0.58k4wkb.mongodb.net/?appName=Cluster0"
    )
    .then(() => console.log('DB Connected'));
};
