import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { products, categories, brands, specifications, cartItems, orders, orderItems } from "@shared/schema";
import { eq } from "drizzle-orm";

// Helper to generate order number
function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `AE${timestamp}${random}`;
}

// Helper for session ID
function getSessionId(req: Request): string {
  if (!req.session) {
    (req as any).session = {};
  }
  if (!(req.session as any).cartId) {
    (req.session as any).cartId = `guest_${Date.now()}_${Math.random().toString(36).substring(2)}`;
  }
  return (req.session as any).cartId;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // ===== PUBLIC API ROUTES =====

  // Auth user info
  app.get("/api/auth/user", async (req: Request, res: Response) => {
    if (req.isAuthenticated && req.isAuthenticated() && req.user) {
      return res.json(req.user);
    }
    return res.status(401).json({ message: "Unauthorized" });
  });

  // Categories
  app.get("/api/categories", async (req: Request, res: Response) => {
    try {
      const allCategories = await storage.getCategories();
      res.json(allCategories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/:slug", async (req: Request, res: Response) => {
    try {
      const category = await storage.getCategoryBySlug(req.params.slug);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });

  // Brands
  app.get("/api/brands", async (req: Request, res: Response) => {
    try {
      const allBrands = await storage.getBrands();
      res.json(allBrands);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch brands" });
    }
  });

  app.get("/api/brands/:slug", async (req: Request, res: Response) => {
    try {
      const brand = await storage.getBrandBySlug(req.params.slug);
      if (!brand) {
        return res.status(404).json({ message: "Brand not found" });
      }
      res.json(brand);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch brand" });
    }
  });

  // Products
  app.get("/api/products", async (req: Request, res: Response) => {
    try {
      const { category, brand, search, featured, deals, limit } = req.query;
      
      let categoryId: number | undefined;
      let brandId: number | undefined;

      if (category) {
        const cat = await storage.getCategoryBySlug(category as string);
        categoryId = cat?.id;
      }

      if (brand) {
        const br = await storage.getBrandBySlug(brand as string);
        brandId = br?.id;
      }

      const productList = await storage.getProducts({
        categoryId,
        brandId,
        search: search as string,
        featured: featured === "true",
        deals: deals === "true",
        limit: limit ? parseInt(limit as string) : undefined,
      });

      // Enrich products with category and brand info
      const enrichedProducts = await Promise.all(
        productList.map(async (product) => {
          const cat = product.categoryId ? await storage.getCategoryById(product.categoryId) : null;
          const br = product.brandId ? await storage.getBrandById(product.brandId) : null;
          return {
            ...product,
            category: cat ? { id: cat.id, name: cat.name, slug: cat.slug } : null,
            brand: br ? { id: br.id, name: br.name, slug: br.slug } : null,
          };
        })
      );

      res.json(enrichedProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:slug", async (req: Request, res: Response) => {
    try {
      const product = await storage.getProductBySlug(req.params.slug);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      // Get category, brand, and specifications
      const cat = product.categoryId ? await storage.getCategoryById(product.categoryId) : null;
      const br = product.brandId ? await storage.getBrandById(product.brandId) : null;
      const specs = await storage.getProductSpecifications(product.id);

      res.json({
        ...product,
        category: cat ? { id: cat.id, name: cat.name, slug: cat.slug } : null,
        brand: br ? { id: br.id, name: br.name, slug: br.slug } : null,
        specifications: specs,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  // Cart
  app.get("/api/cart", async (req: Request, res: Response) => {
    try {
      const userId = req.user ? (req.user as any).id : null;
      const sessionId = userId ? null : getSessionId(req);

      const items = await storage.getCartItems(userId, sessionId);

      // Enrich with product details
      const enrichedItems = await Promise.all(
        items.map(async (item) => {
          const product = await storage.getProductById(item.productId);
          return {
            ...item,
            product: product
              ? {
                  id: product.id,
                  name: product.name,
                  slug: product.slug,
                  price: product.price,
                  discountPrice: product.discountPrice,
                  images: product.images,
                  stock: product.stock,
                }
              : null,
          };
        })
      );

      const validItems = enrichedItems.filter((item) => item.product);
      const subtotal = validItems.reduce((sum, item) => {
        const price = item.product?.discountPrice
          ? parseFloat(item.product.discountPrice)
          : parseFloat(item.product?.price || "0");
        return sum + price * (item.quantity || 1);
      }, 0);

      res.json({
        items: validItems,
        subtotal,
        itemCount: validItems.reduce((sum, item) => sum + (item.quantity || 1), 0),
      });
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ message: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart", async (req: Request, res: Response) => {
    try {
      const { productId, quantity = 1 } = req.body;
      const userId = req.user ? (req.user as any).id : null;
      const sessionId = userId ? null : getSessionId(req);

      const product = await storage.getProductById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (product.stock < quantity) {
        return res.status(400).json({ message: "Not enough stock" });
      }

      const cartItem = await storage.addToCart({
        userId,
        sessionId,
        productId,
        quantity,
      });

      res.status(201).json(cartItem);
    } catch (error) {
      console.error("Error adding to cart:", error);
      res.status(500).json({ message: "Failed to add to cart" });
    }
  });

  app.patch("/api/cart/:id", async (req: Request, res: Response) => {
    try {
      const { quantity } = req.body;
      const cartItem = await storage.updateCartItem(parseInt(req.params.id), quantity);
      
      if (!cartItem) {
        return res.status(404).json({ message: "Cart item not found" });
      }

      res.json(cartItem);
    } catch (error) {
      res.status(500).json({ message: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:id", async (req: Request, res: Response) => {
    try {
      await storage.removeFromCart(parseInt(req.params.id));
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to remove cart item" });
    }
  });

  app.delete("/api/cart", async (req: Request, res: Response) => {
    try {
      const userId = req.user ? (req.user as any).id : null;
      const sessionId = userId ? null : getSessionId(req);
      await storage.clearCart(userId, sessionId);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to clear cart" });
    }
  });

  // Orders
  app.get("/api/orders", async (req: Request, res: Response) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const userId = (req.user as any).id;
      const userOrders = await storage.getOrders(userId);

      // Get order items for each order
      const enrichedOrders = await Promise.all(
        userOrders.map(async (order) => {
          const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
          return { ...order, items };
        })
      );

      res.json(enrichedOrders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.post("/api/orders", async (req: Request, res: Response) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const userId = (req.user as any).id;
      const { shippingAddress, billingAddress, paymentMethod, items, subtotal, shipping, total } = req.body;

      const orderNumber = generateOrderNumber();

      const order = await storage.createOrder(
        {
          userId,
          orderNumber,
          status: "pending",
          subtotal: subtotal.toString(),
          shipping: shipping.toString(),
          total: total.toString(),
          shippingAddress,
          billingAddress,
        },
        items.map((item: any) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          total: (parseFloat(item.price) * item.quantity).toString(),
        }))
      );

      // Clear cart after order
      await storage.clearCart(userId, null);

      res.status(201).json({ orderNumber: order.orderNumber, ...order });
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(500).json({ message: "Failed to create order" });
    }
  });

  // ===== ADMIN API ROUTES =====

  app.get("/api/admin/stats", async (req: Request, res: Response) => {
    try {
      const stats = await storage.getAdminStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  app.get("/api/admin/products", async (req: Request, res: Response) => {
    try {
      const { search } = req.query;
      const productList = await storage.getProducts({ search: search as string });

      const enrichedProducts = await Promise.all(
        productList.map(async (product) => {
          const cat = product.categoryId ? await storage.getCategoryById(product.categoryId) : null;
          const br = product.brandId ? await storage.getBrandById(product.brandId) : null;
          return {
            ...product,
            category: cat ? { name: cat.name } : null,
            brand: br ? { name: br.name } : null,
          };
        })
      );

      res.json(enrichedProducts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/admin/products/:id", async (req: Request, res: Response) => {
    try {
      const product = await storage.getProductById(parseInt(req.params.id));
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      const specs = await storage.getProductSpecifications(product.id);
      res.json({ ...product, specifications: specs });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.post("/api/admin/products", async (req: Request, res: Response) => {
    try {
      const { specifications: specs, ...productData } = req.body;
      
      const product = await storage.createProduct(productData);

      if (specs && specs.length > 0) {
        for (const spec of specs) {
          await storage.createSpecification({
            productId: product.id,
            key: spec.key,
            value: spec.value,
          });
        }
      }

      res.status(201).json(product);
    } catch (error) {
      console.error("Error creating product:", error);
      res.status(500).json({ message: "Failed to create product" });
    }
  });

  app.patch("/api/admin/products/:id", async (req: Request, res: Response) => {
    try {
      const { specifications: specs, ...productData } = req.body;
      
      const product = await storage.updateProduct(parseInt(req.params.id), productData);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      // Update specifications
      if (specs) {
        await storage.deleteProductSpecifications(product.id);
        for (const spec of specs) {
          await storage.createSpecification({
            productId: product.id,
            key: spec.key,
            value: spec.value,
          });
        }
      }

      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to update product" });
    }
  });

  app.delete("/api/admin/products/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteProduct(parseInt(req.params.id));
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  // Admin Categories
  app.get("/api/admin/categories", async (req: Request, res: Response) => {
    try {
      const allCategories = await storage.getCategories();
      
      const enriched = await Promise.all(
        allCategories.map(async (cat) => {
          const parent = cat.parentId ? await storage.getCategoryById(cat.parentId) : null;
          return { ...cat, parent: parent ? { name: parent.name } : null };
        })
      );

      res.json(enriched);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.post("/api/admin/categories", async (req: Request, res: Response) => {
    try {
      const category = await storage.createCategory(req.body);
      res.status(201).json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to create category" });
    }
  });

  app.patch("/api/admin/categories/:id", async (req: Request, res: Response) => {
    try {
      const category = await storage.updateCategory(parseInt(req.params.id), req.body);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to update category" });
    }
  });

  app.delete("/api/admin/categories/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteCategory(parseInt(req.params.id));
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete category" });
    }
  });

  // Admin Brands
  app.get("/api/admin/brands", async (req: Request, res: Response) => {
    try {
      const allBrands = await storage.getBrands();
      res.json(allBrands);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch brands" });
    }
  });

  app.post("/api/admin/brands", async (req: Request, res: Response) => {
    try {
      const brand = await storage.createBrand(req.body);
      res.status(201).json(brand);
    } catch (error) {
      res.status(500).json({ message: "Failed to create brand" });
    }
  });

  app.patch("/api/admin/brands/:id", async (req: Request, res: Response) => {
    try {
      const brand = await storage.updateBrand(parseInt(req.params.id), req.body);
      if (!brand) {
        return res.status(404).json({ message: "Brand not found" });
      }
      res.json(brand);
    } catch (error) {
      res.status(500).json({ message: "Failed to update brand" });
    }
  });

  app.delete("/api/admin/brands/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteBrand(parseInt(req.params.id));
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete brand" });
    }
  });

  // Admin Orders
  app.get("/api/admin/orders", async (req: Request, res: Response) => {
    try {
      const allOrders = await storage.getOrders();
      
      const enrichedOrders = await Promise.all(
        allOrders.map(async (order) => {
          const user = order.userId ? await storage.getUser(order.userId) : null;
          const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
          return {
            ...order,
            user: user ? { email: user.email, firstName: user.firstName, lastName: user.lastName } : null,
            items,
          };
        })
      );

      res.json(enrichedOrders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.patch("/api/admin/orders/:id", async (req: Request, res: Response) => {
    try {
      const { status } = req.body;
      const order = await storage.updateOrderStatus(parseInt(req.params.id), status);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to update order" });
    }
  });

  return httpServer;
}
