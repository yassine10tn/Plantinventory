import Link from "next/link";
import { Button } from "./ui/button";
import { Home as HomeIcon, LogIn, LogInIcon, LogOut, Sprout as SproutIcon } from "lucide-react";
import { ModeToggle } from "./ModeToggle";
import { stackServerApp } from "@/stack";
import { getUserDetails } from "@/actions/user.action";
import { UserButton } from "@stackframe/stack";


async function Navbar() {
  const user = await stackServerApp.getUser();
  const app = stackServerApp.urls;
  const userProfile = await getUserDetails(user?.id);

  return (
    <nav className="sticky top-0 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 ">
          {/*logo*/}
          <Link
            href="/"
            className="text-xl font-bold text-primary font-mono tracking-wider"
          >
            🌱 Plantventory
          </Link>

          {/* nav bar component */}

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" className="flex items-center gap-2" asChild>
              <Link href="/plants">
                <SproutIcon className="w-4 h-4" />
                <span className="hidden lg:inline">Plants</span>
              </Link>
            </Button>

            <Button variant="ghost" className="flex items-center gap-2" asChild>
              <Link href="/">
                <HomeIcon className="w-4 h-4" />
                <span className="hidden lg:inline">Home</span>
              </Link>
            </Button>

            <ModeToggle></ModeToggle>

            {user ? (<>
              {/* Sign out button */}
              <Button variant="ghost" className="flex items-center gap-2" asChild>
                <Link href={app.signOut}>
                  <LogOut className="w-4 h-4" />
                  <span className="hidden lg:inline">Sign Out</span>
                </Link>
              </Button>
              <UserButton showUserInfo={false} />

            </>) : (<>
              {/* Sign in button */}
              <Button variant="ghost" className="flex items-center gap-2" asChild>
                <Link href={app.signIn}>
                  <LogIn className="w-4 h-4" />
                  <span className="hidden lg:inline">Sign In</span>
                </Link>
              </Button>
            </>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
