const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const products = [
  { name: 'Wireless Mouse', price: 15 },
  { name: 'Mechanical Keyboard', price: 45 },
  { name: 'USB-C Hub', price: 25 },
  { name: 'Laptop Stand', price: 30 },
  { name: 'Webcam 1080p', price: 40 },
  { name: 'Noise Cancelling Headphones', price: 120 },
  { name: 'Bluetooth Speaker', price: 60 },
  { name: 'Portable SSD 1TB', price: 90 },
  { name: 'Smartphone Gimbal', price: 75 },
  { name: 'Gaming Chair', price: 200 },
  { name: 'Monitor 27 inch', price: 180 },
  { name: 'Desk Lamp', price: 20 },
  { name: 'Graphics Tablet', price: 110 },
  { name: 'Wireless Charger', price: 18 },
  { name: 'Mechanical Pencil Set', price: 8 },
];

async function main() {
  await prisma.product.deleteMany();
  await prisma.product.createMany({ data: products });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
