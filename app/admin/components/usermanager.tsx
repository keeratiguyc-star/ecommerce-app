"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import UserCard from "./usercard";
import UserEditModal from "./usereditmodal";

export default function UserManager() {
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  const fetchUsers = async () => {
    const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
    setUsers(data || []);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold">จัดการผู้ใช้งาน</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {users.map((u) => (
          <UserCard
            key={u.id}
            user={u}
            onClick={() => setSelectedUser(u)}
          />
        ))}
      </div>

      {selectedUser && (
        <UserEditModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onUpdated={fetchUsers}
        />
      )}
    </div>
  );
}
