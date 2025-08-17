"use server";

import { prisma } from "@/lib/prisma";
import { getUserId } from "./user.action";
import { revalidatePath } from "next/cache";
import { use } from "react";
import { Prisma } from "@/generated/prisma";

export async function getPlants(searchTerm?: string) {
  try {
    const currentUserId = await getUserId();

    const whereClause: any = {
      userId: currentUserId,
    };
    if (searchTerm) {
      whereClause.name = {
        contains: searchTerm,
        mode: "insensitive",
      };
    }

    const userPlants = await prisma.plants.findMany({
      //1:04:28 plant
      where: whereClause,
    });
    revalidatePath("/");
    return { success: true, userPlants };
  } catch (error) {
    console.error("Error fetching plants:", error);
    throw new Error("Failed to fetch plants"); // Ou return [] selon ton besoin
  }
}

export async function getPlantByID(id: string) {
  return await prisma.plants.findUnique({
    where: { id },
  });
}

export async function createPlant(data: Prisma.PlantsCreateInput) {
  console.log("Creating plant ");
  console.log(data);
  try {
    const currentUserId = await getUserId();
    if (!currentUserId) return;

    const newPlant = await prisma.plants.create({
      data: {
        ...data,
        userId: currentUserId,
      },
    });
    revalidatePath("/plants");
    return newPlant;
  } catch (error) {
    console.error("Error getting user ID:", error);
    throw error;
  }
}

export async function editPlant(
  id: string,
  data: Prisma.PlantsUpdateInput
)
{
  try{
    const currentUserId = await getUserId();
    const updatedPlant = await prisma.plants.update({
      where: { id },
      data: {
        ...data,
        userId: currentUserId,
      },
    });
    revalidatePath("/plants");
    return updatedPlant;
  }
  catch (error) {
    console.error("Error updating plant:", error);
    throw new Error("Failed to update plant");
  }

}

export async function deletePlant(
  id: string,
)
{
  try{
    const currentUserId = await getUserId();
    if (!currentUserId) return;
    const deletedPlant = await prisma.plants.delete({
      where: { id },

    });
    revalidatePath("/plants");
    return deletedPlant;
  }
  catch (error) {
    console.error("Error deleting plant:", error);
    throw new Error("Failed to delete plant");
  }

}