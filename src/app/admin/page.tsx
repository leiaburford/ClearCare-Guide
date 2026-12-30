import { AdminApp } from "@/components/AdminApp";
import { adminAccessReady, isAdminRequest } from "@/lib/auth";
import { listAllCommunitiesAdmin, listLeads } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin",
  description: "ClearCare Guide listing administration.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/admin" },
};

export default async function AdminPage() {
  const authed = await isAdminRequest();
  const initialData = authed
    ? {
        leads: await listLeads(),
        communities: await listAllCommunitiesAdmin(),
      }
    : null;

  return (
    <main className="mx-auto max-w-6xl overflow-x-hidden px-4 py-10">
      <AdminApp accessReady={adminAccessReady()} initialAuthed={authed} initialData={initialData} />
    </main>
  );
}
