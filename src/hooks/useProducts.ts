import { useState, useEffect, useCallback } from 'react';
import { getSupabase, type Product } from '../lib/supabase';
import { seedProducts } from '../lib/seedData';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(seedProducts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const client = getSupabase();
      if (!client) {
        setProducts(seedProducts);
        return;
      }
      const { data, error: dbError } = await client
        .from('products')
        .select('*')
        .order('created_at', { ascending: true });

      if (dbError || !data || data.length === 0) {
        setProducts(seedProducts);
      } else {
        setProducts(data as Product[]);
      }
    } catch {
      setProducts(seedProducts);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const createProduct = async (product: Omit<Product, 'id' | 'created_at'>) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { data, error } = await client.from('products').insert(product).select().single();
    if (!error) setProducts((prev) => [...prev, data as Product]);
    return { data, error };
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { data, error } = await client.from('products').update(updates).eq('id', id).select().single();
    if (!error) setProducts((prev) => prev.map((p) => (p.id === id ? (data as Product) : p)));
    return { data, error };
  };

  const deleteProduct = async (id: string) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { error } = await client.from('products').delete().eq('id', id);
    if (!error) setProducts((prev) => prev.filter((p) => p.id !== id));
    return { error };
  };

  return { products, loading, error, fetchProducts, createProduct, updateProduct, deleteProduct };
}
