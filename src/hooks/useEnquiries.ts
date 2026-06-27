import { useState, useEffect, useCallback } from 'react';
import { getSupabase, type ContactEnquiry } from '../lib/supabase';

export function useEnquiries() {
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const client = getSupabase();
      if (!client) {
        setEnquiries([]);
        return;
      }
      const { data, error: dbError } = await client
        .from('contact_enquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (dbError) {
        setError(dbError.message);
        setEnquiries([]);
      } else {
        setEnquiries((data as ContactEnquiry[]) ?? []);
      }
    } catch {
      setEnquiries([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const createEnquiry = async (enquiry: Omit<ContactEnquiry, 'id' | 'created_at' | 'status'>) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { data, error } = await client.from('contact_enquiries').insert(enquiry).select().single();
    if (!error) setEnquiries((prev) => [data as ContactEnquiry, ...prev]);
    return { data, error };
  };

  const updateEnquiry = async (id: string, updates: Partial<ContactEnquiry>) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { data, error } = await client.from('contact_enquiries').update(updates).eq('id', id).select().single();
    if (!error) setEnquiries((prev) => prev.map((e) => (e.id === id ? (data as ContactEnquiry) : e)));
    return { data, error };
  };

  const deleteEnquiry = async (id: string) => {
    const client = getSupabase();
    if (!client) return { error: new Error('Supabase not configured') };
    const { error } = await client.from('contact_enquiries').delete().eq('id', id);
    if (!error) setEnquiries((prev) => prev.filter((e) => e.id !== id));
    return { error };
  };

  return { enquiries, loading, error, fetchEnquiries, createEnquiry, updateEnquiry, deleteEnquiry };
}
