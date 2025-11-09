"use client";
import Link from "next/link";
import React, { CSSProperties } from "react";

interface CLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  href: string;
  passHref?: boolean;

  nav?: boolean;
  exact?: boolean;

  external?: boolean;

  className?: string;
  style?: CSSProperties;
}

const CLink = ({
  children,
  className,
  href,
  passHref,
  ...props
}: CLinkProps) => {
  // Check if it's an external link
  const isExternal =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");

  if (isExternal) {
    return (
      <a {...props} href={href} target="_blank" className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link {...props} href={href} className={className} passHref={passHref}>
      {children}
    </Link>
  );
};

export default CLink;
