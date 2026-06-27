import { useState, useEffect, useCallback } from 'react';
import { getSupabase, type Service } from '../lib/supabase';
import { seedServices } from '../lib/seedData';

export function useServices() {
  const [services, setServices] = useState<Service[]>(seedServices);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const client = getSupabase();
      if (!client) {
        setServices(seedServices);
        return;
      }
      const { data, error: dbError } = await client
        .from('services')
        .select('*')
        .order('service_group', { ascending: true })
        .order('created_at', { ascending: true });

      if (dbError || !data || data.length === 0) {
        setServices(seedServices);
      } else {
        setServices(data as Service[]);
      }
    } catch {
      setServices(seedServices);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const createService = async (service: Omit<Service, 'id' | 'created_at'>) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { data, error } = await client.from('services').insert(service).select().single();
    if (!error) setServices((prev) => [...prev, data as Service]);
    return { data, error };
  };

  const updateService = async (id: string, updates: Partial<Service>) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { data, error } = await client.from('services').update(updates).eq('id', id).select().single();
    if (!error) setServices((prev) => prev.map((s) => (s.id === id ? (data as Service) : s)));
    return { data, error };
  };

  const deleteService = async (id: string) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { error } = await client.from('services').delete().eq('id', id);
    if (!error) setServices((prev) => prev.filter((s) => s.id !== id));
    return { error };
  };

  return { services, loading, error, fetchServices, createService, updateService, deleteService };
}
