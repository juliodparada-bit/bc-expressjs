import 'dotenv/config';
import { connectDB, disconnectDB } from './lib/mongoose';
import { MenuCategory } from './models/category.model';
import { Menu } from './models/menu.model';

async function seed(): Promise<void> {
  await connectDB();

  await Menu.deleteMany({});
  await MenuCategory.deleteMany({});
  console.log('Collections cleared');

  const [entrada, fuerte, postre] = await MenuCategory.insertMany([
    { name: 'entrada', description: 'Aperitivos y entradas del servicio de catering' },
    { name: 'fuerte', description: 'Platos principales para eventos' },
    { name: 'postre', description: 'Postres y dulces para catering' },
  ]);
  console.log('Secondary entities inserted');

  await Menu.insertMany([
    { name: 'Ceviche de camarón', sku: 'CAT-ENT-001', description: 'Camarón fresco con limón', price: 18500, portions: 40, active: true, category: entrada!._id },
    { name: 'Mini empanadas de carne', sku: 'CAT-ENT-002', description: 'Empanadas cocktail', price: 12000, portions: 80, active: true, category: entrada!._id },
    { name: 'Lomo en salsa de tamarindo', sku: 'CAT-FUE-001', description: 'Lomo de res agridulce', price: 42000, portions: 25, active: true, category: fuerte!._id },
    { name: 'Pollo horneado a las finas hierbas', sku: 'CAT-FUE-002', description: 'Pollo marinados', price: 28000, portions: 50, active: true, category: fuerte!._id },
    { name: 'Mousse de chocolate', sku: 'CAT-POS-001', description: 'Postre de chocolate belga', price: 9500, portions: 60, active: true, category: postre!._id },
  ]);
  console.log('Primary entities inserted');
  console.log('Seed completed successfully');
  await disconnectDB();
}

seed().catch((err: unknown) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
