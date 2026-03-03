import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import Cart from '@/models/Cart';
import Product from '@/models/Product';
import { authOptions } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const { shippingAddress, paymentMethod } = await request.json();

    const cart = await Cart.findOne({ user: session.user.id }).populate(
      'items.product'
    );

    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      );
    }

    let total = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const product = item.product as any;
      const itemTotal = product.price * item.quantity;
      total += itemTotal;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        price: product.price,
      });

      // Update stock
      await Product.findByIdAndUpdate(product._id, {
        $inc: { stock: -item.quantity },
      });
    }

    const order = await Order.create({
      user: session.user.id,
      items: orderItems,
      total,
      shippingAddress,
      paymentMethod: paymentMethod || 'mock',
      paymentStatus: 'paid',
      status: 'processing',
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    await order.populate('items.product');

    return NextResponse.json(order, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    );
  }
}


