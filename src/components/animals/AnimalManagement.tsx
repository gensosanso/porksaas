import React, { useState } from "react";
import {
  Search,
  Plus,
  Filter,
  QrCode,
  Edit,
  Trash2,
  Eye,
  History,
  MapPin,
  Calendar,
  Activity,
  Heart,
  AlertTriangle,
  Stethoscope,
  Pill,
  Thermometer,
  FileText,
  Shield,
  Skull,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface HealthRecord {
  id: string;
  date: Date;
  type:
    | "vaccination"
    | "treatment"
    | "checkup"
    | "illness"
    | "injury"
    | "death";
  description: string;
  veterinarian: string;
  medication?: string;
  dosage?: string;
  temperature?: number;
  weight?: number;
  notes?: string;
  nextCheckupDate?: Date;
  severity?: "low" | "medium" | "high" | "critical";
}

interface MortalityRecord {
  id: string;
  deathDate: Date;
  cause: string;
  veterinarian: string;
  postMortemFindings?: string;
  preventiveMeasures?: string;
  reportedToAuthorities: boolean;
  notes?: string;
}

interface TraceabilityEvent {
  id: string;
  timestamp: Date;
  type:
    | "movement"
    | "health"
    | "breeding"
    | "weight"
    | "status_change"
    | "birth"
    | "vaccination"
    | "death";
  description: string;
  location?: string;
  previousLocation?: string;
  performedBy: string;
  notes?: string;
  relatedAnimalId?: string;
}

interface Animal {
  id: string;
  name: string;
  sex: "male" | "female";
  birthDate: Date;
  weight: number;
  enclosureId?: string;
  enclosureName?: string;
  fatherId?: string;
  motherId?: string;
  status:
    | "healthy"
    | "sick"
    | "pregnant"
    | "deceased"
    | "quarantine"
    | "treatment";
  lastBreedingDate?: Date;
  pregnancyDate?: Date;
  geneticScore?: number;
  traceabilityEvents: TraceabilityEvent[];
  healthRecords: HealthRecord[];
  mortalityRecord?: MortalityRecord;
  qrCode?: string;
  microchipId?: string;
  earTagNumber?: string;
  lastHealthCheck?: Date;
  currentTreatment?: string;
  vaccinationStatus: "up-to-date" | "overdue" | "partial" | "none";
  healthScore?: number;
}

const calculateAge = (birthDate: Date): string => {
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - birthDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const months = Math.floor(diffDays / 30);
  const days = diffDays % 30;
  return `${months} months, ${days} days`;
};

const mockAnimals: Animal[] = [
  {
    id: "PORC-001",
    name: "Hercules",
    sex: "male",
    birthDate: new Date("2022-01-15"),
    weight: 120,
    enclosureId: "ENC-001",
    enclosureName: "Breeding Pen 1",
    status: "healthy",
    geneticScore: 0.85,
    qrCode: "QR-PORC-001",
    microchipId: "MC-001-2022",
    earTagNumber: "ET-001",
    lastHealthCheck: new Date("2023-06-01"),
    vaccinationStatus: "up-to-date",
    healthScore: 0.92,
    healthRecords: [
      {
        id: "HR-001",
        date: new Date("2023-01-10"),
        type: "vaccination",
        description: "Annual vaccination",
        veterinarian: "Dr. Smith",
        medication: "Swine flu vaccine",
        notes: "No adverse reactions",
        nextCheckupDate: new Date("2024-01-10"),
        severity: "low",
      },
      {
        id: "HR-002",
        date: new Date("2023-06-01"),
        type: "checkup",
        description: "Routine health check",
        veterinarian: "Dr. Smith",
        temperature: 38.5,
        weight: 120,
        notes: "Excellent health condition",
        severity: "low",
      },
    ],
    traceabilityEvents: [
      {
        id: "TR-001",
        timestamp: new Date("2022-01-15"),
        type: "birth",
        description: "Animal born",
        location: "Maternity Pen",
        performedBy: "Dr. Smith",
        notes: "Healthy birth, normal weight",
      },
      {
        id: "TR-002",
        timestamp: new Date("2022-02-01"),
        type: "movement",
        description: "Moved to nursery",
        location: "Nursery 1",
        previousLocation: "Maternity Pen",
        performedBy: "John Doe",
      },
      {
        id: "TR-003",
        timestamp: new Date("2022-06-15"),
        type: "movement",
        description: "Moved to breeding pen",
        location: "Breeding Pen 1",
        previousLocation: "Nursery 1",
        performedBy: "Jane Smith",
      },
      {
        id: "TR-004",
        timestamp: new Date("2023-01-10"),
        type: "vaccination",
        description: "Annual vaccination",
        location: "Breeding Pen 1",
        performedBy: "Dr. Smith",
        notes: "Swine flu vaccine administered",
      },
    ],
  },
  {
    id: "PORC-002",
    name: "Athena",
    sex: "female",
    birthDate: new Date("2022-02-20"),
    weight: 110,
    enclosureId: "ENC-002",
    enclosureName: "Breeding Pen 2",
    status: "pregnant",
    pregnancyDate: new Date("2023-05-01"),
    geneticScore: 0.78,
    qrCode: "QR-PORC-002",
    microchipId: "MC-002-2022",
    earTagNumber: "ET-002",
    lastHealthCheck: new Date("2023-05-20"),
    vaccinationStatus: "up-to-date",
    healthScore: 0.88,
    healthRecords: [
      {
        id: "HR-003",
        date: new Date("2023-02-15"),
        type: "vaccination",
        description: "Pregnancy vaccination",
        veterinarian: "Dr. Smith",
        medication: "Pregnancy booster",
        notes: "Safe for pregnant sows",
        severity: "low",
      },
      {
        id: "HR-004",
        date: new Date("2023-05-20"),
        type: "checkup",
        description: "Pregnancy monitoring",
        veterinarian: "Dr. Smith",
        temperature: 38.2,
        weight: 110,
        notes: "Pregnancy progressing well",
        nextCheckupDate: new Date("2023-08-20"),
        severity: "low",
      },
    ],
    traceabilityEvents: [
      {
        id: "TR-005",
        timestamp: new Date("2022-02-20"),
        type: "birth",
        description: "Animal born",
        location: "Maternity Pen",
        performedBy: "Dr. Smith",
      },
      {
        id: "TR-006",
        timestamp: new Date("2023-05-01"),
        type: "breeding",
        description: "Breeding with PORC-001",
        location: "Breeding Pen 2",
        performedBy: "Jane Smith",
        relatedAnimalId: "PORC-001",
      },
      {
        id: "TR-007",
        timestamp: new Date("2023-05-15"),
        type: "status_change",
        description: "Confirmed pregnancy",
        location: "Breeding Pen 2",
        performedBy: "Dr. Smith",
        notes: "Ultrasound confirmed pregnancy",
      },
    ],
  },
  {
    id: "PORC-003",
    name: "Zeus",
    sex: "male",
    birthDate: new Date("2022-03-10"),
    weight: 125,
    enclosureId: "ENC-001",
    enclosureName: "Breeding Pen 1",
    status: "healthy",
    geneticScore: 0.92,
    qrCode: "QR-PORC-003",
    microchipId: "MC-003-2022",
    earTagNumber: "ET-003",
    lastHealthCheck: new Date("2023-05-15"),
    vaccinationStatus: "up-to-date",
    healthScore: 0.95,
    healthRecords: [
      {
        id: "HR-005",
        date: new Date("2023-01-15"),
        type: "vaccination",
        description: "Annual vaccination",
        veterinarian: "Dr. Smith",
        medication: "Multi-vaccine",
        notes: "Excellent response",
        nextCheckupDate: new Date("2024-01-15"),
        severity: "low",
      },
    ],
    traceabilityEvents: [
      {
        id: "TR-008",
        timestamp: new Date("2022-03-10"),
        type: "birth",
        description: "Animal born",
        location: "Maternity Pen",
        performedBy: "Dr. Smith",
      },
      {
        id: "TR-009",
        timestamp: new Date("2023-03-01"),
        type: "weight",
        description: "Weight check - 125kg",
        location: "Breeding Pen 1",
        performedBy: "John Doe",
        notes: "Healthy weight gain",
      },
    ],
  },
  {
    id: "PORC-004",
    name: "Hera",
    sex: "female",
    birthDate: new Date("2022-04-05"),
    weight: 105,
    enclosureId: "ENC-002",
    enclosureName: "Breeding Pen 2",
    status: "healthy",
    geneticScore: 0.81,
    qrCode: "QR-PORC-004",
    microchipId: "MC-004-2022",
    earTagNumber: "ET-004",
    lastHealthCheck: new Date("2023-04-20"),
    vaccinationStatus: "overdue",
    healthScore: 0.85,
    healthRecords: [
      {
        id: "HR-006",
        date: new Date("2022-12-01"),
        type: "vaccination",
        description: "Initial vaccination",
        veterinarian: "Dr. Smith",
        medication: "Basic vaccine",
        notes: "Due for booster",
        severity: "low",
      },
    ],
    traceabilityEvents: [
      {
        id: "TR-010",
        timestamp: new Date("2022-04-05"),
        type: "birth",
        description: "Animal born",
        location: "Maternity Pen",
        performedBy: "Dr. Smith",
      },
    ],
  },
  {
    id: "PORC-005",
    name: "Apollo",
    sex: "male",
    birthDate: new Date("2022-05-12"),
    weight: 115,
    enclosureId: "ENC-003",
    enclosureName: "Nursery 1",
    status: "treatment",
    geneticScore: 0.75,
    qrCode: "QR-PORC-005",
    microchipId: "MC-005-2022",
    earTagNumber: "ET-005",
    lastHealthCheck: new Date("2023-06-01"),
    currentTreatment: "Antibiotic therapy",
    vaccinationStatus: "up-to-date",
    healthScore: 0.65,
    healthRecords: [
      {
        id: "HR-007",
        date: new Date("2023-06-01"),
        type: "illness",
        description: "Respiratory infection",
        veterinarian: "Dr. Smith",
        medication: "Amoxicillin",
        dosage: "500mg twice daily",
        temperature: 39.5,
        weight: 115,
        notes: "Started antibiotic treatment, monitoring closely",
        nextCheckupDate: new Date("2023-06-15"),
        severity: "medium",
      },
    ],
    traceabilityEvents: [
      {
        id: "TR-011",
        timestamp: new Date("2022-05-12"),
        type: "birth",
        description: "Animal born",
        location: "Maternity Pen",
        performedBy: "Dr. Smith",
      },
      {
        id: "TR-012",
        timestamp: new Date("2023-06-01"),
        type: "health",
        description: "Diagnosed with respiratory infection",
        location: "Nursery 1",
        performedBy: "Dr. Smith",
        notes: "Started antibiotic treatment",
      },
    ],
  },
];

const AnimalManagement = () => {
  const [animals, setAnimals] = useState<Animal[]>(mockAnimals);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isTraceabilityDialogOpen, setIsTraceabilityDialogOpen] =
    useState(false);
  const [isHealthDialogOpen, setIsHealthDialogOpen] = useState(false);
  const [isMortalityDialogOpen, setIsMortalityDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const filteredAnimals = animals.filter((animal) => {
    const matchesSearch =
      animal.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      animal.name.toLowerCase().includes(searchTerm.toLowerCase());

    if (activeTab === "all") return matchesSearch;
    if (activeTab === "male") return matchesSearch && animal.sex === "male";
    if (activeTab === "female") return matchesSearch && animal.sex === "female";
    if (activeTab === "pregnant")
      return matchesSearch && animal.status === "pregnant";
    if (activeTab === "sick")
      return (
        matchesSearch &&
        (animal.status === "sick" ||
          animal.status === "treatment" ||
          animal.status === "quarantine")
      );

    return matchesSearch;
  });

  const handleViewAnimal = (animal: Animal) => {
    setSelectedAnimal(animal);
    setIsViewDialogOpen(true);
  };

  const handleEditAnimal = (animal: Animal) => {
    setSelectedAnimal(animal);
    setIsEditDialogOpen(true);
  };

  const handleDeleteAnimal = (animal: Animal) => {
    setSelectedAnimal(animal);
    setIsDeleteDialogOpen(true);
  };

  const handleViewTraceability = (animal: Animal) => {
    setSelectedAnimal(animal);
    setIsTraceabilityDialogOpen(true);
  };

  const handleViewHealth = (animal: Animal) => {
    setSelectedAnimal(animal);
    setIsHealthDialogOpen(true);
  };

  const handleRecordMortality = (animal: Animal) => {
    setSelectedAnimal(animal);
    setIsMortalityDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedAnimal) {
      setAnimals(animals.filter((a) => a.id !== selectedAnimal.id));
      setIsDeleteDialogOpen(false);
      setSelectedAnimal(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "healthy":
        return <Badge className="bg-green-500">Healthy</Badge>;
      case "sick":
        return <Badge className="bg-red-500">Sick</Badge>;
      case "treatment":
        return <Badge className="bg-orange-500">Treatment</Badge>;
      case "quarantine":
        return <Badge className="bg-yellow-500">Quarantine</Badge>;
      case "pregnant":
        return <Badge className="bg-blue-500">Pregnant</Badge>;
      case "deceased":
        return <Badge className="bg-gray-500">Deceased</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const getVaccinationBadge = (status: string) => {
    switch (status) {
      case "up-to-date":
        return <Badge className="bg-green-500 text-xs">Up to date</Badge>;
      case "overdue":
        return <Badge className="bg-red-500 text-xs">Overdue</Badge>;
      case "partial":
        return <Badge className="bg-yellow-500 text-xs">Partial</Badge>;
      case "none":
        return <Badge className="bg-gray-500 text-xs">None</Badge>;
      default:
        return <Badge className="text-xs">Unknown</Badge>;
    }
  };

  const getHealthScore = (score?: number) => {
    if (!score) return "N/A";
    if (score >= 0.9)
      return (
        <span className="text-green-600 font-semibold">
          {(score * 100).toFixed(0)}%
        </span>
      );
    if (score >= 0.7)
      return (
        <span className="text-yellow-600 font-semibold">
          {(score * 100).toFixed(0)}%
        </span>
      );
    return (
      <span className="text-red-600 font-semibold">
        {(score * 100).toFixed(0)}%
      </span>
    );
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Animal Management</h1>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Animal
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by ID or name..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
          <Button variant="outline">
            <QrCode className="mr-2 h-4 w-4" /> Scan QR
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="mb-6" onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-5 w-full max-w-md">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="male">Males</TabsTrigger>
          <TabsTrigger value="female">Females</TabsTrigger>
          <TabsTrigger value="pregnant">Pregnant</TabsTrigger>
          <TabsTrigger value="sick">Sick</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>Animals ({filteredAnimals.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Sex</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Weight (kg)</TableHead>
                  <TableHead>Enclosure</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Health</TableHead>
                  <TableHead>Vaccination</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAnimals.length > 0 ? (
                  filteredAnimals.map((animal) => (
                    <TableRow key={animal.id}>
                      <TableCell>{animal.id}</TableCell>
                      <TableCell>{animal.name}</TableCell>
                      <TableCell>
                        {animal.sex === "male" ? "♂️" : "♀️"}
                      </TableCell>
                      <TableCell>{calculateAge(animal.birthDate)}</TableCell>
                      <TableCell>{animal.weight}</TableCell>
                      <TableCell>{animal.enclosureName || "N/A"}</TableCell>
                      <TableCell>{getStatusBadge(animal.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getHealthScore(animal.healthScore)}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewHealth(animal)}
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {getVaccinationBadge(animal.vaccinationStatus)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewAnimal(animal)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewTraceability(animal)}
                          >
                            <History className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditAnimal(animal)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          {animal.status !== "deceased" && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRecordMortality(animal)}
                            >
                              <Skull className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteAnimal(animal)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-4">
                      No animals found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add Animal Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add New Animal</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Enter animal name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sex">Sex</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select sex" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="birthDate">Birth Date</Label>
              <Input id="birthDate" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input id="weight" type="number" placeholder="Enter weight" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="enclosure">Enclosure</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select enclosure" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ENC-001">Breeding Pen 1</SelectItem>
                  <SelectItem value="ENC-002">Breeding Pen 2</SelectItem>
                  <SelectItem value="ENC-003">Nursery 1</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="healthy">Healthy</SelectItem>
                  <SelectItem value="sick">Sick</SelectItem>
                  <SelectItem value="treatment">Treatment</SelectItem>
                  <SelectItem value="quarantine">Quarantine</SelectItem>
                  <SelectItem value="pregnant">Pregnant</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="father">Father</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select father" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PORC-001">PORC-001 (Hercules)</SelectItem>
                  <SelectItem value="PORC-003">PORC-003 (Zeus)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mother">Mother</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select mother" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PORC-002">PORC-002 (Athena)</SelectItem>
                  <SelectItem value="PORC-004">PORC-004 (Hera)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button>Save Animal</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Animal Dialog */}
      {selectedAnimal && (
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Animal Details</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-center mb-4">
                  <div className="p-4 border rounded-md">
                    <QrCode className="h-32 w-32" />
                    <p className="text-center mt-2">{selectedAnimal.id}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">{selectedAnimal.name}</h3>
                  <p className="text-sm text-gray-500">
                    {selectedAnimal.sex === "male" ? "Male" : "Female"}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-sm font-medium">Age</p>
                    <p className="text-sm">
                      {calculateAge(selectedAnimal.birthDate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Weight</p>
                    <p className="text-sm">{selectedAnimal.weight} kg</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Status</p>
                    <p className="text-sm">
                      {getStatusBadge(selectedAnimal.status)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Enclosure</p>
                    <p className="text-sm">
                      {selectedAnimal.enclosureName || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Genetic Score</p>
                    <p className="text-sm">
                      {selectedAnimal.geneticScore || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">QR Code</p>
                    <p className="text-sm">{selectedAnimal.qrCode || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Microchip ID</p>
                    <p className="text-sm">
                      {selectedAnimal.microchipId || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Ear Tag</p>
                    <p className="text-sm">
                      {selectedAnimal.earTagNumber || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Health Score</p>
                    <p className="text-sm">
                      {getHealthScore(selectedAnimal.healthScore)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Vaccination</p>
                    <p className="text-sm">
                      {getVaccinationBadge(selectedAnimal.vaccinationStatus)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Last Check</p>
                    <p className="text-sm">
                      {selectedAnimal.lastHealthCheck?.toLocaleDateString() ||
                        "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Treatment</p>
                    <p className="text-sm">
                      {selectedAnimal.currentTreatment || "None"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <Tabs defaultValue="health" className="mt-4">
              <TabsList className="grid grid-cols-5 w-full">
                <TabsTrigger value="health">Health Records</TabsTrigger>
                <TabsTrigger value="mortality">Mortality</TabsTrigger>
                <TabsTrigger value="breeding">Breeding History</TabsTrigger>
                <TabsTrigger value="genealogy">Genealogy</TabsTrigger>
                <TabsTrigger value="traceability">Traceability</TabsTrigger>
              </TabsList>
              <TabsContent
                value="health"
                className="p-4 border rounded-md mt-2"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold">Health Records</h4>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-1" /> Add Record
                    </Button>
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {selectedAnimal.healthRecords
                      .sort((a, b) => b.date.getTime() - a.date.getTime())
                      .map((record) => (
                        <div
                          key={record.id}
                          className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border"
                        >
                          <div className="flex-shrink-0 mt-1">
                            {record.type === "vaccination" && (
                              <Shield className="h-4 w-4 text-green-500" />
                            )}
                            {record.type === "treatment" && (
                              <Pill className="h-4 w-4 text-blue-500" />
                            )}
                            {record.type === "checkup" && (
                              <Stethoscope className="h-4 w-4 text-purple-500" />
                            )}
                            {record.type === "illness" && (
                              <AlertTriangle className="h-4 w-4 text-red-500" />
                            )}
                            {record.type === "injury" && (
                              <AlertTriangle className="h-4 w-4 text-orange-500" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h5 className="font-medium">
                                {record.description}
                              </h5>
                              <Badge
                                variant="outline"
                                className={`text-xs ${
                                  record.severity === "critical"
                                    ? "border-red-500 text-red-700"
                                    : record.severity === "high"
                                      ? "border-orange-500 text-orange-700"
                                      : record.severity === "medium"
                                        ? "border-yellow-500 text-yellow-700"
                                        : "border-green-500 text-green-700"
                                }`}
                              >
                                {record.severity || "low"}
                              </Badge>
                            </div>
                            <div className="text-sm text-gray-600 space-y-1">
                              <p>
                                {record.date.toLocaleDateString()} - Dr.{" "}
                                {record.veterinarian}
                              </p>
                              {record.medication && (
                                <p>
                                  <strong>Medication:</strong>{" "}
                                  {record.medication}{" "}
                                  {record.dosage && `(${record.dosage})`}
                                </p>
                              )}
                              {record.temperature && (
                                <p className="flex items-center gap-1">
                                  <Thermometer className="h-3 w-3" />
                                  <strong>Temperature:</strong>{" "}
                                  {record.temperature}°C
                                </p>
                              )}
                              {record.weight && (
                                <p>
                                  <strong>Weight:</strong> {record.weight}kg
                                </p>
                              )}
                              {record.nextCheckupDate && (
                                <p>
                                  <strong>Next checkup:</strong>{" "}
                                  {record.nextCheckupDate.toLocaleDateString()}
                                </p>
                              )}
                              {record.notes && (
                                <p className="text-gray-700 bg-white p-2 rounded text-xs border">
                                  {record.notes}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    {selectedAnimal.healthRecords.length === 0 && (
                      <p className="text-sm text-gray-500 text-center py-4">
                        No health records available.
                      </p>
                    )}
                  </div>
                </div>
              </TabsContent>
              <TabsContent
                value="mortality"
                className="p-4 border rounded-md mt-2"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Skull className="h-4 w-4" />
                      Mortality Information
                    </h4>
                  </div>
                  {selectedAnimal.mortalityRecord ? (
                    <div className="p-4 bg-gray-50 rounded-lg border">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h5 className="font-medium text-red-700">
                            Death Record
                          </h5>
                          <Badge className="bg-red-500">Deceased</Badge>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>
                            <strong>Date of death:</strong>{" "}
                            {selectedAnimal.mortalityRecord.deathDate.toLocaleDateString()}
                          </p>
                          <p>
                            <strong>Cause:</strong>{" "}
                            {selectedAnimal.mortalityRecord.cause}
                          </p>
                          <p>
                            <strong>Veterinarian:</strong> Dr.{" "}
                            {selectedAnimal.mortalityRecord.veterinarian}
                          </p>
                          <p>
                            <strong>Reported to authorities:</strong>{" "}
                            {selectedAnimal.mortalityRecord
                              .reportedToAuthorities
                              ? "Yes"
                              : "No"}
                          </p>
                          {selectedAnimal.mortalityRecord
                            .postMortemFindings && (
                            <div>
                              <p>
                                <strong>Post-mortem findings:</strong>
                              </p>
                              <p className="text-gray-700 bg-white p-2 rounded text-xs border">
                                {
                                  selectedAnimal.mortalityRecord
                                    .postMortemFindings
                                }
                              </p>
                            </div>
                          )}
                          {selectedAnimal.mortalityRecord
                            .preventiveMeasures && (
                            <div>
                              <p>
                                <strong>Preventive measures:</strong>
                              </p>
                              <p className="text-gray-700 bg-white p-2 rounded text-xs border">
                                {
                                  selectedAnimal.mortalityRecord
                                    .preventiveMeasures
                                }
                              </p>
                            </div>
                          )}
                          {selectedAnimal.mortalityRecord.notes && (
                            <div>
                              <p>
                                <strong>Additional notes:</strong>
                              </p>
                              <p className="text-gray-700 bg-white p-2 rounded text-xs border">
                                {selectedAnimal.mortalityRecord.notes}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Skull className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Animal is alive</p>
                      <p className="text-xs text-gray-400 mt-1">
                        No mortality record available
                      </p>
                    </div>
                  )}
                </div>
              </TabsContent>
              <TabsContent
                value="breeding"
                className="p-4 border rounded-md mt-2"
              >
                <div className="space-y-2">
                  {selectedAnimal.traceabilityEvents
                    .filter((event) => event.type === "breeding")
                    .map((event) => (
                      <div
                        key={event.id}
                        className="flex items-center gap-2 p-2 bg-gray-50 rounded"
                      >
                        <Activity className="h-4 w-4 text-blue-500" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">
                            {event.description}
                          </p>
                          <p className="text-xs text-gray-500">
                            {event.timestamp.toLocaleDateString()} -{" "}
                            {event.performedBy}
                          </p>
                          {event.relatedAnimalId && (
                            <p className="text-xs text-gray-600">
                              Partner: {event.relatedAnimalId}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  {selectedAnimal.traceabilityEvents.filter(
                    (event) => event.type === "breeding",
                  ).length === 0 && (
                    <p className="text-sm text-gray-500">
                      No breeding history available.
                    </p>
                  )}
                </div>
              </TabsContent>
              <TabsContent
                value="genealogy"
                className="p-4 border rounded-md mt-2"
              >
                <p className="text-sm text-gray-500">
                  Genealogy tree not available.
                </p>
              </TabsContent>
              <TabsContent
                value="traceability"
                className="p-4 border rounded-md mt-2"
              >
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {selectedAnimal.traceabilityEvents
                    .sort(
                      (a, b) => b.timestamp.getTime() - a.timestamp.getTime(),
                    )
                    .map((event) => (
                      <div
                        key={event.id}
                        className="flex items-start gap-2 p-2 bg-gray-50 rounded"
                      >
                        <div className="flex-shrink-0 mt-1">
                          {event.type === "movement" && (
                            <MapPin className="h-4 w-4 text-green-500" />
                          )}
                          {event.type === "health" && (
                            <Activity className="h-4 w-4 text-red-500" />
                          )}
                          {event.type === "breeding" && (
                            <Activity className="h-4 w-4 text-blue-500" />
                          )}
                          {event.type === "birth" && (
                            <Activity className="h-4 w-4 text-purple-500" />
                          )}
                          {event.type === "vaccination" && (
                            <Activity className="h-4 w-4 text-orange-500" />
                          )}
                          {event.type === "weight" && (
                            <Activity className="h-4 w-4 text-yellow-500" />
                          )}
                          {event.type === "status_change" && (
                            <Activity className="h-4 w-4 text-gray-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium">
                              {event.description}
                            </p>
                            <Badge variant="outline" className="text-xs">
                              {event.type}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-500">
                            {event.timestamp.toLocaleDateString()}{" "}
                            {event.timestamp.toLocaleTimeString()}
                          </p>
                          <p className="text-xs text-gray-600">
                            By: {event.performedBy}
                          </p>
                          {event.location && (
                            <p className="text-xs text-gray-600">
                              Location: {event.location}
                              {event.previousLocation &&
                                ` (from ${event.previousLocation})`}
                            </p>
                          )}
                          {event.notes && (
                            <p className="text-xs text-gray-700 mt-1">
                              {event.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </TabsContent>
            </Tabs>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsViewDialogOpen(false)}
              >
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Animal Dialog */}
      {selectedAnimal && (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Edit Animal</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Name</Label>
                <Input id="edit-name" defaultValue={selectedAnimal.name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-weight">Weight (kg)</Label>
                <Input
                  id="edit-weight"
                  type="number"
                  defaultValue={selectedAnimal.weight}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-enclosure">Enclosure</Label>
                <Select defaultValue={selectedAnimal.enclosureId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select enclosure" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ENC-001">Breeding Pen 1</SelectItem>
                    <SelectItem value="ENC-002">Breeding Pen 2</SelectItem>
                    <SelectItem value="ENC-003">Nursery 1</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select defaultValue={selectedAnimal.status}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="healthy">Healthy</SelectItem>
                    <SelectItem value="sick">Sick</SelectItem>
                    <SelectItem value="treatment">Treatment</SelectItem>
                    <SelectItem value="quarantine">Quarantine</SelectItem>
                    <SelectItem value="pregnant">Pregnant</SelectItem>
                    <SelectItem value="deceased">Deceased</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Traceability Dialog */}
      {selectedAnimal && (
        <Dialog
          open={isTraceabilityDialogOpen}
          onOpenChange={setIsTraceabilityDialogOpen}
        >
          <DialogContent className="sm:max-w-[800px] max-h-[80vh]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Traceability History - {selectedAnimal.name} (
                {selectedAnimal.id})
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <p className="text-sm font-medium">Total Events</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {selectedAnimal.traceabilityEvents.length}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">Current Location</p>
                  <p className="text-lg font-semibold">
                    {selectedAnimal.enclosureName || "Unknown"}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">Last Event</p>
                  <p className="text-sm">
                    {selectedAnimal.traceabilityEvents.length > 0
                      ? selectedAnimal.traceabilityEvents
                          .sort(
                            (a, b) =>
                              b.timestamp.getTime() - a.timestamp.getTime(),
                          )[0]
                          .timestamp.toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                <h3 className="font-semibold flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Event Timeline
                </h3>
                {selectedAnimal.traceabilityEvents
                  .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
                  .map((event, index) => (
                    <div key={event.id} className="relative">
                      {index < selectedAnimal.traceabilityEvents.length - 1 && (
                        <div className="absolute left-4 top-8 w-0.5 h-8 bg-gray-300"></div>
                      )}
                      <div className="flex items-start gap-3 p-3 bg-white border rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                          {event.type === "movement" && (
                            <MapPin className="h-4 w-4 text-green-500" />
                          )}
                          {event.type === "health" && (
                            <Activity className="h-4 w-4 text-red-500" />
                          )}
                          {event.type === "breeding" && (
                            <Activity className="h-4 w-4 text-blue-500" />
                          )}
                          {event.type === "birth" && (
                            <Activity className="h-4 w-4 text-purple-500" />
                          )}
                          {event.type === "vaccination" && (
                            <Activity className="h-4 w-4 text-orange-500" />
                          )}
                          {event.type === "weight" && (
                            <Activity className="h-4 w-4 text-yellow-500" />
                          )}
                          {event.type === "status_change" && (
                            <Activity className="h-4 w-4 text-gray-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium">{event.description}</h4>
                            <Badge variant="outline" className="text-xs">
                              {event.type.replace("_", " ")}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p className="flex items-center gap-2">
                              <Calendar className="h-3 w-3" />
                              {event.timestamp.toLocaleDateString()} at{" "}
                              {event.timestamp.toLocaleTimeString()}
                            </p>
                            <p>Performed by: {event.performedBy}</p>
                            {event.location && (
                              <p className="flex items-center gap-2">
                                <MapPin className="h-3 w-3" />
                                {event.location}
                                {event.previousLocation &&
                                  ` (moved from ${event.previousLocation})`}
                              </p>
                            )}
                            {event.relatedAnimalId && (
                              <p>Related animal: {event.relatedAnimalId}</p>
                            )}
                            {event.notes && (
                              <p className="text-gray-700 bg-gray-50 p-2 rounded text-xs">
                                {event.notes}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsTraceabilityDialogOpen(false)}
              >
                Close
              </Button>
              <Button>Export History</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Health Records Dialog */}
      {selectedAnimal && (
        <Dialog open={isHealthDialogOpen} onOpenChange={setIsHealthDialogOpen}>
          <DialogContent className="sm:max-w-[800px] max-h-[80vh]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Health Management - {selectedAnimal.name} ({selectedAnimal.id})
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <p className="text-sm font-medium">Health Score</p>
                  <p className="text-2xl font-bold">
                    {getHealthScore(selectedAnimal.healthScore)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">Vaccination Status</p>
                  <div className="mt-1">
                    {getVaccinationBadge(selectedAnimal.vaccinationStatus)}
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">Last Check</p>
                  <p className="text-sm">
                    {selectedAnimal.lastHealthCheck?.toLocaleDateString() ||
                      "N/A"}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">Current Treatment</p>
                  <p className="text-sm">
                    {selectedAnimal.currentTreatment || "None"}
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Health Records</h3>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Shield className="h-4 w-4 mr-1" /> Add Vaccination
                  </Button>
                  <Button size="sm" variant="outline">
                    <Stethoscope className="h-4 w-4 mr-1" /> Add Checkup
                  </Button>
                  <Button size="sm" variant="outline">
                    <Pill className="h-4 w-4 mr-1" /> Add Treatment
                  </Button>
                </div>
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {selectedAnimal.healthRecords
                  .sort((a, b) => b.date.getTime() - a.date.getTime())
                  .map((record) => (
                    <div
                      key={record.id}
                      className="p-4 bg-white border rounded-lg"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          {record.type === "vaccination" && (
                            <Shield className="h-5 w-5 text-green-500" />
                          )}
                          {record.type === "treatment" && (
                            <Pill className="h-5 w-5 text-blue-500" />
                          )}
                          {record.type === "checkup" && (
                            <Stethoscope className="h-5 w-5 text-purple-500" />
                          )}
                          {record.type === "illness" && (
                            <AlertTriangle className="h-5 w-5 text-red-500" />
                          )}
                          {record.type === "injury" && (
                            <AlertTriangle className="h-5 w-5 text-orange-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">
                              {record.description}
                            </h4>
                            <div className="flex items-center gap-2">
                              <Badge
                                variant="outline"
                                className={`text-xs ${
                                  record.severity === "critical"
                                    ? "border-red-500 text-red-700"
                                    : record.severity === "high"
                                      ? "border-orange-500 text-orange-700"
                                      : record.severity === "medium"
                                        ? "border-yellow-500 text-yellow-700"
                                        : "border-green-500 text-green-700"
                                }`}
                              >
                                {record.severity || "low"}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {record.type}
                              </Badge>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                            <div>
                              <p>
                                <strong>Date:</strong>{" "}
                                {record.date.toLocaleDateString()}
                              </p>
                              <p>
                                <strong>Veterinarian:</strong> Dr.{" "}
                                {record.veterinarian}
                              </p>
                              {record.medication && (
                                <p>
                                  <strong>Medication:</strong>{" "}
                                  {record.medication}
                                </p>
                              )}
                              {record.dosage && (
                                <p>
                                  <strong>Dosage:</strong> {record.dosage}
                                </p>
                              )}
                            </div>
                            <div>
                              {record.temperature && (
                                <p className="flex items-center gap-1">
                                  <Thermometer className="h-3 w-3" />
                                  <strong>Temperature:</strong>{" "}
                                  {record.temperature}°C
                                </p>
                              )}
                              {record.weight && (
                                <p>
                                  <strong>Weight:</strong> {record.weight}kg
                                </p>
                              )}
                              {record.nextCheckupDate && (
                                <p>
                                  <strong>Next checkup:</strong>{" "}
                                  {record.nextCheckupDate.toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          </div>
                          {record.notes && (
                            <div className="mt-2">
                              <p className="text-sm font-medium">Notes:</p>
                              <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded border">
                                {record.notes}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                {selectedAnimal.healthRecords.length === 0 && (
                  <div className="text-center py-8">
                    <Heart className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">
                      No health records available
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Add the first health record to start tracking
                    </p>
                  </div>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsHealthDialogOpen(false)}
              >
                Close
              </Button>
              <Button>
                <FileText className="h-4 w-4 mr-1" /> Export Health Report
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Mortality Dialog */}
      {selectedAnimal && (
        <Dialog
          open={isMortalityDialogOpen}
          onOpenChange={setIsMortalityDialogOpen}
        >
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Skull className="h-5 w-5" />
                Record Mortality - {selectedAnimal.name} ({selectedAnimal.id})
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="deathDate">Date of Death</Label>
                  <Input id="deathDate" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="veterinarian">Veterinarian</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select veterinarian" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dr-smith">Dr. Smith</SelectItem>
                      <SelectItem value="dr-johnson">Dr. Johnson</SelectItem>
                      <SelectItem value="dr-brown">Dr. Brown</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cause">Cause of Death</Label>
                <Input id="cause" placeholder="Enter cause of death" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="postMortem">Post-mortem Findings</Label>
                <Input
                  id="postMortem"
                  placeholder="Enter post-mortem findings (optional)"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="preventive">Preventive Measures</Label>
                <Input
                  id="preventive"
                  placeholder="Enter preventive measures taken (optional)"
                />
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="reported" className="rounded" />
                <Label htmlFor="reported">Reported to authorities</Label>
              </div>
              <div className="space-y-2">
                <Label htmlFor="mortalityNotes">Additional Notes</Label>
                <Input
                  id="mortalityNotes"
                  placeholder="Enter additional notes (optional)"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsMortalityDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button variant="destructive">
                <Skull className="h-4 w-4 mr-1" /> Record Death
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Animal Dialog */}
      {selectedAnimal && (
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Confirm Deletion</DialogTitle>
            </DialogHeader>
            <p className="text-center py-4">
              Are you sure you want to delete animal{" "}
              <strong>{selectedAnimal.name}</strong> ({selectedAnimal.id})? This
              action cannot be undone.
            </p>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsDeleteDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button variant="destructive" onClick={confirmDelete}>
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default AnimalManagement;
