import { getPlants } from '@/actions/plant.action';
import InventoryTable from '@/components/InventoryTable';
import { stackServerApp } from '@/stack';
import { SignUp } from '@stackframe/stack';
import React, { use } from 'react'

async function page() {

  const user = await stackServerApp.getUser();
  const plants = await getPlants();
  
  return (
    <>
      {user ? (

        <>
          <div className= "mt-7 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:gird-cols-10 gap-6" >
            <div className='lg:col-span-full'>
              <InventoryTable plants={plants} />
            </div>
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center mt-40">
          <SignUp></SignUp>
        </div>
      )}
    </>
  )
}

export default page