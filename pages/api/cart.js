import prisma from '../../lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]";
import { z } from 'zod';

// Schema for validation
const cartSchema = z.object({
  productId: z.string().cuid(),
  quantity: z.number().int().positive().optional().default(1),
});

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);

  if (!session) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const userId = session.user.id;

  // Ensure user has a cart
  let cart = await prisma.cart.findUnique({
    where: { userId },
    include: { items: true },
  });

  if (!cart) {
    cart = await prisma.cart.create({ data: { userId } });
  }

  if (req.method === 'GET') {
    const fullCart = await prisma.cart.findUnique({
      where: { userId },
      include: { items: { include: { product: true } } },
    });
    return res.status(200).json(fullCart);
  }

  if (req.method === 'POST') {
    const validation = cartSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ message: "Invalid payload", errors: validation.error.format() });
    }

    const { productId, quantity } = validation.data;
    const item = await prisma.cartItem.create({
      data: { cartId: cart.id, productId, quantity }
    });
    return res.status(200).json(item);
  }

  if (req.method === 'DELETE') {
    const { productId } = req.body; // In a real app, validate this with Zod too
    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id, productId }
    });
    return res.status(200).json({ message: "Item removed" });
  }

  return res.status(405).end();
}