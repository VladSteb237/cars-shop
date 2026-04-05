"use client";
import { User2 } from "lucide-react";

type UserIconProps = {
  profileImage?: string | null;
};

const UserIcon = ({ profileImage }: UserIconProps) => {
  if (profileImage) {
    return (
      <img
        src={profileImage}
        alt="User avatar"
        className="h-6 w-6 rounded-full object-cover"
      />
    );
  }
  return <User2 className="w-6 h-6 bg-primary rounded-full text-white" />;
};

export default UserIcon;
