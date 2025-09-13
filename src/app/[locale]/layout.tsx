import type { NextLayoutIntlayer } from "next-intlayer";
import { Inter } from "next/font/google";
import { getHTMLTextDir } from "intlayer";
import LanguageSwitcher from "../../LanguageSwitcher"; // عدّل المسار حسب مكان الملف

export { generateStaticParams } from "next-intlayer";

const inter = Inter({ subsets: ["latin"] });

const LocaleLayout: NextLayoutIntlayer = async ({ children, params }) => {
  const { locale } = await params;
  return (
    <html lang={locale} dir={getHTMLTextDir(locale)}>
      <body className={inter.className}>
        <LanguageSwitcher currentLocale={locale} />
        {children}
        </body>
    </html>
  );
};

export default LocaleLayout;