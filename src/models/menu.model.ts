import mongoose, { Document, Schema } from 'mongoose';

export interface IMenu extends Document {
  name: string;
  sku: string;
  description?: string;
  category: 'entrada' | 'ensalada' | 'fuerte' | 'postre' | 'bebida';
  price: number;
  portions: number;
  imageUrl?: string;
  imagePublicId?: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const menuSchema = new Schema<IMenu>(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    description: { type: String, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['entrada', 'ensalada', 'fuerte', 'postre', 'bebida'],
    },
    price: { type: Number, required: true, min: 0 },
    portions: { type: Number, required: true, min: 0 },
    imageUrl: { type: String },
    imagePublicId: { type: String },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

export const Menu = mongoose.model<IMenu>('Menu', menuSchema);
