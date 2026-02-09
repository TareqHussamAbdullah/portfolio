import React from 'react'
import { HiArrowRight } from "react-icons/hi";

const Card = ({item:{title,des,icon}}) => {
  return (
    <div className="w-full px-12 h-80 py-10 rounded-lg flex items-center bg-gradient-to-r group hover:bg-gradient-to-b hover:from-black hover:to-[#1e2024] transition-colors duration-100"
         style={{
           background: 'linear-gradient(145deg, #212428, #202327)',
           boxShadow: '10px 10px 19px #1c1e22, -10px -10px 19px #262a2e'
         }}>
      <div className="h-72 overflow-y-hidden">
        <div className="flex h-full flex-col gap-10 translate-y-16 group-hover:translate-y-0 transition-transform duration-500">
          <div className="w-10 h-8 flex flex-col justify-between">

            {icon ? (
              <span className="text-5xl" style={{color: '#ff014f'}}>
                {React.createElement(icon)}
              </span>
            ) : (
              <>
                <span className="w-full h-[2px] rounded-lg inline-flex" style={{backgroundColor: '#ff014f'}}></span>
                <span className="w-full h-[2px] rounded-lg inline-flex" style={{backgroundColor: '#ff014f'}}></span>
                <span className="w-full h-[2px] rounded-lg inline-flex" style={{backgroundColor: '#ff014f'}}></span>
                <span className="w-full h-[2px] rounded-lg inline-flex" style={{backgroundColor: '#ff014f'}}></span>
              </>
            )}
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-xl md:text-2xl font-bold text-gray-300" style={{fontFamily: 'Montserrat, sans-serif'}}>
              {title}
            </h2>
            <p className="text-base text-gray-400" style={{fontFamily: 'Poppins, sans-serif'}}>{des}</p>
            <span className="text-2xl" style={{color: '#ff014f'}}>
              <HiArrowRight />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card