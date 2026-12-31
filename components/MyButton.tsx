import Link from "next/link";
import React from "react";

const MyButton = ({
  text,
  redirectValue,
  isDownload,
  otherClasses = "",
}: {
  text: string;
  redirectValue: string;
  isDownload: boolean;
  otherClasses?: string;
}) => {
  const className = `rounded-lg px-5 py-3 text-center font-mono tracking-tight text-white transition-colors ${otherClasses}`;

  if (isDownload) {
    return (
      <a
        href={redirectValue}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {text}
      </a>
    );
  }

  return (
    <Link href={`/${redirectValue}`} className={className}>
      {text}
    </Link>
  );
};

export default MyButton;
