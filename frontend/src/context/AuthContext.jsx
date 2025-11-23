import {
  useEffect,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  getFunctions,
  httpsCallable,
} from 'firebase/functions';
import toast from 'react-hot-toast';

import { auth, db } from '../firebase/config';
import { logSystemEvent } from '../firebase/logs';
import { AuthContext } from './AuthContextInstance.js';

export const AuthProvider = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [functionsInstance] = useState(() => {
    try {
      return getFunctions();
    } catch (error) {
      console.warn('Firebase functions are not configured yet.', error);
      return null;
    }
  });

  useEffect(() => {
    let unsubscribeProfile;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);

      if (unsubscribeProfile) {
        unsubscribeProfile();
        unsubscribeProfile = undefined;
      }

      if (!user) {
        setProfile(null);
        setLoading(false);
        return;
      }

      const profileRef = doc(db, 'users', user.uid);
      unsubscribeProfile = onSnapshot(profileRef, (snapshot) => {
        setProfile(snapshot.exists() ? snapshot.data() : null);
        setLoading(false);
      });
    });

    return () => {
      if (unsubscribeProfile) {
        unsubscribeProfile();
      }
      unsubscribe();
    };
  }, []);

  const role = profile?.role ?? 'staff';

  const login = async (email, password) => {
    await signInWithEmailAndPassword(auth, email, password);
    await logSystemEvent({
      userId: auth.currentUser?.uid,
      userEmail: auth.currentUser?.email,
      action: 'login',
    });
  };

  const logout = async () => {
    await logSystemEvent({
      userId: auth.currentUser?.uid,
      userEmail: auth.currentUser?.email,
      action: 'logout',
    });
    await signOut(auth);
  };

  const requestPasswordReset = (email) => sendPasswordResetEmail(auth, email);

  const completeFirstTimePasswordChange = async (newPassword) => {
    if (!auth.currentUser) return;
    await updatePassword(auth.currentUser, newPassword);
    await updateDoc(doc(db, 'users', auth.currentUser.uid), {
      mustChangePassword: false,
      passwordUpdatedAt: serverTimestamp(),
    });
  };

  const ensureAuthorized = (allowedRoles = []) => {
    if (!allowedRoles.length) return true;
    if (!allowedRoles.includes(role)) {
      throw new Error('You are not authorized to perform this action.');
    }
    return true;
  };

  const createManagedAccount = async ({
    email,
    displayName,
    role: targetRole,
    department,
  }) => {
    ensureAuthorized(['admin', 'superAdmin']);

    try {
      if (!functionsInstance) {
        throw new Error('Firebase Functions are not configured.');
      }
      const callable = httpsCallable(functionsInstance, 'createManagedAccount');
      await callable({ email, displayName, role: targetRole, department });
      toast.success('Account created and invitation sent.');
    } catch (error) {
      console.warn(
        'Callable createManagedAccount failed. Saving request to Firestore for processing via Firebase Admin SDK.',
        error,
      );
      await addDoc(collection(db, 'accountRequests'), {
        email,
        displayName,
        role: targetRole,
        department,
        requestedBy: firebaseUser?.uid ?? null,
        requestedByEmail: firebaseUser?.email ?? null,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      toast.error(
        'Cloud Function missing. Saved request to accountRequests collection.',
      );
      throw new Error(
        'Deploy the createManagedAccount Cloud Function to fulfill the request automatically.',
      );
    }
  };

  const updateUserRole = async (userId, nextRole) => {
    ensureAuthorized(['superAdmin']);
    try {
      if (!functionsInstance) {
        throw new Error('Firebase Functions are not configured.');
      }
      const callable = httpsCallable(functionsInstance, 'updateUserRole');
      await callable({ userId, role: nextRole });
    } catch (error) {
      console.warn('Callable updateUserRole failed, updating Firestore only.', error);
      await updateDoc(doc(db, 'users', userId), {
        role: nextRole,
        updatedAt: serverTimestamp(),
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user: firebaseUser,
        profile,
        role,
        loading,
        login,
        logout,
        requestPasswordReset,
        createManagedAccount,
        updateUserRole,
        completeFirstTimePasswordChange,
        ensureAuthorized,
        mustChangePassword: profile?.mustChangePassword ?? false,
        isSuperAdmin: role === 'superAdmin',
        isAdmin: role === 'admin' || role === 'superAdmin',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

