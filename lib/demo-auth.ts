// Demo users for testing authentication without MongoDB
// In production, always use a proper database!

import bcrypt from 'bcryptjs';

export interface DemoUser {
  id: string;
  email: string;
  password: string; // hashed
  name: string;
}

// Demo users storage (in-memory, resets on server restart)
let demoUsers: DemoUser[] = [];

// Initialize demo users
export async function initializeDemoUsers() {
  if (demoUsers.length > 0) return; // Already initialized
  
  const testPassword = await bcrypt.hash('demo123', 10);
  
  demoUsers = [
    {
      id: '1',
      email: 'demo@junusworld.com',
      password: testPassword,
      name: 'Demo User',
    },
    {
      id: '2',
      email: 'test@junusworld.com',
      password: testPassword,
      name: 'Test User',
    },
  ];
}

// Find user by email
export async function findUserByEmail(email: string): Promise<DemoUser | null> {
  await initializeDemoUsers();
  return demoUsers.find((u) => u.email === email.toLowerCase()) || null;
}

// Create new user
export async function createDemoUser(email: string, password: string, name: string): Promise<DemoUser> {
  await initializeDemoUsers();
  
  // Check if user exists
  const existingUser = demoUsers.find((u) => u.email === email.toLowerCase());
  if (existingUser) {
    throw new Error('User already exists');
  }
  
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser: DemoUser = {
    id: (demoUsers.length + 1).toString(),
    email: email.toLowerCase(),
    password: hashedPassword,
    name: name || 'Junu Customer',
  };
  
  demoUsers.push(newUser);
  return newUser;
}

// Verify password
export async function verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(plainPassword, hashedPassword);
}

// Get all demo users (for debugging)
export async function getAllDemoUsers() {
  await initializeDemoUsers();
  return demoUsers.map((u) => ({
    ...u,
    password: '***hidden***', // Don't expose passwords
  }));
}
