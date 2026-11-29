import Link from "next/link";

const Navbar = () => {
  return (
    <header className="border-b border-gray-300 bg-white">
      <div className="max-w-7xl mx-auto py-5">
        <div className="flex items-center justify-between">
          <Link className="text-4xl font-bold text-indigo-500" href="/">
            Blog site
          </Link>

          <nav className="flex gap-6 items-center text-gray-500">
            <Link className="font-semibold text-base" href="/">Blog</Link>
            <Link className="font-semibold text-base" href="/login">Login</Link>
            <Link className="font-semibold text-base sign-up" href="/register">Register</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;