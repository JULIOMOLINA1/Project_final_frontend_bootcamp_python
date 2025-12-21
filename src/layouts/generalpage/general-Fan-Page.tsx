

import { MenuOverLay } from '@/components/overlays/menuoverlay';
import { Sidebar } from '@/components/sidebar/sidebar';
import { useState } from 'react'
import { Outlet } from 'react-router-dom'


export const GeneralFanPage = () => {

    const [isMenuOpen, setIsMenuOpen]=useState(false);
  return (
    <div className="flex min-h-screen w-full bg-white dark:bg-black text-black dark:text-white font-sans relative" >

        <Sidebar onOpenMenu={() => setIsMenuOpen(true)} />
        <main className='flex-1 relative flex flex-col'>
            <Outlet/>
        </main>

        <MenuOverLay isOpen={isMenuOpen}
        onClose={()=> setIsMenuOpen(false)}/>
    </div>
  )
}
