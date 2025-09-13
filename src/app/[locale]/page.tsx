import Test from "@/components/test";
import  { type NextPageIntlayer, IntlayerClientProvider } from "next-intlayer";
import { IntlayerServerProvider } from "next-intlayer/server";

const Page: NextPageIntlayer = async ({ params }) => {
  const { locale } = await params;

  return (

    <IntlayerServerProvider locale={locale}>
      <IntlayerClientProvider locale={locale}>
        <Test></Test>

      </IntlayerClientProvider>
    </IntlayerServerProvider>

 );
};

export default Page;