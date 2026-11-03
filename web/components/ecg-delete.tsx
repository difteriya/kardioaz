"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export function EcgDelete({ id }: { id: string }) {
  const router = useRouter(), [message, setMessage] = useState("");
  return <><button className="ml-5 text-pulse underline" onClick={async () => { const res = await fetch(`/api/admin/ecg/${id}`, { method: "DELETE" }); if (res.ok) router.refresh(); else setMessage("Silinmə alınmadı."); }}>Faylı və müraciəti sil</button><span role="status">{message}</span></>;
}
