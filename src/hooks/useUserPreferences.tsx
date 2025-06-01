
import { useState, useEffect } from 'react';
import { useAuth } from '@/components/AuthProvider';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface UserPreferences {
  language: string;
  theme: string;
  name: string;
  avatar_url: string | null;
}

export const useUserPreferences = () => {
  const { user } = useAuth();
  const [preferences, setPreferences] = useState<UserPreferences>({
    language: 'ar',
    theme: 'light',
    name: '',
    avatar_url: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserProfile();
    }
  }, [user]);

  const fetchUserProfile = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error);
        return;
      }

      if (data) {
        setPreferences({
          language: data.language || 'ar',
          theme: data.theme || 'light',
          name: data.name || user.user_metadata?.name || user.email || '',
          avatar_url: data.avatar_url,
        });
      } else {
        // Create profile if it doesn't exist
        await createUserProfile();
      }
    } catch (error) {
      console.error('Error in fetchUserProfile:', error);
    } finally {
      setLoading(false);
    }
  };

  const createUserProfile = async () => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .insert({
          id: user.id,
          email: user.email,
          name: user.user_metadata?.name || user.email,
          language: 'ar',
          theme: 'light',
        });

      if (error) {
        console.error('Error creating profile:', error);
      }
    } catch (error) {
      console.error('Error in createUserProfile:', error);
    }
  };

  const updatePreference = async (key: keyof UserPreferences, value: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ [key]: value, updated_at: new Date().toISOString() })
        .eq('id', user.id);

      if (error) {
        toast.error('خطأ في تحديث الإعدادات');
        console.error('Error updating preference:', error);
        return;
      }

      setPreferences(prev => ({ ...prev, [key]: value }));
      toast.success('تم تحديث الإعدادات بنجاح');
    } catch (error) {
      console.error('Error in updatePreference:', error);
      toast.error('خطأ في تحديث الإعدادات');
    }
  };

  return {
    preferences,
    loading,
    updateLanguage: (language: string) => updatePreference('language', language),
    updateTheme: (theme: string) => updatePreference('theme', theme),
    updateName: (name: string) => updatePreference('name', name),
  };
};
