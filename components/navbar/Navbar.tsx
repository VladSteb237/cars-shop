import Container from "../global/Container";
import LinksDropdown from "./LinksDropdown";
import DarkMode from "./DarkMode";
import CartButton from "./CartButton";
import NavSearch from "./NavSearch";
import Logo from "./Logo";
import { Suspense } from "react";
import { auth, currentUser } from "@clerk/nextjs/server";

const Navbar = async () => {
  const { userId } = await auth();
  const user = await currentUser();
  const isAdmin = userId === process.env.ADMIN_USER_ID;
  return (
    <nav className="border-b">
      <Container className="flex flex-col sm:flex-row  sm:justify-between sm:items-center flex-wrap gap-4 py-8">
        <Logo />
        <Suspense fallback={null}>
          <NavSearch />
        </Suspense>
        <div className="flex gap-4 items-center ">
          <CartButton />
          <DarkMode />
          <LinksDropdown
            userId={userId}
            isAdmin={isAdmin}
            profileImage={user?.imageUrl}
          />
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;
