import React from 'react'
import adove from "../assets/logos/adove.svg"
import cocacola from "../assets/logos/cocacola.svg"
import codeAcademy from "../assets/logos/code-academy.svg"
import mattered from "../assets/logos/mattered.svg"
import nationalBank from "../assets/logos/national-bank.svg"
import subway from "../assets/logos/subway.svg"

const Logos = () => {
      const partners = [
        {name: "Code Academy", image: codeAcademy},
        {name: "Adove", image: adove},
        {name: "Coca Cola", image: cocacola},
        {name: "Mattered", image: mattered},
        {name: "National Bank", image: nationalBank},
        {name: "Subway", image: subway},
    ];
    const dupliCate = [...partners, ...partners];
  return (
    <div className='bg-white py-12 mt-12'>
      <div className='flex  animate-scroll'>
        {
            dupliCate.map((partner, i) => (
                <img key={i} src={partner.image} alt={partner.name} className='h-8 mx-5 object-contain hover:scale-105 opacity-70 hover:opacity-100 transition-all cursor-pointer'/>
            ))
        }
      </div>
    </div>
  )
}

export default Logos
