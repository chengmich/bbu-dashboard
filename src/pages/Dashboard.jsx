import useAuth from "../hooks/useAuth";
import CampusSelector from "../components/CampusSelector";

export default function Dashboard() {
  const {
    user,
    campus,
    logout,
    isPlatformAdmin,
  } = useAuth();

  return (
    <div>
      <h1>BBU Dashboard</h1>

      <p>Welcome, {user.name}</p>
      <p>Email: {user.email}</p>

      <p>
        Access: {
          isPlatformAdmin
            ? "Platform Administrator"
            : "Campus User"
        }
      </p>

      <CampusSelector />

      <p>
        Current Campus: {campus?.code ?? "None"}
      </p>

      <p>
        Timezone: {campus?.timezone}
      </p>

      <button onClick={async () => {
        try {
          await logout();
        } catch {
          console.warn("Server logout could not be confirmed.");
        }
      }}>
        Logout
      </button>
    </div>
  );
}