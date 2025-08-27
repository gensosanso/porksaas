import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import {
  CalendarIcon,
  ChevronRightIcon,
  InfoIcon,
  RefreshCwIcon,
  SettingsIcon,
} from "lucide-react";
import BreedingAlgorithm, {
  type Animal,
  type BreedingPair,
} from "./BreedingAlgorithm";

// Mock animal data - in a real app this would come from a database or API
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
    healthScore: 0.92,
    vaccinationStatus: "up-to-date",
  },
  {
    id: "PORC-002",
    name: "Athena",
    sex: "female",
    birthDate: new Date("2022-02-20"),
    weight: 110,
    enclosureId: "ENC-002",
    enclosureName: "Breeding Pen 2",
    status: "healthy",
    geneticScore: 0.78,
    healthScore: 0.88,
    vaccinationStatus: "up-to-date",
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
    healthScore: 0.95,
    vaccinationStatus: "up-to-date",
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
    healthScore: 0.85,
    vaccinationStatus: "up-to-date",
  },
  {
    id: "PORC-005",
    name: "Apollo",
    sex: "male",
    birthDate: new Date("2022-05-12"),
    weight: 115,
    enclosureId: "ENC-003",
    enclosureName: "Nursery 1",
    status: "healthy",
    geneticScore: 0.75,
    healthScore: 0.9,
    vaccinationStatus: "up-to-date",
  },
  {
    id: "PORC-006",
    name: "Artemis",
    sex: "female",
    birthDate: new Date("2022-06-18"),
    weight: 108,
    enclosureId: "ENC-002",
    enclosureName: "Breeding Pen 2",
    status: "healthy",
    geneticScore: 0.88,
    healthScore: 0.91,
    vaccinationStatus: "up-to-date",
  },
  {
    id: "PORC-007",
    name: "Poseidon",
    sex: "male",
    birthDate: new Date("2021-12-05"),
    weight: 135,
    enclosureId: "ENC-001",
    enclosureName: "Breeding Pen 1",
    status: "healthy",
    geneticScore: 0.79,
    healthScore: 0.87,
    vaccinationStatus: "up-to-date",
  },
  {
    id: "PORC-008",
    name: "Demeter",
    sex: "female",
    birthDate: new Date("2022-01-28"),
    weight: 112,
    enclosureId: "ENC-002",
    enclosureName: "Breeding Pen 2",
    status: "healthy",
    geneticScore: 0.83,
    healthScore: 0.89,
    vaccinationStatus: "up-to-date",
  },
];

const BreedingSuggestions = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [selectedPair, setSelectedPair] = useState<BreedingPair | null>(null);
  const [breedingSuggestions, setBreedingSuggestions] = useState<
    BreedingPair[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [breedingAlgorithm] = useState(() => new BreedingAlgorithm());

  // Generate breeding suggestions using the algorithm
  const generateSuggestions = () => {
    setIsLoading(true);
    try {
      const suggestions = breedingAlgorithm.generateBreedingSuggestions(
        mockAnimals,
        10,
      );
      setBreedingSuggestions(suggestions);
    } catch (error) {
      console.error("Error generating breeding suggestions:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Generate initial suggestions on component mount
  useEffect(() => {
    generateSuggestions();
  }, []);

  // Fallback mock data for demonstration
  const fallbackSuggestions: BreedingPair[] = [
    {
      id: "1",
      femaleId: "F001",
      femaleName: "Daisy",
      femaleAge: 12,
      maleId: "M001",
      maleName: "Duke",
      maleAge: 14,
      compatibilityScore: 0.92,
      expectedPiglets: 10,
      expectedBirthDate: new Date(Date.now() + 114 * 24 * 60 * 60 * 1000),
      relationRisk: "none",
      healthStatus: "optimal",
    },
    {
      id: "2",
      femaleId: "F002",
      femaleName: "Bella",
      femaleAge: 10,
      maleId: "M002",
      maleName: "Max",
      maleAge: 11,
      compatibilityScore: 0.87,
      expectedPiglets: 8,
      expectedBirthDate: new Date(Date.now() + 114 * 24 * 60 * 60 * 1000),
      relationRisk: "low",
      healthStatus: "good",
    },
    {
      id: "3",
      femaleId: "F003",
      femaleName: "Lucy",
      femaleAge: 9,
      maleId: "M003",
      maleName: "Rex",
      maleAge: 13,
      compatibilityScore: 0.78,
      expectedPiglets: 7,
      expectedBirthDate: new Date(Date.now() + 114 * 24 * 60 * 60 * 1000),
      relationRisk: "medium",
      healthStatus: "fair",
    },
  ];

  // Use algorithm suggestions or fallback
  const displaySuggestions =
    breedingSuggestions.length > 0 ? breedingSuggestions : fallbackSuggestions;

  const getCompatibilityColor = (score: number) => {
    if (score >= 0.9) return "bg-green-100 text-green-800";
    if (score >= 0.8) return "bg-blue-100 text-blue-800";
    if (score >= 0.7) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const getRelationRiskBadge = (risk: "none" | "low" | "medium" | "high") => {
    switch (risk) {
      case "none":
        return (
          <Badge className="bg-green-100 text-green-800">No Relation</Badge>
        );
      case "low":
        return <Badge className="bg-blue-100 text-blue-800">Low Risk</Badge>;
      case "medium":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">Medium Risk</Badge>
        );
      case "high":
        return <Badge className="bg-red-100 text-red-800">High Risk</Badge>;
    }
  };

  const getHealthStatusBadge = (
    status: "optimal" | "good" | "fair" | "poor",
  ) => {
    switch (status) {
      case "optimal":
        return <Badge className="bg-green-100 text-green-800">Optimal</Badge>;
      case "good":
        return <Badge className="bg-blue-100 text-blue-800">Good</Badge>;
      case "fair":
        return <Badge className="bg-yellow-100 text-yellow-800">Fair</Badge>;
      case "poor":
        return <Badge className="bg-red-100 text-red-800">Poor</Badge>;
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold">
                Breeding Suggestions
              </CardTitle>
              <CardDescription>
                Optimal breeding pairs based on genetic compatibility, health
                status, and relation avoidance using advanced algorithms.
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={generateSuggestions}
                disabled={isLoading}
              >
                <RefreshCwIcon
                  className={`mr-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
                />
                {isLoading ? "Generating..." : "Refresh"}
              </Button>
              <Button variant="outline" size="sm">
                <SettingsIcon className="mr-2 h-4 w-4" />
                Algorithm Settings
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Female</TableHead>
                <TableHead>Male</TableHead>
                <TableHead>Compatibility</TableHead>
                <TableHead>Expected Litter</TableHead>
                <TableHead>Relation Risk</TableHead>
                <TableHead>Health Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {displaySuggestions.map((pair) => (
                <TableRow key={pair.id}>
                  <TableCell>
                    <div className="font-medium">{pair.femaleName}</div>
                    <div className="text-sm text-gray-500">
                      ID: {pair.femaleId} • {pair.femaleAge} months
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{pair.maleName}</div>
                    <div className="text-sm text-gray-500">
                      ID: {pair.maleId} • {pair.maleAge} months
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={getCompatibilityColor(pair.compatibilityScore)}
                    >
                      {Math.round(pair.compatibilityScore * 100)}%
                    </Badge>
                  </TableCell>
                  <TableCell>{pair.expectedPiglets} piglets</TableCell>
                  <TableCell>
                    {getRelationRiskBadge(pair.relationRisk)}
                  </TableCell>
                  <TableCell>
                    {getHealthStatusBadge(pair.healthStatus)}
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedPair(pair)}
                        >
                          Schedule
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Schedule Breeding</DialogTitle>
                          <DialogDescription>
                            Plan breeding between {pair.femaleName} and{" "}
                            {pair.maleName}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid gap-2">
                            <div className="font-medium">
                              Select Breeding Date
                            </div>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button
                                  variant={"outline"}
                                  className="w-full justify-start text-left font-normal"
                                >
                                  <CalendarIcon className="mr-2 h-4 w-4" />
                                  {selectedDate ? (
                                    format(selectedDate, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0">
                                <Calendar
                                  mode="single"
                                  selected={selectedDate}
                                  onSelect={setSelectedDate}
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                          </div>
                          <div className="grid gap-2">
                            <div className="font-medium">
                              Expected Birth Date
                            </div>
                            <div className="p-2 border rounded-md">
                              {selectedDate
                                ? format(
                                    new Date(
                                      selectedDate.getTime() +
                                        114 * 24 * 60 * 60 * 1000,
                                    ),
                                    "PPP",
                                  )
                                : "Select breeding date first"}
                            </div>
                          </div>
                          <div className="grid gap-2">
                            <div className="font-medium">
                              Compatibility Details
                            </div>
                            <div className="p-4 border rounded-md bg-gray-50">
                              <div className="flex justify-between mb-2">
                                <span>Genetic Score:</span>
                                <span className="font-medium">
                                  {Math.round(pair.compatibilityScore * 100)}%
                                </span>
                              </div>
                              <div className="flex justify-between mb-2">
                                <span>Relation Risk:</span>
                                <span>{pair.relationRisk}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Expected Litter Size:</span>
                                <span className="font-medium">
                                  {pair.expectedPiglets} piglets
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <DialogFooter>
                          <Button type="submit">Confirm Breeding</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="ml-2">
                          <InfoIcon className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Breeding Pair Details</DialogTitle>
                        </DialogHeader>
                        <div className="grid grid-cols-2 gap-4">
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">
                                {pair.femaleName} (Female)
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p>
                                <strong>ID:</strong> {pair.femaleId}
                              </p>
                              <p>
                                <strong>Age:</strong> {pair.femaleAge} months
                              </p>
                              <p>
                                <strong>Health:</strong> {pair.healthStatus}
                              </p>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">
                                {pair.maleName} (Male)
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p>
                                <strong>ID:</strong> {pair.maleId}
                              </p>
                              <p>
                                <strong>Age:</strong> {pair.maleAge} months
                              </p>
                              <p>
                                <strong>Health:</strong> {pair.healthStatus}
                              </p>
                            </CardContent>
                          </Card>
                        </div>
                        <div className="mt-4">
                          <h4 className="font-medium mb-2">
                            Compatibility Analysis
                          </h4>
                          <div className="p-4 border rounded-md bg-gray-50">
                            <p className="mb-2">
                              <strong>Genetic Compatibility:</strong>{" "}
                              {Math.round(pair.compatibilityScore * 100)}%
                            </p>
                            <p className="mb-2">
                              <strong>Relation Risk:</strong>{" "}
                              {pair.relationRisk}
                            </p>
                            <p className="mb-2">
                              <strong>Expected Birth Date:</strong>{" "}
                              {format(pair.expectedBirthDate, "PPP")}
                            </p>
                            <p>
                              <strong>Expected Litter Size:</strong>{" "}
                              {pair.expectedPiglets} piglets
                            </p>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Showing {displaySuggestions.length} suggestions
            </span>
            {breedingSuggestions.length > 0 && (
              <Badge variant="outline" className="text-xs">
                Algorithm Generated
              </Badge>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline">View All Breeding History</Button>
            <Button onClick={generateSuggestions} disabled={isLoading}>
              {isLoading ? "Generating..." : "Generate New Suggestions"}
              <ChevronRightIcon className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default BreedingSuggestions;
