import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";

import { useState } from "react";
import { auth } from "../../firebase/firebase";
import type { UserType } from "../../types/userType";
import { AuthContext } from "./AuthContext";
import getUserInfo from "../../firebase/getUserInfo";

function AuthenticationProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, async (currentUser) => {
      // Keep the app in a loading state until the Firestore profile is resolved.
      if (currentUser) {
        const userInfo = await getUserInfo(currentUser.uid);
        if (userInfo?.status) {
          setUser(userInfo.data);
        } else {
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unSubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthenticationProvider;
