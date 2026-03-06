import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Container } from "./container";

const footerLinks = {
  product: [
    { href: "#features", label: "Features" },
    { href: "#how-it-works", label: "How It Works" },
  ],
  account: [
    { href: "/login", label: "Log in" },
    { href: "/register", label: "Sign up" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <Container>
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-foreground">
              <Sparkles className="h-5 w-5 text-primary" />
              <span>JobMatchAI</span>
            </Link>
            <p className="max-w-xs text-sm text-muted">
              AI-powered career copilot for tech job seekers. Analyze, tailor, and track your job applications.
            </p>
          </div>

          {/* Product links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Product</h4>
            <ul className="flex flex-col gap-2">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-150 hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Account links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Account</h4>
            <ul className="flex flex-col gap-2">
              {footerLinks.account.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-150 hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border py-6">
          <p className="text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} JobMatchAI. Built as a portfolio project.
          </p>
        </div>
      </Container>
    </footer>
  );
}
