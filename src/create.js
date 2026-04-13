import connection from './utils/connection.js';
import Product from './models/Product.js';

const createProduct = async () => {
  try {
    await connection.connectDB();

    const newProduct = new Product({
      name: 'iPhone 14 Pro',
      price: 19.99,
      description: 'This is a sample product.',
      inStock: true,
      category: 'Electronics',
      tags: ['smartphone', 'apple', 'electronics']
    });

    const savedProduct = await newProduct.save();
    console.log('Product created successfully:', savedProduct);

    const anotherProduct = await Product.create({
      name: 'Samsung Galaxy S23',
      price: 899.99,
      description: 'The latest Samsung flagship smartphone.',
      inStock: true,
      category: 'Electronics',
      tags: ['smartphone', 'samsung', 'electronics']});
    console.log('Another product created successfully:', anotherProduct);

    const newProducts = [
        {
            name: 'Google Pixel 7',
            price: 599.99,
            description: 'Google\'s latest smartphone with pure Android experience.',
            inStock: true,
            category: 'Electronics',
            tags: ['smartphone', 'google', 'electronics']
        },
        { 
            name: 'OnePlus 11',
            price: 699.99,
            description: 'OnePlus\'s flagship smartphone with fast performance.',
            inStock: true,
            category: 'Electronics',
            tags: ['smartphone', 'oneplus', 'electronics']
        }, 
        { 
            name: 'Sony WH-1000XM4',
            price: 349.99,
            description: 'Industry-leading noise canceling headphones.',
            inStock: true,
            category: 'Electronics',
            tags: ['headphones', 'sony', 'electronics']
        }
    ]
    const createdProducts = await Product.insertMany(newProducts);
    console.log('Multiple products created successfully:', createdProducts);
  } catch (error) {
    console.error('Error creating product:', error);
  } finally {
    await connection.closeDB();
  }
}

createProduct();