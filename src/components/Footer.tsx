export default function Footer() {
  return (
    <footer
      className="py-8 mt-20"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div
        className="container mx-auto px-6 text-center text-sm"
        style={{ color: "var(--muted)" }}
      >
        <p>© {new Date().getFullYear()} Amgad Elmogy. All rights reserved.</p>
      </div>
    </footer>
  );
}
