import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { profile } from "../../data/profile";
import { Reveal } from "../ui/Reveal";

export const ContactSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.social.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal>
          <div className="section-meta-row" style={{ marginBottom: "18px" }}>
            <span className="section-index">09</span>
            <span className="mono-label">// CONTACT</span>
          </div>

          <h2 id="contact-heading" className="contact-heading">
            {profile.contact.heading}
          </h2>

          <p className="section-intro">{profile.contact.supporting}</p>

          <div className="contact-actions">
            <a
              href={`mailto:${profile.social.email}`}
              className="btn btn--primary"
            >
              <Mail size={16} aria-hidden="true" />
              {profile.social.email}
            </a>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={handleCopyEmail}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  Email copied
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  Copy email
                </>
              )}
            </button>
          </div>

          <div className="contact-links-row" aria-label="Professional links">
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
            >
              LinkedIn
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
            >
              GitHub (@pawan1812)
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a
              href={profile.social.githubAlt}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
            >
              GitHub (@Pa18wan)
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a
              href={profile.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
            >
              Instagram (@pawan_182004)
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a
              href={profile.social.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
            >
              Hugging Face (@pawan1812)
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
