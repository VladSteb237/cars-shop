"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { AlignLeft } from "lucide-react";
import { links } from "@/utils/links";
import Link from "next/link";
import UserIcon from "./UserIcon";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import SignOutLink from "./SignOutLink";

type LinksDropdownProps = {
  userId?: string | null;
  isAdmin: boolean;
  profileImage?: string | null;
};

const LinksDropdown = ({
  userId,
  isAdmin,
  profileImage,
}: LinksDropdownProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex gap-4 max-w-25">
          <AlignLeft className="w-6 h-6" />
          <UserIcon profileImage={profileImage} />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-40" align="start" sideOffset={10}>
        {!userId && (
          <>
          <DropdownMenuItem>
            <SignInButton mode="modal">
              <button type="button" className="w-full text-left">
                Login
              </button>
            </SignInButton>
          </DropdownMenuItem>

          <DropdownMenuItem>
            <SignUpButton mode="modal">
              <button type="button" className="w-full text-left">
                Register
              </button>
            </SignUpButton>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          </>
        )}

        {links.map((link) => {
          if (link.label === "dashboard" && !isAdmin) return null;
          return (
            <DropdownMenuItem key={link.href} asChild>
              <Link href={link.href} className="capitalize w-full">
                {link.label}
              </Link>
            </DropdownMenuItem>
          );
        })}
        {userId && (
          <>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <SignOutLink />
          </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LinksDropdown;
