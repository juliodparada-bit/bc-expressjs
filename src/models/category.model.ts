import { Schema, model } from 'mongoose';

export interface IMenuCategory {
  name: string;
  description: string;
}

const menuCategorySchema = new Schema<IMenuCategory>(
  {
    name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
      maxlength: 100,
      unique: true,
    },
    description: {
      type: String,
      required: [true, 'La descripción es requerida'],
      maxlength: 500,
      trim: true,
    },
  },
  { timestamps: true },
);

export const MenuCategory = model<IMenuCategory>('MenuCategory', menuCategorySchema);
