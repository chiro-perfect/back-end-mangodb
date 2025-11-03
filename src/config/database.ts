import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    if (!mongoURI) {
      console.error("Erreur: La variable d'environnement MONGO_URI n'est pas définie.");
      process.exit(1); 
    }

    await mongoose.connect(mongoURI);
    console.log('Connexion à MongoDB réussie !');
  } catch (error) {
    console.error('Erreur de connexion à MongoDB :', error);
    process.exit(1); 
  }
};

export default connectDB;
