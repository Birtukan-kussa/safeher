"use client";

import { useSyncExternalStore } from "react";
import { AdminConsole } from "@/components/dashboard/AdminConsole";
import { AdminLoginCard } from "@/components/dashboard/AdminLoginCard";
import {
  getStoredAdminSession,
  subscribeAdminSession,
} from "@/lib/simulated-backend";

export default function AdminPage() {
  const session = useSyncExternalStore(
    subscribeAdminSession,
    getStoredAdminSession,
    () => null
  );

  if (!session) {
    return <AdminLoginCard />;
  }

  return <AdminConsole session={session} />;
}
