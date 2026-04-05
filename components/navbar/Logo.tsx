import Link from "next/link";
import { Car } from "lucide-react";

const LogoPage = () => {
  return (
    <Link
      href="/"
      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-transparent bg-primary text-primary-foreground transition-all outline-none hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50">
      <Car className="h-6 w-6" />
    </Link>
  );
};

export default LogoPage;
