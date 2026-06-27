import { useState, useEffect, useCallback } from 'react';
import { getSupabase, type GalleryImage } from '../lib/supabase';
import { seedGalleryImages } from '../lib/seedData';

export function useGallery() {
  const [images, setImages] = useState<GalleryImage[]>(seedGalleryImages);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchImages = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const client = getSupabase();
      if (!client) {
        setImages(seedGalleryImages);
        return;
      }
      const { data, error: dbError } = await client
        .from('gallery_images')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: true });

      if (dbError || !data || data.length === 0) {
        setImages(seedGalleryImages);
      } else {
        setImages(data as GalleryImage[]);
      }
    } catch {
      setImages(seedGalleryImages);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  const createImage = async (image: Omit<GalleryImage, 'id' | 'created_at'>) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { data, error } = await client.from('gallery_images').insert(image).select().single();
    if (!error) setImages((prev) => [...prev, data as GalleryImage]);
    return { data, error };
  };

  const updateImage = async (id: string, updates: Partial<GalleryImage>) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { data, error } = await client.from('gallery_images').update(updates).eq('id', id).select().single();
    if (!error) setImages((prev) => prev.map((img) => (img.id === id ? (data as GalleryImage) : img)));
    return { data, error };
  };

  const deleteImage = async (id: string) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { error } = await client.from('gallery_images').delete().eq('id', id);
    if (!error) setImages((prev) => prev.filter((img) => img.id !== id));
    return { error };
  };

  return { images, loading, error, fetchImages, createImage, updateImage, deleteImage };
}
