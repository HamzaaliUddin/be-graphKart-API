/* eslint-disable no-console */
import { connectDatabase, disconnectDatabase } from '../config/database';
import { UserModel } from '../modules/auth/auth.model';
import { BrandModel } from '../modules/brand/brand.model';
import { CollectionModel } from '../modules/collection/collection.model';
import { BannerModel } from '../modules/banner/banner.model';
import { ProductModel } from '../modules/product/product.model';
import { CartModel } from '../modules/cart/cart.model';
import { hashPassword } from '../utils/password';
import { logger } from '../utils/logger';

const seedUsers = async () => {
  const adminPassword = await hashPassword('Admin@123');
  const userPassword = await hashPassword('User@123');
  const [admin, user] = await UserModel.create([
    {
      name: 'Admin User',
      email: 'admin@graphkart.dev',
      password: adminPassword,
      role: 'ADMIN',
      phone: '+10000000000',
      address: '1 Admin Way, Ops City',
    },
    {
      name: 'Demo User',
      email: 'user@graphkart.dev',
      password: userPassword,
      role: 'USER',
      phone: '+10000000001',
      address: '42 Demo Lane, Test Town',
    },
  ]);
  return { admin, user };
};

const seedBrands = async () => {
  return BrandModel.create([
    { name: 'Acme', slug: 'acme', description: 'Reliable everyday goods', logo: 'https://picsum.photos/seed/acme/200', isActive: true },
    { name: 'Nimbus', slug: 'nimbus', description: 'Premium cloud-soft apparel', logo: 'https://picsum.photos/seed/nimbus/200', isActive: true },
    { name: 'Volt', slug: 'volt', description: 'Electronics and gadgets', logo: 'https://picsum.photos/seed/volt/200', isActive: true },
  ]);
};

const seedCollections = async () => {
  return CollectionModel.create([
    { title: 'New Arrivals', slug: 'new-arrivals', description: 'Just landed', image: 'https://picsum.photos/seed/new/600/400', isFeatured: true, isActive: true },
    { title: 'Best Sellers', slug: 'best-sellers', description: 'Customer favorites', image: 'https://picsum.photos/seed/best/600/400', isFeatured: true, isActive: true },
    { title: 'Clearance', slug: 'clearance', description: 'Limited-time deals', image: 'https://picsum.photos/seed/clear/600/400', isFeatured: false, isActive: true },
  ]);
};

const seedBanners = async () => {
  return BannerModel.create([
    {
      title: 'Spring Sale',
      subtitle: 'Up to 40% off select items',
      image: 'https://picsum.photos/seed/spring/1280/400',
      link: 'https://example.com/spring',
      position: 'HOME_TOP',
      order: 1,
      isActive: true,
    },
    {
      title: 'New Electronics',
      subtitle: 'Latest gadgets from Volt',
      image: 'https://picsum.photos/seed/electronics/1280/400',
      link: 'https://example.com/volt',
      position: 'HOME_MIDDLE',
      order: 2,
      isActive: true,
    },
  ]);
};

const seedProducts = async (
  brands: Awaited<ReturnType<typeof seedBrands>>,
  collections: Awaited<ReturnType<typeof seedCollections>>,
) => {
  const [acme, nimbus, volt] = brands;
  const [newArrivals, bestSellers, clearance] = collections;

  return ProductModel.create([
    {
      title: 'Acme Classic Tee',
      slug: 'acme-classic-tee',
      description: 'A comfortable cotton t-shirt for everyday wear.',
      price: 19.99,
      compareAtPrice: 24.99,
      currency: 'USD',
      sku: 'ACME-TEE-001',
      stock: 120,
      images: ['https://picsum.photos/seed/tee/600'],
      brand: acme._id,
      collections: [newArrivals._id, bestSellers._id],
      tags: ['apparel', 'tshirt', 'unisex'],
      isActive: true,
      isFeatured: true,
      rating: 4.6,
      reviewsCount: 128,
    },
    {
      title: 'Nimbus Cloud Hoodie',
      slug: 'nimbus-cloud-hoodie',
      description: 'Ultra-soft fleece hoodie with a relaxed fit.',
      price: 59.0,
      currency: 'USD',
      sku: 'NMB-HD-002',
      stock: 60,
      images: ['https://picsum.photos/seed/hoodie/600'],
      brand: nimbus._id,
      collections: [newArrivals._id],
      tags: ['apparel', 'hoodie'],
      isActive: true,
      isFeatured: true,
      rating: 4.8,
      reviewsCount: 64,
    },
    {
      title: 'Volt Wireless Earbuds',
      slug: 'volt-wireless-earbuds',
      description: 'Active noise cancelling earbuds with 30h battery.',
      price: 129.99,
      compareAtPrice: 149.99,
      currency: 'USD',
      sku: 'VLT-EB-003',
      stock: 35,
      images: ['https://picsum.photos/seed/earbuds/600'],
      brand: volt._id,
      collections: [bestSellers._id],
      tags: ['electronics', 'audio'],
      isActive: true,
      isFeatured: true,
      rating: 4.5,
      reviewsCount: 212,
    },
    {
      title: 'Volt Smart Lamp',
      slug: 'volt-smart-lamp',
      description: 'Voice-controlled, color-changing desk lamp.',
      price: 39.0,
      currency: 'USD',
      sku: 'VLT-LMP-004',
      stock: 0,
      images: ['https://picsum.photos/seed/lamp/600'],
      brand: volt._id,
      collections: [clearance._id],
      tags: ['electronics', 'home'],
      isActive: true,
      isFeatured: false,
      rating: 4.1,
      reviewsCount: 17,
    },
    {
      title: 'Acme Canvas Tote',
      slug: 'acme-canvas-tote',
      description: 'Durable canvas tote for groceries and beyond.',
      price: 14.5,
      currency: 'USD',
      sku: 'ACME-TOTE-005',
      stock: 200,
      images: ['https://picsum.photos/seed/tote/600'],
      brand: acme._id,
      collections: [newArrivals._id, clearance._id],
      tags: ['accessories', 'bag'],
      isActive: true,
      isFeatured: false,
      rating: 4.3,
      reviewsCount: 41,
    },
  ]);
};

const run = async () => {
  await connectDatabase();
  logger.info('🌱 Clearing existing data...');
  await Promise.all([
    UserModel.deleteMany({}),
    BrandModel.deleteMany({}),
    CollectionModel.deleteMany({}),
    BannerModel.deleteMany({}),
    ProductModel.deleteMany({}),
    CartModel.deleteMany({}),
  ]);

  logger.info('🌱 Seeding users...');
  const users = await seedUsers();
  logger.info('🌱 Seeding brands...');
  const brands = await seedBrands();
  logger.info('🌱 Seeding collections...');
  const collections = await seedCollections();
  logger.info('🌱 Seeding banners...');
  await seedBanners();
  logger.info('🌱 Seeding products...');
  const products = await seedProducts(brands, collections);

  logger.info('🌱 Seeding sample cart...');
  await CartModel.create({
    user: users.user._id,
    items: [
      { product: products[0]._id, quantity: 2, priceAtAdd: products[0].price, addedAt: new Date() },
      { product: products[2]._id, quantity: 1, priceAtAdd: products[2].price, addedAt: new Date() },
    ],
  });

  logger.info('✅ Seed complete.');
  logger.info('   Admin login → admin@graphkart.dev / Admin@123');
  logger.info('   User login  → user@graphkart.dev / User@123');

  await disconnectDatabase();
  process.exit(0);
};

run().catch(async (err) => {
  console.error('❌ Seed failed:', err);
  await disconnectDatabase().catch(() => undefined);
  process.exit(1);
});
