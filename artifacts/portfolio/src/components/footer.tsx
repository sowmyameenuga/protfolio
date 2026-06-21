export default function Footer() {
  return (
    <footer className="py-8 border-t border-border bg-card">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sowmya Meenuga. All rights reserved.
        </p>
        <p className="text-sm text-muted-foreground font-medium flex items-center gap-1 justify-center">
          Built with React & <span className="text-destructive">♥</span>
        </p>
      </div>
    </footer>
  );
}
