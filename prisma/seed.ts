import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Iniciando seed...');

  await prisma.menu.deleteMany();
  await prisma.menuCategory.deleteMany();

  const entradas = await prisma.menuCategory.create({
    data: { name: 'entrada', description: 'Aperitivos y entradas frías o calientes' },
  });
  const fuertes = await prisma.menuCategory.create({
    data: { name: 'fuerte', description: 'Platos principales del servicio de catering' },
  });
  const postres = await prisma.menuCategory.create({
    data: { name: 'postre', description: 'Postres y dulces para eventos' },
  });
  const bebidas = await prisma.menuCategory.create({
    data: { name: 'bebida', description: 'Bebidas no alcohólicas para eventos' },
  });

  const result = await prisma.menu.createMany({
    data: [
      { name: 'Ceviche de camarón', sku: 'CAT-ENT-001', description: 'Camarón fresco con limón y cilantro', price: 18500, portions: 40, active: true, categoryId: entradas.id },
      { name: 'Mini empanadas de carne', sku: 'CAT-ENT-002', description: 'Empanadas cocktail de carne desmechada', price: 12000, portions: 80, active: true, categoryId: entradas.id },
      { name: 'Lomo en salsa de tamarindo', sku: 'CAT-FUE-001', description: 'Lomo de res con salsa agridulce', price: 42000, portions: 25, active: true, categoryId: fuertes.id },
      { name: 'Pollo horneado a las finas hierbas', sku: 'CAT-FUE-002', description: 'Pollo marinados en hierbas', price: 28000, portions: 50, active: true, categoryId: fuertes.id },
      { name: 'Mousse de chocolate', sku: 'CAT-POS-001', description: 'Postre aireado de chocolate belga', price: 9500, portions: 60, active: true, categoryId: postres.id },
      { name: 'Limonada de coco', sku: 'CAT-BEB-001', description: 'Limonada natural con coco rallado', price: 6500, portions: 90, active: true, categoryId: bebidas.id },
    ],
  });

  console.log(`✅ ${result.count} menús creados`);
}

main()
  .catch((err: unknown) => {
    console.error('❌ Error en seed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
