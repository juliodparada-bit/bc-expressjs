import mongoose, { Schema, Document } from 'mongoose';

export interface IMenu extends Document {
  name: string;
  sku: string;
  description: string;
  category: string;
  price: number;
  portions: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const MenuSchema = new Schema<IMenu>(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: '' },
    category: { type: String, required: true, enum: ['entrada', 'ensalada', 'fuerte', 'postre', 'bebida'] },
    price: { type: Number, required: true, min: 0 },
    portions: { type: Number, required: true, min: 0 },
    createdBy: { type: String, required: true },
  },
  { timestamps: true },
);

export const MenuModel = mongoose.model<IMenu>('Menu', MenuSchema);
