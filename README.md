# Ajio-like E-commerce Website

A full-stack e-commerce fashion platform built with Next.js, TypeScript, MongoDB, and Tailwind CSS.

## Features

- 🛍️ **Product Catalog** - Browse products with search, filters, and sorting
- 🔐 **User Authentication** - Secure login and registration with NextAuth.js
- 🛒 **Shopping Cart** - Add, update, and remove items from cart
- ❤️ **Wishlist** - Save favorite products for later
- 💳 **Checkout** - Complete checkout flow with order confirmation
- 📱 **Responsive Design** - Mobile-first, works on all devices
- 🎨 **Modern UI** - Clean, modern interface with Tailwind CSS and shadcn/ui

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js
- **State Management**: React Context + Zustand

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB (local or MongoDB Atlas)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Clone
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/ajio-ecommerce
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ajio-ecommerce

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-change-in-production

NODE_ENV=development
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── (auth)/          # Authentication pages
│   │   ├── login/
│   │   └── register/
│   ├── (main)/          # Main application pages
│   │   ├── page.tsx     # Homepage
│   │   ├── products/    # Product pages
│   │   ├── cart/        # Shopping cart
│   │   ├── wishlist/    # Wishlist
│   │   └── checkout/    # Checkout
│   ├── api/             # API routes
│   └── layout.tsx       # Root layout
├── components/          # React components
│   ├── ui/              # shadcn/ui components
│   └── ...              # Custom components
├── lib/                 # Utility functions
├── models/              # MongoDB models
└── types/               # TypeScript types
```

## API Routes

- `GET /api/products` - Get products with filters
- `GET /api/products/[id]` - Get single product
- `POST /api/products` - Create product (admin)
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart` - Update cart item
- `DELETE /api/cart` - Remove from cart
- `GET /api/wishlist` - Get wishlist
- `POST /api/wishlist` - Add to wishlist
- `DELETE /api/wishlist` - Remove from wishlist
- `POST /api/checkout` - Create order
- `GET /api/orders` - Get user orders
- `POST /api/auth/register` - Register user
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

## Database Models

- **User** - User accounts with authentication
- **Product** - Product catalog with images, prices, variants
- **Cart** - Shopping cart items
- **Wishlist** - Saved products
- **Order** - Order history and details

## Features in Detail

### Product Catalog
- Search products by name, brand, or category
- Filter by category, brand, price range
- Sort by price, popularity, or newest
- Product detail pages with image gallery
- Size and color selection

### Shopping Cart
- Add products with size/color selection
- Update quantities
- Remove items
- Persistent cart (saved to database)
- Cart count in header

### Wishlist
- Save favorite products
- Quick add to cart from wishlist
- Wishlist count in header

### Checkout
- Shipping address form
- Order summary
- Mock payment (can be integrated with real payment gateway)
- Order confirmation page
- Order history

## Development

### Adding Sample Products

You can add products via the API or directly in MongoDB. Example:

```javascript
// POST /api/products
{
  "name": "Cotton T-Shirt",
  "description": "Comfortable cotton t-shirt",
  "price": 599,
  "originalPrice": 999,
  "images": ["https://example.com/image.jpg"],
  "category": "Men",
  "brand": "Brand Name",
  "sizes": ["S", "M", "L", "XL"],
  "colors": ["Red", "Blue", "Black"],
  "stock": 100,
  "featured": true
}
```

## Deployment

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

For deployment on platforms like Vercel:
- Set environment variables in the platform dashboard
- Connect your MongoDB database
- Deploy the application

## Future Enhancements

- Payment gateway integration (Razorpay, Stripe)
- Email notifications
- Product reviews and ratings
- Admin dashboard
- Inventory management
- Real-time order tracking
- Image upload functionality
- Advanced search with filters
- Product recommendations

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


