import { t, type Dictionary } from 'intlayer';

const testContent = {
  key: 'test',
  content: {
  title: t({
    en: "Welcome",
    fr: "Bienvenue",
    es: "Bienvenido",
    ar: "مرحبًا"
  }),
  paragraph: t({
    en: "Welcome to our platform, we’re glad to have you here.",
    fr: "Bienvenue sur notre plateforme, nous sommes ravis de vous avoir ici.",
    es: "Bienvenido a nuestra plataforma, nos alegra tenerte aquí.",
    ar: "مرحبًا بك في منصتنا، نحن سعداء بوجودك معنا."
  })
}

} satisfies Dictionary;

export default testContent;
