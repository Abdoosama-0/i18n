"use client";

import Link from "next/link";

const LanguageSwitcher = ({ currentLocale }: { currentLocale: string }) => {
  const locales = ["en", "ar", "fr", "es"]; // اللغات المدعومة

  return (
    <div className="p-2 flex gap-2">
      {locales.map((lng) => (
        <Link
          key={lng}
          href={`/${lng}`}
          className={`px-2 py-1  mr-3 bg-slate-100 shadow-md rounded p-3  ${
            lng === currentLocale ? "bg-gray-300 font-bold" : "bg-gray-100"
          }`}
        >
          {lng.toUpperCase()}
        </Link>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
