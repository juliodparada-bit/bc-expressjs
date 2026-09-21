import { Schema, model, Document } from 'mongoose';

export interface IMenu extends Document {
  name: string;
  sku: string;
  description?: string;
  category: string;
  price: number;
  portions: number;
  active: boolean;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const menuSchema = new Schema<IMenu>(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    description: { type: String, trim: true },
    category: { type: String, required: true, enum: ['entrada', 'ensalada', 'fuerte', 'postre', 'bebida'] },
    price: { type: Number, required: true, min: 0 },
    portions: { type: Number, required: true, min: 0 },
    active: { type: Boolean, default: true },
    createdBy: { type: String, required: true },
  },
  { timestamps: true }
);

export const Menu = model<IMenu>('Menu', menuSchema);
