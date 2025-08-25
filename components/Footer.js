export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 text-sm text-neutral-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          © {new Date().getFullYear()} PocketCFO. Demo only. Data is synthetic.
        </p>
        <p>
          “Treat your personal finances like a business.”
        </p>
      </div>
    </footer>
  );
}


