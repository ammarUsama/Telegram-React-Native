import React, { createContext, useContext, useEffect, useState } from 'react';
import { currentUser } from '../data/currentUser';
import { loadJSON, saveJSON, STORAGE_KEYS, normalizeAccountId } from '../utils/storage';
import { setMyProfile } from '../utils/people';

// Screens 1–3: local demonstration only. The fixed verification code opens Chats.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accountId, setAccountId] = useState(null);
  const [pendingPhone, setPendingPhone] = useState('');
  const [profile, setProfile] = useState(currentUser);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    loadJSON(STORAGE_KEYS.auth, null).then(saved => {
      if (saved?.accountId && saved?.phone) {
        setAccountId(saved.accountId);
        setProfile({ ...currentUser, phone: saved.phone });
      }
      setIsHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (isHydrated) saveJSON(STORAGE_KEYS.auth, accountId ? { accountId, phone: profile.phone } : null);
  }, [accountId, profile.phone, isHydrated]);

  useEffect(() => { setMyProfile(profile); }, [profile]);

  function signIn() {
    const id = normalizeAccountId(pendingPhone);
    if (!id) return;
    setProfile({ ...currentUser, phone: pendingPhone });
    setAccountId(id);
  }

  function signOut() {
    setPendingPhone('');
    setAccountId(null);
  }

  return (
    <AuthContext.Provider value={{
      isSignedIn: Boolean(accountId), isHydrated, accountId, pendingPhone,
      setPendingPhone, profile, signIn, signOut,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
