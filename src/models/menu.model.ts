import { Schema, model, Types } from 'mongoose';

export interface IMenu {
  name: string;
  sku: string;
  description: string;
  price: number;
  portions: number;
  active: boolean;
  category: Types.ObjectId;
}

const menuSchema = new Schema<IMenu>(
  {
    name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
      maxlength: 150,
    },
    sku: {
      type: String,
      required: [true, 'El SKU es requerido'],
      unique: true,
      trim: true,
      maxlength: 40,
    },
    description: {
      type: String,
      required: [true, 'La descripción es requerida'],
      trim: true,
      maxlength: 500,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    portions: {
      type: Number,
      required: true,
      min: 0,
    },
    active: {
      type: Boolean,
      default: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'MenuCategory',
      required: [true, 'La categoría es requerida'],
    },
  },
  { timestamps: true },
);

export const Menu = model<IMenu>('Menu', menuSchema);
