import colors from 'colors';
import users from '../data/users.js';
import products from '../data/products.js';
import User from '../models/userModel.js';
import Product from '../models/productModel.js';

const autoSeed = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) return;

    console.log('Empty database detected, seeding sample data...'.yellow);
    const createdUsers = await User.insertMany(users);
    const adminId = createdUsers[0]._id;
    const sampleProducts = products.map((p) => ({ ...p, user: adminId }));
    await Product.insertMany(sampleProducts);
    console.log(
      `Seeded ${createdUsers.length} users and ${sampleProducts.length} products`.green
    );
  } catch (err) {
    console.error(`Auto-seed failed: ${err.message}`.red);
  }
};

export default autoSeed;
