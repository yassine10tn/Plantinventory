"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Combobox } from "./ui/combo-box";
import { useState } from "react";
import { getPlants } from "@/actions/plant.action";
import { useRouter } from "next/navigation";
import CreateDialog from "./CreateDialog";
import EditDialog from "./EditDialog";
import DeleteDialog from "./DeleteDialog";

type Plants = Awaited<ReturnType<typeof getPlants>>;
interface InventoryTableProps {
  plants: Plants;
}

export default function InventoryTable({ plants }: InventoryTableProps) {
  const router = useRouter();
  const [selectCategory, setSelectCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPlants = plants?.userPlants?.filter(
    (plant) =>
      plant.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectCategory === "" || plant.category === selectCategory)
  );

  if (!plants) { }
  return (
    <div className=" w-full ">
      <div className="flex items-center gap-2 py-4">
        <div className="relative w-2/5 max-w---sm">
          <Input
            placeholder="Filter plants..."
            className="pl-10 "
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute h-4 w-4 left-3 top-1/2 transform -translate-y-1/2" />
        </div>
        <Combobox
          value={selectCategory}
          onChange={(val) => {
            setSelectCategory(val);
          }}
        />
        <CreateDialog></CreateDialog>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Plant ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredPlants?.map((plant) => {
            const slugifiedName = plant.name.toLowerCase().replace(/\s+/g, '-');
            const slug = `${plant.id}--${slugifiedName}`;
            const plantUrl = `/plants/${slug}`;
            return (

              <TableRow key={plant.id} onClick={() => router.push(plantUrl)} className="cursor-pointer">
                <TableCell className="font-medium">{plant.id}</TableCell>
                <TableCell>{plant.name}</TableCell>
                <TableCell>{plant.category}</TableCell>
                <TableCell>{plant.price}</TableCell>
                <TableCell >{plant.stock}</TableCell>

                <TableCell>
                  <div className="flex justify-end space-x-4" onClick={(e) => e.stopPropagation()}>
                    <EditDialog plant={plant}></EditDialog>
                    <DeleteDialog plant={plant}></DeleteDialog>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  );
}
