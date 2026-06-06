import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 gradient-mesh">
      <div className="text-center max-w-xl">
        <div className="text-[120px] md:text-[180px] font-extrabold leading-none text-gradient tracking-tighter">
          404
        </div>
        <h1 className="text-2xl md:text-3xl font-bold mt-4 mb-3">Page not found</h1>
        <p className="text-muted text-base md:text-lg mb-8">
          {"The page you're looking for doesn't exist or has moved. Let's get you back to something useful."}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="btn-primary">Back to Home</Link>
          <Link href="/#projects" className="btn-outline">View Projects</Link>
        </div>
      </div>
    </main>
  );
}
