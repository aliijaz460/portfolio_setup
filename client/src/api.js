// Talks directly to Supabase — no Express server needed.
import { supabase, BUCKET } from './supabase.js';

export function fileUrl(url) {
  return url || '';
}

export const api = {
  async getContent(signal) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('portfolio_content')
      .select('data')
      .eq('id', 1)
      .maybeSingle()
      .abortSignal(signal);
    if (error) throw error;
    return data?.data ?? null;
  },

  async login(email, password) {
    if (!supabase) throw new Error('Supabase is not configured.');
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    return data.session;
  },

  async checkSession() {
    if (!supabase) return null;
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },

  async logout() {
    if (!supabase) return;
    await supabase.auth.signOut();
  },

  async saveContent(content) {
    if (!supabase) throw new Error('Supabase is not configured.');
    const { error } = await supabase
      .from('portfolio_content')
      .upsert({ id: 1, data: content, updated_at: new Date().toISOString() });
    if (error) throw error;
  },

  async sendMessage(form) {
    if (!supabase) throw new Error('The contact form is not available right now.');
    const { error } = await supabase.functions.invoke('contact', { body: form });
    if (!error) return;
    let message = 'Could not send your message. Please try again.';
    try {
      const data = await error.context?.json();
      if (data?.error) message = data.error;
    } catch {
      /* network error: keep the generic message */
    }
    throw new Error(message);
  },

  async upload(file) {
    if (!supabase) throw new Error('Supabase is not configured.');
    const ext = file.name.split('.').pop();
    const filePath = `uploads/${Date.now()}-${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(filePath, file, { contentType: file.type, upsert: false });
    if (error) throw error;
    return supabase.storage.from(BUCKET).getPublicUrl(filePath).data.publicUrl;
  },
};
