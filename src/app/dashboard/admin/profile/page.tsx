import { Suspense } from "react";
import FirstProfilePageAdmin from "./_components/FirstProfilePageAdmin";
import ProfileSkeleton from "../../customer/profile/_components/Skeleton";

const AdminProfilePage = () => {
  return (
    <div>
      <Suspense fallback={<ProfileSkeleton />}>
        <FirstProfilePageAdmin />
      </Suspense>
    </div>
  );
};

export default AdminProfilePage;
