"use client";
import { useToast } from "@/hooks/useToast";
import { useStore } from "@/store";

import { useEffect, useState } from "react";
import { Toaster } from "sonner";

export default function ToastRoot() {
  const [hasMounted, setHasMounted] = useState(false);
  const toaster = useToast();
  const { toast, setToast } = useStore();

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
