import { Nunito, Inter } from 'next/font/google';
import './globals.css';

const titulos = Nunito({ subsets: ['latin'], variable: '--nunito' });
const texto = Inter({ subsets: ['latin'], variable: '--inter' });

export const metadata = { title: 'Receitas da Moni', description: 'O caderno de receitas da Moni', robots: { index: false } };
export const viewport = {
  viewportFit: 'cover',
  themeColor: '#fefcf9',
  colorScheme: 'light',
};

export default function Layout({ children }) {
  return (
    <html lang="pt-BR" className={`${titulos.variable} ${texto.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
