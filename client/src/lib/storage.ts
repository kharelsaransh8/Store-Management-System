import { Product, InsertProduct } from "@shared/schema";

const STORAGE_KEY = "nepthaya_products";

export const productStorage = {
  getAll(): Product[] {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  },

  save(products: Product[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  },

  create(product: InsertProduct): Product {
    const products = this.getAll();
    const newProduct: Product = {
      ...product,
      id: globalThis.crypto?.randomUUID() || `${Date.now()}-${Math.random()}`,
    };
    products.push(newProduct);
    this.save(products);
    return newProduct;
  },

  update(id: string, updates: Partial<InsertProduct>): Product | null {
    const products = this.getAll();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;
    
    const updatedProduct = { ...products[index], ...updates };
    products[index] = updatedProduct;
    this.save(products);
    return updatedProduct;
  },

  delete(id: string): boolean {
    const products = this.getAll();
    const filtered = products.filter((p) => p.id !== id);
    if (filtered.length === products.length) return false;
    this.save(filtered);
    return true;
  },
};
