import './globals.css'

import NavBar from "../components/NavBar";
import { montserratFont } from '../fonts';
import Provider from '../components/Provider';

export const metadata = {
  title: "Ecommerce Store",
  description: "Stripe ecommerce product page",
  keywords: ["ecommerce", "stripe", "nextjs", "react", "product", "store"],
  icons: {
    icon: "https://cdn-icons-png.flaticon.com/512/2745/2745875.png",
  },

  openGraph: {
    title: "Ecommerce Store",
    description: "Stripe ecommerce product page",
    images: [
      {
        url: "https://cdn-icons-png.flaticon.com/512/2745/2745875.png",
      },
    ],
    locale: "en_US",
    type: "website",
  },

}


export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserratFont.className}>
      <body className='bg-gray-100'>
        <Provider>
          <NavBar />
          {children}
        </Provider>
      </body>
    </html>
  )
}
