"use client";
import { SignOutButton } from "@clerk/nextjs";
import { toast } from "sonner";

const SignOutLink = () => {
  const handleLogout = () => {
    toast.success("Logged out successfully");
  };

  return (
    <SignOutButton>
      <button type="button" onClick={handleLogout} className="w-full text-left">
        Sign Out
      </button>
    </SignOutButton>
  );
};

export default SignOutLink;
