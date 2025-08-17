import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getPlantByID } from "@/actions/plant.action";

type Plant = Awaited<ReturnType<typeof getPlantByID>>;
interface PlantCardProps {
  plant: Plant ;
}
export default function PlantCard({plant}: PlantCardProps) {
if (!plant) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Plant data is not available.</p>
      </div>
    );
  }

  return (

    
    <Card className="max-w">
      <div className="flex flex-row">
        <div className="basis-2/4">
          <CardHeader>
            {plant.imageUrl && (
              <div className="rounded-lg overflow-hidden">
                <img
                  src={plant.imageUrl}
                  alt="Plant Image"
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
          </CardHeader>
        </div>
        <div className="basis-2/4 flex flex-col justify-between">
          <CardContent className="mt-8 space-y-3 ">
            <CardTitle className="text-5xl font-bold">{plant.name}</CardTitle>
            <CardTitle className="text-5xl font-bold">{plant.price}</CardTitle>
            <Badge className="bg-sky-600 hover:bg-sky-700">{plant.category}</Badge>
            <CardDescription>Stock : {plant.stock}</CardDescription>
            <CardDescription  >
              {plant.description}
            </CardDescription>
          </CardContent>
        </div>
      </div>
    </Card>
  );
}