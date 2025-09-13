"use client";

import { useIntlayer } from 'next-intlayer'
import React from 'react'

const Test = () => {
    const content = useIntlayer("test")
  return (
    <div>
        <h1>{content.title}</h1>
        <p>{content.paragraph}</p>


    </div>
  )
}

export default Test