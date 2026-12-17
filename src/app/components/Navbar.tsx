import Link from "next/link";

export function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <ul className="flex space-x-4">
        <li>
          <Link href="/" className="hover:text-gray-400 hover:bg-gray-100">
            Home
          </Link>
        </li>

        <li>
          <Link
            href="/listings"
            className="hover:text-gray-400  hover:bg-gray-100"
          >
            Anounces
          </Link>
        </li>
      </ul>
    </nav>
  );
}
