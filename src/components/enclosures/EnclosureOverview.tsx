import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  PlusCircle,
  AlertCircle,
  Info,
  Edit,
  Trash2,
  ArrowRightLeft,
  Users,
  MapPin,
  Search,
  Filter,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Enclosure {
  id: string;
  name: string;
  type: "reproduction" | "gestation" | "nursery" | "fattening";
  capacity: number;
  currentOccupancy: number;
  animalIds: string[];
}

interface Animal {
  id: string;
  name: string;
  sex: "male" | "female";
  birthDate: Date;
  weight: number;
  enclosureId?: string;
  enclosureName?: string;
  status:
    | "healthy"
    | "sick"
    | "pregnant"
    | "deceased"
    | "quarantine"
    | "treatment";
  lastHealthCheck?: Date;
  vaccinationStatus: "up-to-date" | "overdue" | "partial" | "none";
}

const EnclosureOverview = () => {
  const [enclosures, setEnclosures] = useState<Enclosure[]>([
    {
      id: "1",
      name: "Reproduction Pen 1",
      type: "reproduction",
      capacity: 10,
      currentOccupancy: 5,
      animalIds: ["PORC-001", "PORC-003", "PORC-006", "PORC-007", "PORC-008"],
    },
    {
      id: "2",
      name: "Gestation Pen 1",
      type: "gestation",
      capacity: 8,
      currentOccupancy: 3,
      animalIds: ["PORC-002", "PORC-004", "PORC-009"],
    },
    {
      id: "3",
      name: "Nursery Pen 1",
      type: "nursery",
      capacity: 15,
      currentOccupancy: 2,
      animalIds: ["PORC-005", "PORC-010"],
    },
    {
      id: "4",
      name: "Fattening Pen 1",
      type: "fattening",
      capacity: 20,
      currentOccupancy: 0,
      animalIds: [],
    },
  ]);

  const [animals, setAnimals] = useState<Animal[]>([
    {
      id: "PORC-001",
      name: "Hercules",
      sex: "male",
      birthDate: new Date("2022-01-15"),
      weight: 120,
      enclosureId: "1",
      enclosureName: "Reproduction Pen 1",
      status: "healthy",
      lastHealthCheck: new Date("2023-06-01"),
      vaccinationStatus: "up-to-date",
    },
    {
      id: "PORC-002",
      name: "Athena",
      sex: "female",
      birthDate: new Date("2022-02-20"),
      weight: 110,
      enclosureId: "2",
      enclosureName: "Gestation Pen 1",
      status: "pregnant",
      lastHealthCheck: new Date("2023-05-20"),
      vaccinationStatus: "up-to-date",
    },
    {
      id: "PORC-003",
      name: "Zeus",
      sex: "male",
      birthDate: new Date("2022-03-10"),
      weight: 125,
      enclosureId: "1",
      enclosureName: "Reproduction Pen 1",
      status: "healthy",
      lastHealthCheck: new Date("2023-05-15"),
      vaccinationStatus: "up-to-date",
    },
    {
      id: "PORC-004",
      name: "Hera",
      sex: "female",
      birthDate: new Date("2022-04-05"),
      weight: 105,
      enclosureId: "2",
      enclosureName: "Gestation Pen 1",
      status: "healthy",
      lastHealthCheck: new Date("2023-04-20"),
      vaccinationStatus: "overdue",
    },
    {
      id: "PORC-005",
      name: "Apollo",
      sex: "male",
      birthDate: new Date("2022-05-12"),
      weight: 115,
      enclosureId: "3",
      enclosureName: "Nursery Pen 1",
      status: "treatment",
      lastHealthCheck: new Date("2023-06-01"),
      vaccinationStatus: "up-to-date",
    },
    {
      id: "PORC-006",
      name: "Artemis",
      sex: "female",
      birthDate: new Date("2022-06-18"),
      weight: 98,
      enclosureId: "1",
      enclosureName: "Reproduction Pen 1",
      status: "healthy",
      lastHealthCheck: new Date("2023-05-25"),
      vaccinationStatus: "up-to-date",
    },
    {
      id: "PORC-007",
      name: "Poseidon",
      sex: "male",
      birthDate: new Date("2022-07-22"),
      weight: 118,
      enclosureId: "1",
      enclosureName: "Reproduction Pen 1",
      status: "healthy",
      lastHealthCheck: new Date("2023-06-10"),
      vaccinationStatus: "up-to-date",
    },
    {
      id: "PORC-008",
      name: "Demeter",
      sex: "female",
      birthDate: new Date("2022-08-14"),
      weight: 102,
      enclosureId: "1",
      enclosureName: "Reproduction Pen 1",
      status: "healthy",
      lastHealthCheck: new Date("2023-05-30"),
      vaccinationStatus: "up-to-date",
    },
    {
      id: "PORC-009",
      name: "Persephone",
      sex: "female",
      birthDate: new Date("2022-09-03"),
      weight: 95,
      enclosureId: "2",
      enclosureName: "Gestation Pen 1",
      status: "pregnant",
      lastHealthCheck: new Date("2023-06-05"),
      vaccinationStatus: "up-to-date",
    },
    {
      id: "PORC-010",
      name: "Dionysus",
      sex: "male",
      birthDate: new Date("2023-01-15"),
      weight: 45,
      enclosureId: "3",
      enclosureName: "Nursery Pen 1",
      status: "healthy",
      lastHealthCheck: new Date("2023-06-08"),
      vaccinationStatus: "partial",
    },
  ]);
  const [newEnclosure, setNewEnclosure] = useState<Partial<Enclosure>>({
    name: "",
    type: "reproduction",
    capacity: 10,
  });
  const [selectedEnclosure, setSelectedEnclosure] = useState<Enclosure | null>(
    null,
  );
  const [isNewEnclosureDialogOpen, setIsNewEnclosureDialogOpen] =
    useState(false);
  const [isEnclosureDetailsDialogOpen, setIsEnclosureDetailsDialogOpen] =
    useState(false);
  const [isEditEnclosureDialogOpen, setIsEditEnclosureDialogOpen] =
    useState(false);
  const [isMoveAnimalDialogOpen, setIsMoveAnimalDialogOpen] = useState(false);
  const [selectedAnimalForMove, setSelectedAnimalForMove] =
    useState<Animal | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const handleCreateEnclosure = () => {
    if (newEnclosure.name && newEnclosure.type && newEnclosure.capacity) {
      const enclosure: Enclosure = {
        id: `${enclosures.length + 1}`,
        name: newEnclosure.name,
        type: newEnclosure.type as
          | "reproduction"
          | "gestation"
          | "nursery"
          | "fattening",
        capacity: newEnclosure.capacity,
        currentOccupancy: 0,
        animalIds: [],
      };
      setEnclosures([...enclosures, enclosure]);
      setNewEnclosure({ name: "", type: "reproduction", capacity: 10 });
      setIsNewEnclosureDialogOpen(false);
    }
  };

  const handleEditEnclosure = (enclosure: Enclosure) => {
    setSelectedEnclosure(enclosure);
    setNewEnclosure({
      name: enclosure.name,
      type: enclosure.type,
      capacity: enclosure.capacity,
    });
    setIsEditEnclosureDialogOpen(true);
  };

  const handleUpdateEnclosure = () => {
    if (
      selectedEnclosure &&
      newEnclosure.name &&
      newEnclosure.type &&
      newEnclosure.capacity
    ) {
      const updatedEnclosures = enclosures.map((enc) =>
        enc.id === selectedEnclosure.id
          ? {
              ...enc,
              name: newEnclosure.name!,
              type: newEnclosure.type as
                | "reproduction"
                | "gestation"
                | "nursery"
                | "fattening",
              capacity: newEnclosure.capacity!,
            }
          : enc,
      );
      setEnclosures(updatedEnclosures);
      setNewEnclosure({ name: "", type: "reproduction", capacity: 10 });
      setIsEditEnclosureDialogOpen(false);
      setSelectedEnclosure(null);
    }
  };

  const handleDeleteEnclosure = (enclosureId: string) => {
    const enclosure = enclosures.find((enc) => enc.id === enclosureId);
    if (enclosure && enclosure.currentOccupancy === 0) {
      setEnclosures(enclosures.filter((enc) => enc.id !== enclosureId));
    } else {
      alert(
        "Cannot delete enclosure with animals. Please move all animals first.",
      );
    }
  };

  const handleMoveAnimal = (animal: Animal) => {
    setSelectedAnimalForMove(animal);
    setIsMoveAnimalDialogOpen(true);
  };

  const handleConfirmMoveAnimal = (targetEnclosureId: string) => {
    if (!selectedAnimalForMove) return;

    const targetEnclosure = enclosures.find(
      (enc) => enc.id === targetEnclosureId,
    );
    const sourceEnclosure = enclosures.find(
      (enc) => enc.id === selectedAnimalForMove.enclosureId,
    );

    if (!targetEnclosure || !sourceEnclosure) return;

    if (targetEnclosure.currentOccupancy >= targetEnclosure.capacity) {
      alert("Target enclosure is at maximum capacity.");
      return;
    }

    // Update enclosures
    const updatedEnclosures = enclosures.map((enc) => {
      if (enc.id === sourceEnclosure.id) {
        return {
          ...enc,
          currentOccupancy: enc.currentOccupancy - 1,
          animalIds: enc.animalIds.filter(
            (id) => id !== selectedAnimalForMove.id,
          ),
        };
      }
      if (enc.id === targetEnclosure.id) {
        return {
          ...enc,
          currentOccupancy: enc.currentOccupancy + 1,
          animalIds: [...enc.animalIds, selectedAnimalForMove.id],
        };
      }
      return enc;
    });

    // Update animals
    const updatedAnimals = animals.map((animal) =>
      animal.id === selectedAnimalForMove.id
        ? {
            ...animal,
            enclosureId: targetEnclosureId,
            enclosureName: targetEnclosure.name,
          }
        : animal,
    );

    setEnclosures(updatedEnclosures);
    setAnimals(updatedAnimals);
    setIsMoveAnimalDialogOpen(false);
    setSelectedAnimalForMove(null);
  };

  const handleViewEnclosureDetails = (enclosure: Enclosure) => {
    setSelectedEnclosure(enclosure);
    setIsEnclosureDetailsDialogOpen(true);
  };

  const getEnclosureTypeColor = (type: string) => {
    switch (type) {
      case "reproduction":
        return "bg-blue-100 text-blue-800";
      case "gestation":
        return "bg-purple-100 text-purple-800";
      case "nursery":
        return "bg-green-100 text-green-800";
      case "fattening":
        return "bg-amber-100 text-amber-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getOccupancyColor = (occupancy: number, capacity: number) => {
    const percentage = (occupancy / capacity) * 100;
    if (percentage < 50) return "bg-green-500";
    if (percentage < 80) return "bg-amber-500";
    return "bg-red-500";
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "healthy":
        return (
          <Badge className="bg-green-500 text-white text-xs">Healthy</Badge>
        );
      case "sick":
        return <Badge className="bg-red-500 text-white text-xs">Sick</Badge>;
      case "treatment":
        return (
          <Badge className="bg-orange-500 text-white text-xs">Treatment</Badge>
        );
      case "quarantine":
        return (
          <Badge className="bg-yellow-500 text-white text-xs">Quarantine</Badge>
        );
      case "pregnant":
        return (
          <Badge className="bg-blue-500 text-white text-xs">Pregnant</Badge>
        );
      case "deceased":
        return (
          <Badge className="bg-gray-500 text-white text-xs">Deceased</Badge>
        );
      default:
        return <Badge className="text-xs">Unknown</Badge>;
    }
  };

  const getVaccinationBadge = (status: string) => {
    switch (status) {
      case "up-to-date":
        return (
          <Badge className="bg-green-500 text-white text-xs">Up to date</Badge>
        );
      case "overdue":
        return <Badge className="bg-red-500 text-white text-xs">Overdue</Badge>;
      case "partial":
        return (
          <Badge className="bg-yellow-500 text-white text-xs">Partial</Badge>
        );
      case "none":
        return <Badge className="bg-gray-500 text-white text-xs">None</Badge>;
      default:
        return <Badge className="text-xs">Unknown</Badge>;
    }
  };

  const calculateAge = (birthDate: Date): string => {
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - birthDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(diffDays / 30);
    const days = diffDays % 30;
    return `${months}m ${days}d`;
  };

  const filteredEnclosures = enclosures.filter((enclosure) => {
    const matchesSearch = enclosure.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || enclosure.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getAnimalsInEnclosure = (enclosureId: string) => {
    return animals.filter((animal) => animal.enclosureId === enclosureId);
  };

  const getUnassignedAnimals = () => {
    return animals.filter((animal) => !animal.enclosureId);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold">Enclosure Management</h2>
          <p className="text-gray-500">
            Manage your farm enclosures and animal placement
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <Users size={16} />
                Unassigned Animals
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[540px]">
              <SheetHeader>
                <SheetTitle>Unassigned Animals</SheetTitle>
                <SheetDescription>
                  Animals that are not currently assigned to any enclosure
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6">
                {getUnassignedAnimals().length > 0 ? (
                  <div className="space-y-2">
                    {getUnassignedAnimals().map((animal) => (
                      <div
                        key={animal.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                            {animal.sex === "male" ? "♂️" : "♀️"}
                          </div>
                          <div>
                            <p className="font-medium">{animal.name}</p>
                            <p className="text-sm text-gray-500">{animal.id}</p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handleMoveAnimal(animal)}
                        >
                          Assign
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">
                      All animals are assigned to enclosures
                    </p>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
          <Dialog
            open={isNewEnclosureDialogOpen}
            onOpenChange={setIsNewEnclosureDialogOpen}
          >
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <PlusCircle size={16} />
                Add Enclosure
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Enclosure</DialogTitle>
                <DialogDescription>
                  Add a new enclosure to your farm. Set the name, type, and
                  capacity.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={newEnclosure.name}
                    onChange={(e) =>
                      setNewEnclosure({ ...newEnclosure, name: e.target.value })
                    }
                    className="col-span-3"
                    placeholder="Reproduction Pen 2"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="type" className="text-right">
                    Type
                  </Label>
                  <Select
                    value={newEnclosure.type}
                    onValueChange={(value) =>
                      setNewEnclosure({ ...newEnclosure, type: value as any })
                    }
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select enclosure type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reproduction">Reproduction</SelectItem>
                      <SelectItem value="gestation">Gestation</SelectItem>
                      <SelectItem value="nursery">Nursery</SelectItem>
                      <SelectItem value="fattening">Fattening</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="capacity" className="text-right">
                    Capacity
                  </Label>
                  <Input
                    id="capacity"
                    type="number"
                    value={newEnclosure.capacity}
                    onChange={(e) =>
                      setNewEnclosure({
                        ...newEnclosure,
                        capacity: parseInt(e.target.value),
                      })
                    }
                    className="col-span-3"
                    min={1}
                    max={30}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsNewEnclosureDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={handleCreateEnclosure}>
                  Create Enclosure
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search enclosures..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="reproduction">Reproduction</SelectItem>
              <SelectItem value="gestation">Gestation</SelectItem>
              <SelectItem value="nursery">Nursery</SelectItem>
              <SelectItem value="fattening">Fattening</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEnclosures.map((enclosure) => (
          <Card
            key={enclosure.id}
            className="overflow-hidden border-t-4"
            style={{
              borderTopColor:
                enclosure.type === "reproduction"
                  ? "#3B82F6"
                  : enclosure.type === "gestation"
                    ? "#8B5CF6"
                    : enclosure.type === "nursery"
                      ? "#10B981"
                      : "#F59E0B",
            }}
          >
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{enclosure.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1 mt-1">
                    <Badge
                      className={getEnclosureTypeColor(enclosure.type)}
                      variant="outline"
                    >
                      {enclosure.type.charAt(0).toUpperCase() +
                        enclosure.type.slice(1)}
                    </Badge>
                    <span className="text-sm text-gray-500 ml-2">
                      {enclosure.currentOccupancy} / {enclosure.capacity}{" "}
                      animals
                    </span>
                  </CardDescription>
                </div>
                <div className="flex gap-1">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => handleViewEnclosureDetails(enclosure)}
                        >
                          <Info size={16} />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>View details</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => handleEditEnclosure(enclosure)}
                        >
                          <Edit size={16} />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Edit enclosure</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                          onClick={() => handleDeleteEnclosure(enclosure.id)}
                          disabled={enclosure.currentOccupancy > 0}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>
                          {enclosure.currentOccupancy > 0
                            ? "Cannot delete - has animals"
                            : "Delete enclosure"}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Occupancy</span>
                    <span
                      className={
                        enclosure.currentOccupancy >= enclosure.capacity
                          ? "text-red-500 font-medium"
                          : ""
                      }
                    >
                      {Math.round(
                        (enclosure.currentOccupancy / enclosure.capacity) * 100,
                      )}
                      %
                    </span>
                  </div>
                  <Progress
                    value={
                      (enclosure.currentOccupancy / enclosure.capacity) * 100
                    }
                    className="h-2"
                  />
                </div>

                {enclosure.currentOccupancy >= enclosure.capacity && (
                  <div className="flex items-center gap-2 text-sm text-red-500 mt-2">
                    <AlertCircle size={16} />
                    <span>Enclosure at maximum capacity</span>
                  </div>
                )}

                <div className="flex justify-between items-center mt-4">
                  <div className="text-xs text-gray-500">
                    {enclosure.currentOccupancy > 0
                      ? `${enclosure.animalIds.length} animals`
                      : "Empty"}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewEnclosureDetails(enclosure)}
                  >
                    <Users size={14} className="mr-1" />
                    Manage
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Enclosure Details Dialog */}
      <Dialog
        open={isEnclosureDetailsDialogOpen}
        onOpenChange={setIsEnclosureDetailsDialogOpen}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedEnclosure?.name}</DialogTitle>
            <DialogDescription>
              {selectedEnclosure?.type.charAt(0).toUpperCase() +
                selectedEnclosure?.type.slice(1)}{" "}
              enclosure with capacity for {selectedEnclosure?.capacity} animals
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Animals in this enclosure</h3>
              <Badge variant="outline">
                {selectedEnclosure?.currentOccupancy} /{" "}
                {selectedEnclosure?.capacity}
              </Badge>
            </div>

            <div className="border rounded-md max-h-96 overflow-hidden">
              {selectedEnclosure?.currentOccupancy === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Users className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                  <p>No animals in this enclosure</p>
                </div>
              ) : (
                <div className="overflow-y-auto max-h-96">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Animal</TableHead>
                        <TableHead>Sex</TableHead>
                        <TableHead>Age</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getAnimalsInEnclosure(selectedEnclosure?.id || "").map(
                        (animal) => (
                          <TableRow key={animal.id}>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                                  {animal.sex === "male" ? "♂️" : "♀️"}
                                </div>
                                <div>
                                  <p className="font-medium">{animal.name}</p>
                                  <p className="text-xs text-gray-500">
                                    {animal.id}
                                  </p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">
                                {animal.sex}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm">
                              {calculateAge(animal.birthDate)}
                            </TableCell>
                            <TableCell>
                              {getStatusBadge(animal.status)}
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleMoveAnimal(animal)}
                                      >
                                        <ArrowRightLeft size={14} />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>Move animal</p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              </div>
                            </TableCell>
                          </TableRow>
                        ),
                      )}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center pt-4 border-t">
              <div className="text-sm text-gray-600">
                Capacity: {selectedEnclosure?.currentOccupancy} /{" "}
                {selectedEnclosure?.capacity}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsEnclosureDetailsDialogOpen(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Enclosure Dialog */}
      <Dialog
        open={isEditEnclosureDialogOpen}
        onOpenChange={setIsEditEnclosureDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Enclosure</DialogTitle>
            <DialogDescription>Update the enclosure details.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-name" className="text-right">
                Name
              </Label>
              <Input
                id="edit-name"
                value={newEnclosure.name}
                onChange={(e) =>
                  setNewEnclosure({ ...newEnclosure, name: e.target.value })
                }
                className="col-span-3"
                placeholder="Enclosure name"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-type" className="text-right">
                Type
              </Label>
              <Select
                value={newEnclosure.type}
                onValueChange={(value) =>
                  setNewEnclosure({ ...newEnclosure, type: value as any })
                }
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select enclosure type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="reproduction">Reproduction</SelectItem>
                  <SelectItem value="gestation">Gestation</SelectItem>
                  <SelectItem value="nursery">Nursery</SelectItem>
                  <SelectItem value="fattening">Fattening</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-capacity" className="text-right">
                Capacity
              </Label>
              <Input
                id="edit-capacity"
                type="number"
                value={newEnclosure.capacity}
                onChange={(e) =>
                  setNewEnclosure({
                    ...newEnclosure,
                    capacity: parseInt(e.target.value),
                  })
                }
                className="col-span-3"
                min={1}
                max={50}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsEditEnclosureDialogOpen(false);
                setNewEnclosure({
                  name: "",
                  type: "reproduction",
                  capacity: 10,
                });
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleUpdateEnclosure}>Update Enclosure</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Move Animal Dialog */}
      <Dialog
        open={isMoveAnimalDialogOpen}
        onOpenChange={setIsMoveAnimalDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Move Animal</DialogTitle>
            <DialogDescription>
              Select a new enclosure for {selectedAnimalForMove?.name} (
              {selectedAnimalForMove?.id})
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="target-enclosure" className="text-sm font-medium">
              Target Enclosure
            </Label>
            <Select onValueChange={handleConfirmMoveAnimal}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select target enclosure" />
              </SelectTrigger>
              <SelectContent>
                {enclosures
                  .filter(
                    (enc) =>
                      enc.id !== selectedAnimalForMove?.enclosureId &&
                      enc.currentOccupancy < enc.capacity,
                  )
                  .map((enclosure) => (
                    <SelectItem key={enclosure.id} value={enclosure.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{enclosure.name}</span>
                        <span className="text-xs text-gray-500 ml-2">
                          ({enclosure.currentOccupancy}/{enclosure.capacity})
                        </span>
                      </div>
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
            {enclosures.filter(
              (enc) =>
                enc.id !== selectedAnimalForMove?.enclosureId &&
                enc.currentOccupancy < enc.capacity,
            ).length === 0 && (
              <p className="text-sm text-gray-500 mt-2">
                No available enclosures with capacity.
              </p>
            )}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsMoveAnimalDialogOpen(false);
                setSelectedAnimalForMove(null);
              }}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EnclosureOverview;
