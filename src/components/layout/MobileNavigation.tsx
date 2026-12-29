import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { profile } from "../../data/profile";

type NavItem = {
  id: string;
  label: string;
  number: string;
};

type MobileNavigationProps = {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  onNavigateSection: (sectionId: string) => void;
};

export const MobileNavigation = ({
  isOpen,
  onClose,
  navItems,
  onNavigateSection,
}: MobileNavigationProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && overlayRef.current) {
        const focusable = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation"
      ref={overlayRef}
      className="mobile-nav-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div className="mobile-nav-top">
        <span className="brand-mark">
          PS<span className="brand-mark__accent">.</span>
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          className="mobile-menu-btn"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Primary mobile">
        <ul className="mobile-nav-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`/#${item.id}`}
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  onNavigateSection(item.id);
                }}
              >
                {item.label}
                <span>{item.number}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mobile-nav-footer">
        <a
          href={`/#contact`}
          className="btn btn--primary"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            onNavigateSection("contact");
          }}
        >
          Let&apos;s Talk
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <div className="mobile-nav-socials">
          <a href={`mailto:${profile.social.email}`}>Email</a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={profile.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
