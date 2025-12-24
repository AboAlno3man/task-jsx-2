import "./App.css";
import { UserProfile } from "./components/userprofile";

export default function App() {
  const user = {
    name: "Ahmed Mohamed",
    email: "Am061825@gmail.com",
    role: "Admin",
  };
  return (
    <div>
      <UserProfile name={user.name} email={user.email} role={user.role} />
    </div>
  );
}
