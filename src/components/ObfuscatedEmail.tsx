import { useEffect, useState } from "react";

/**
 * Renders a contact address without ever putting it in the prerendered HTML.
 *
 * Prerendering runs through renderToString, so effects do not run and the
 * server pass emits only the reversed string. A human reads it correctly
 * because the bidi override flips it back visually; a crawler reading the DOM
 * text gets the reversal. After hydration the effect replaces it with a real
 * mailto link, so people can click it and copy it normally.
 *
 * The parts are kept separate so the full address is not a literal in the
 * bundle either.
 */

const DOMAIN = ["networkcore", "org"].join(".");

interface ObfuscatedEmailProps {
  className?: string;
  /** Mailbox before the @. Kept as a separate literal so no full address exists in the bundle. */
  user?: string;
  /** Text shown in place of the address once hydrated. Defaults to the address. */
  label?: string;
}

const ObfuscatedEmail = ({ className, user = "compliance", label }: ObfuscatedEmailProps) => {
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    setAddress(`${user}@${DOMAIN}`);
  }, [user]);

  if (!address) {
    const reversed = `${user}@${DOMAIN}`.split("").reverse().join("");
    return (
      <span
        className={className}
        style={{ unicodeBidi: "bidi-override", direction: "rtl" }}
      >
        {reversed}
      </span>
    );
  }

  return (
    <a href={`mailto:${address}`} className={className}>
      {label ?? address}
    </a>
  );
};

export default ObfuscatedEmail;
