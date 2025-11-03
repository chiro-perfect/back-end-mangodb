import { Schema, model, Document } from 'mongoose';

export interface IGame extends Document {
  title: string;
  platform: string;
  genre: string;
  releaseYear: number;
}

const GameSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  platform: {
    type: String,
    required: true,
    trim: true,
  },
  genre: {
    type: String,
    required: true,
    trim: true,
  },
  releaseYear: {
    type: Number,
    required: true,
  },
}, {
  timestamps: true 
});

export default model<IGame>('Game', GameSchema);
