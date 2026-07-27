import { ArrowLeft, ShieldX } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getRoleHome } from "../../utils/roleAccess";

export default function UnauthorizedPage() {
  const { user } = useAuth();
  return (
    <div className="grid min-h-screen place-items-center bg-[#0c0e0f]/55 p-6 text-white">
      <div className="surface max-w-lg p-10 text-center">
        <ShieldX className="mx-auto text-primary" size={48} />
        <h1 className="mt-6 text-3xl font-semibold">
          This workspace is not assigned to your role.
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Your Java backend account controls which Evalora areas you can open.
        </p>
        <Link className="btn-primary mt-7" to={getRoleHome(user?.roles)}>
          <ArrowLeft size={17} />
          Return to my dashboard
        </Link>
      </div>
    </div>
  );
}
