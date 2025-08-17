// app/plants/[slugID]/page.tsx
import React from 'react'
import PlantCard from './PlantCard'
import { getPlantByID } from '@/actions/plant.action';
import { stackServerApp } from '@/stack';
import { SignIn } from '@stackframe/stack';


export async function generateMetadata({
  params,  
}:{
  params : { slug : string};
}) {
  const [id] = params.slug.split("--")
  const plant = await getPlantByID(id)
  return{
    title : plant ? plant.name : "Plant details",
    description : plant ? plant.description : "Plant details description"
  }
}

async function page({ params }: { params: { slug: string } }) {
  const user = await stackServerApp.getUser();
  const [id] = params.slug.split("--");
  console.log("Extracted ID:", id); // Add this
  const plant = await getPlantByID(id);
  console.log("Plant data:", plant); 

  if(!user){
    return <SignIn></SignIn>
  }
  return (
    <div className="mt-7 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:gird-cols-10 gap-6" >
      <div className='lg:col-span-full'>
        <PlantCard plant={plant} />
      </div>
    </div>
  )
}

export default page