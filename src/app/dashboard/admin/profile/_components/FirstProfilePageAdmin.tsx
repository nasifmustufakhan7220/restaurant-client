import { connection } from "next/server";
import { getSession } from "@/lib/api/servers";
import { getAdminProfile } from "@/lib/actions/admin";
import UpdateForm from "@/app/dashboard/customer/profile/_components/UpdateForm";

// Admin profile: same form as the customer profile, saved through the admin route.
const FirstProfilePageAdmin = async () => {
  await connection();
  const session = await getSession();
  const id = session?.user?.id as string;
  const admin = await getAdminProfile(id);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profile Settings</h1>
        <p className="mt-1 text-text-secondary">Update your name and photo.</p>
      </div>

      <UpdateForm
        id={id}
        email={session?.user?.email as string}
        name={admin?.name ?? session?.user?.name ?? ""}
        user={admin?.image ?? session?.user?.image ?? ""}
        role="admin"
      />
    </div>
  );
};

export default FirstProfilePageAdmin;
