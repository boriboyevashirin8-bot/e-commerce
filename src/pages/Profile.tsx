import React from "react";
import { User } from "../App";

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="card p-4 shadow">
      <h2 className="mb-3"> Profil</h2>
      <p><strong>Login:</strong> {user.email}</p>
      <p><strong>Rol:</strong> {user.role}</p>
      <p><strong>Token:</strong> {user.token || "Token mavjud emas"}</p>
    </div>
  );
};

export default Profile;
