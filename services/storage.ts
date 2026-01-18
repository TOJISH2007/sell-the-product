
import { Product, Sale, User } from '../types';

const PRODUCTS_KEY = 'stp_products';
const SALES_KEY = 'stp_sales';
const USERS_KEY = 'stp_users';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Standard Event T-Shirt',
    price: 25.00,
    stock: 50,
    image: 'https://picsum.photos/seed/tshirt/400/400',
    category: 'Apparel'
  },
  {
    id: '2',
    name: 'Logo Tote Bag',
    price: 15.00,
    stock: 100,
    image: 'https://picsum.photos/seed/bag/400/400',
    category: 'Accessories'
  },
  {
    id: '3',
    name: 'Event Poster (Limited)',
    price: 10.00,
    stock: 30,
    image: 'https://picsum.photos/seed/poster/400/400',
    category: 'Art'
  }
];

const INITIAL_USERS: User[] = [
  {
    id: 'admin-1',
    username: 'admin',
    password: 'password123',
    role: 'admin',
    displayName: 'Main Administrator'
  }
];

export const getProducts = (): Product[] => {
  const data = localStorage.getItem(PRODUCTS_KEY);
  if (!data) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  return JSON.parse(data);
};

export const saveProducts = (products: Product[]) => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};

export const getSales = (): Sale[] => {
  const data = localStorage.getItem(SALES_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveSale = (sale: Sale) => {
  const sales = getSales();
  sales.push(sale);
  localStorage.setItem(SALES_KEY, JSON.stringify(sales));
};

export const getUsers = (): User[] => {
  const data = localStorage.getItem(USERS_KEY);
  if (!data) {
    localStorage.setItem(USERS_KEY, JSON.stringify(INITIAL_USERS));
    return INITIAL_USERS;
  }
  return JSON.parse(data);
};

export const saveUser = (user: User) => {
  const users = getUsers();
  const existingIndex = users.findIndex(u => u.id === user.id);
  if (existingIndex > -1) {
    users[existingIndex] = user;
  } else {
    users.push(user);
  }
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const deleteUser = (userId: string) => {
  const users = getUsers().filter(u => u.id !== userId);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const processSale = (productId: string, quantity: number, soldBy: string): { success: boolean; message: string } => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === productId);
  
  if (index === -1) return { success: false, message: 'Product not found' };
  if (products[index].stock < quantity) return { success: false, message: 'Insufficient stock' };
  
  const product = products[index];
  const newSale: Sale = {
    id: Math.random().toString(36).substr(2, 9),
    productId: product.id,
    productName: product.name,
    quantity,
    pricePerUnit: product.price,
    totalPrice: product.price * quantity,
    timestamp: new Date().toISOString(),
    soldBy
  };
  
  products[index].stock -= quantity;
  saveProducts(products);
  saveSale(newSale);
  
  return { success: true, message: 'Sale recorded successfully!' };
};
