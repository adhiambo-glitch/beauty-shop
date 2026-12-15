import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.storeSetting.upsert({ where: { id: "store" }, update: {}, create: { id: "store", name: "Glow & Glam Beauty Store", currency: "KES", deliveryFee: 350 } });

  const admin = await prisma.user.upsert({
    where: { email: "admin@glowandglam.example" },
    update: {},
    create: { name: "Store Administrator", email: "admin@glowandglam.example", passwordHash: await bcrypt.hash("Admin123!", 12), role: "ADMIN" }
  });

  const categoryData = [
    ["Skincare", "Skincare", "Daily skincare for radiant, healthy-looking skin."],
    ["Makeup", "Makeup", "Color and complexion essentials for every look."],
    ["Haircare", "Haircare", "Nourishing care for soft, strong hair."],
    ["Body Care", "Body care", "Luxurious care for your everyday ritual."],
    ["Fragrances", "Fragrances", "Modern scents for memorable moments."],
    ["Beauty Accessories", "Beauty accessories", "Useful accessories for an effortless routine."],
    ["Nail Products", "Nail products", "Polish and care essentials for polished nails."],
    ["Beauty Tools", "Beauty tools", "Thoughtfully selected tools for precise application."]
  ] as const;

  for (const [name, slug, description] of categoryData) {
    await prisma.category.upsert({ where: { slug }, update: { name, description }, create: { name, slug, description } });
  }

  const products = [
    ["Velvet Skin Tint", "velvet-skin-tint", "A breathable second-skin tint with buildable coverage.", 2450, 2900, "Makeup", 42, true, true],
    ["Cloud Glass Serum", "cloud-glass-serum", "A deeply hydrating serum for luminous, bouncy skin.", 3200, null, "Skincare", 28, true, false],
    ["Rosewater Lip Oil", "rosewater-lip-oil", "A nourishing lip oil with a soft glass finish.", 1850, 2100, "Makeup", 55, false, true],
    ["Silk Ritual Shampoo", "silk-ritual-shampoo", "A gentle cleansing shampoo that leaves hair silky and soft.", 2750, null, "Haircare", 36, true, true]
  ] as const;

  for (const [name, slug, description, price, compareAt, categoryName, stock, featured, bestseller] of products) {
    const category = await prisma.category.findFirst({ where: { name: categoryName } });
    if (!category) continue;
    await prisma.product.upsert({
      where: { slug }, update: {}, create: { name, slug, description, price, compareAt, stock, featured, bestseller, categoryId: category.id }
    });
  }

  console.log(`Seed complete. Admin: ${admin.email}`);
}

main().catch((error) => { console.error(error); process.exit(1); }).finally(async () => prisma.$disconnect());
