"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

/**
 * AuthProvider handles authentication flow and profile management.
 *
 * Key design points to avoid RLS errors:
 * 1. `register` only creates the Supabase auth user – it does NOT touch the `profiles` table.
 * 2. When the auth session becomes `SIGNED_IN` (via onAuthStateChange) we create or upsert the profile
 *    using `auth.uid()` which satisfies the INSERT policy (`WITH CHECK (true)`).
 * 3. Any extra registration fields (name, phone, etc.) are temporarily stored in a ref
 *    until the session is ready, then applied to the profile.
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Supabase auth user object
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  // Holds registration data until we have a valid session
  const pendingProfileRef = useRef(null);

  // ---------- Helper functions ----------

  const fetchProfile = async (userId) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();
      if (!error && data) {
        setProfile(data);
      }
    } catch (e) {
      console.error("Failed to fetch profile:", e);
    }
  };

  const upsertProfile = async (userId, extra = {}) => {
    try {
      const payload = {
        id: userId,
        name: extra.name || "",
        email: extra.email || "",
        phone: extra.phone || "",
        company: extra.company || "",
        city: extra.city || "",
        state: extra.state || "",
        is_wholesale: extra.isWholesale ?? true,
      };
      const { error } = await supabase.from("profiles").upsert(payload);
      if (error) {
        console.error("Profile upsert failed:", error);
        return { success: false, error };
      }
      setProfile(payload);
      return { success: true };
    } catch (e) {
      console.error("Unexpected error during profile upsert:", e);
      return { success: false, error: e };
    }
  };

  // ---------- Auth state handling ----------

  useEffect(() => {
    // Initial session check
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        fetchProfile(currentUser.id);
        // If we have pending registration data, create the profile now
        if (pendingProfileRef.current) {
          upsertProfile(currentUser.id, pendingProfileRef.current);
          pendingProfileRef.current = null;
        }
      }
      setIsLoading(false);
    });

    // Subscribe to future auth changes (login, logout, token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        if (currentUser) {
          // Try to load an existing profile; if none, create it using any pending data
          const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", currentUser.id)
            .single();
          if (!error && data) {
            setProfile(data);
          } else {
            // No profile yet – create one now
            const extra = pendingProfileRef.current || {};
            await upsertProfile(currentUser.id, extra);
            pendingProfileRef.current = null;
          }
        } else {
          setProfile(null);
        }
        setIsLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  // ---------- Public API ----------

  const login = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { success: false, error: error.message };
      return { success: true, user: data.user };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  const register = async (userData) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: userData.email,
        password: userData.password,
        options: {
          emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || (typeof window !== "undefined" && window.location.origin)}/confirm`,
          data: {
            name: userData.name,
            phone: userData.phone,
          },
        },
      });
      if (error) return { success: false, error: error.message };

      // Store extra profile fields temporarily – they will be applied once the session is active.
      pendingProfileRef.current = {
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        company: userData.company || "",
        city: userData.city || "",
        state: userData.state || "",
        isWholesale: userData.isWholesale ?? true,
      };

      return { success: true, user: data.user };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  const updateProfile = async (updates) => {
    if (!user) return { success: false, error: "Not logged in" };
    try {
      const { error } = await supabase.from("profiles").update(updates).eq("id", user.id);
      if (error) return { success: false, error: error.message };
      setProfile((prev) => ({ ...prev, ...updates }));
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  // ---------- Derived user for UI ----------

  const displayUser = user
    ? {
        id: user.id,
        email: user.email,
        name: profile?.name || user.user_metadata?.name || "Customer",
        phone: profile?.phone || user.user_metadata?.phone || "",
        company: profile?.company || "",
        city: profile?.city || "",
        state: profile?.state || "",
        isWholesale: profile?.is_wholesale ?? true,
      }
    : null;

  return (
    <AuthContext.Provider
      value={{
        user: displayUser,
        rawUser: user,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
