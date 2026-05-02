"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export const useProtected = (user: any, loading: boolean) => {
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading]);
};