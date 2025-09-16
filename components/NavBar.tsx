import { auth, signIn, signOut } from "@/auth";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const NavBar = async () => {
  const session = await auth();
  return (
    <header className="px-5 bg-white py-3 shadow-sm font-work-sans ">
      <nav className="flex justify-between items-center">
        <Link href="/">
          <Image
            src="/logo.png"
            alt="XD_Directory"
            className="text-black font-extrabold"
            width={144}
            height={30}
          />
        </Link>

        <div className="flex gap-5 text-black font-bold">
          {session && session?.user ? (
            <>
              <Link href="/startup/create">Create</Link>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <button type="submit">Logout</button>
              </form>

              <Link
                href={`/user/${session.user.id}`}
                className="text-black font-bold"
              >
                {session.user.name}
              </Link>
            </>
          ) : (
            <form
              action={async () => {
                "use server";

                await signIn("github");
              }}
              className="text-black font-bold"
            >
              <button type="submit">LogIn</button>
            </form>
          )}
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
