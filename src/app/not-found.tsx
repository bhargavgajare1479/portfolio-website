import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] px-8 text-center">
      <h1 className="font-heading text-8xl md:text-9xl font-bold text-foreground tracking-tighter">
        404
      </h1>

      <p className="mt-6 text-xl font-medium text-foreground/70 max-w-md">
        The page you are looking for is still under construction. Kindly visit when it is ready!
      </p>

      <Link
        href="/"
        className="mt-10 flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground rounded-full font-semibold hover:opacity-90 transition-all"
      >
        <FaArrowLeft size={16} />
        Back to Home
      </Link>
    </div>
  );
}
