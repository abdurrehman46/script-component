import React from 'react'
import Script from 'next/script'

const contact = () => {
  return (
    <div>
        <Script>
            {`
            alert("welcome to contact page")
            `}
        </Script>
      this is contact
    </div>
  )
}

export default contact

export const metadata = {
  title: "contact Facebook - Conect with the world",
  description: "this is a facebook",
};
