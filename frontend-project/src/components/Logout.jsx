import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import api from "../services/api";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const logoutUser = async () => {
      try {
        await api.post("/logout");

        localStorage.clear();
        sessionStorage.clear();

        navigate("/", { replace: true });
      } catch (error) {
        console.error("Logout Error:", error);

        navigate("/", { replace: true });
      }
    };

    logoutUser();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white shadow-xl rounded-2xl p-10 text-center max-w-md w-full">
        
        <div className="flex justify-center mb-4">
          <div className="bg-red-100 p-4 rounded-full">
            <LogOut
              size={40}
              className="text-red-600"
            />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-800">
          Logging Out...
        </h2>

        <p className="text-slate-500 mt-2">
          Please wait while we securely sign you out.
        </p>

        <div className="mt-6 flex justify-center">
          <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        </div>

      </div>
    </div>
  );
}

export default Logout;