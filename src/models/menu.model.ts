import mongoose, { Document, Schema } from 'mongoose';

export interface IMenu extends Document {
  name: string;
  sku: string;
  description: string;
  category: string;
  price: number;
  portions: number;
  active: boolean;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const menuSchema = new Schema<IMenu>(
  {
    name: { type: String, required: [true, 'El nombre es requerido'], trim: true },
    sku: { type: String, required: [true, 'El SKU es requerido'], unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, enum: ['entrada', 'ensalada', 'fuerte', 'postre', 'bebida'] },
    price: { type: Number, required: true, min: 0 },
    portions: { type: Number, required: true, min: 0 },
    active: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

export const MenuModel = mongoose.model<IMenu>('Menu', menuSchema);
