"use client";
import { useToast } from "@/hooks/useToast";
import { useAuthStore } from "@/stores/auth";

import { useEffect, useState } from "react";
import { Toaster } from "sonner";

export default function ToastRoot() {
  const [hasMounted, setHasMounted] = useState(false);
  const toaster = useToast();
  const { toast, setToast } = useAuthStore();

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (toast != null) {
      const { title, message, status } = toast;
      toaster({
        title,
        description: message,
        type: status,
      });
    }
    return () => setToast(null);
  }, [toast]);

  if (!hasMounted) return null;

  return <Toaster position="top-right" closeButton />;
}
