import React, { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  TrendingUp,
  TrendingDown,
  DollarSign,
  CreditCard,
  PiggyBank,
  Receipt,
  Calendar,
  Edit,
  Trash2,
  Eye,
  FileText,
  BarChart3,
  PieChart,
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
import { Textarea } from "@/components/ui/textarea";
import DatePickerWithRange from "@/components/ui/date-picker-with-range";

interface FinancialTransaction {
  id: string;
  date: Date;
  type: "income" | "expense";
  category: string;
  subcategory?: string;
  amount: number;
  description: string;
  paymentMethod: "cash" | "bank_transfer" | "check" | "credit_card";
  reference?: string;
  animalId?: string;
  enclosureId?: string;
  supplierId?: string;
  customerId?: string;
  invoiceNumber?: string;
  receiptUrl?: string;
  notes?: string;
  status: "pending" | "completed" | "cancelled";
  createdBy: string;
  approvedBy?: string;
  tags?: string[];
}

interface FinancialCategory {
  id: string;
  name: string;
  type: "income" | "expense";
  subcategories: string[];
  budgetLimit?: number;
  color: string;
}

interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlyProfit: number;
  yearlyIncome: number;
  yearlyExpenses: number;
  yearlyProfit: number;
  topExpenseCategories: {
    category: string;
    amount: number;
    percentage: number;
  }[];
  topIncomeCategories: {
    category: string;
    amount: number;
    percentage: number;
  }[];
  profitMargin: number;
  roi: number;
}

const mockCategories: FinancialCategory[] = [
  {
    id: "feed",
    name: "Alimentation",
    type: "expense",
    subcategories: ["Concentrés", "Fourrages", "Compléments", "Vitamines"],
    budgetLimit: 5000,
    color: "#ef4444",
  },
  {
    id: "veterinary",
    name: "Vétérinaire",
    type: "expense",
    subcategories: ["Consultations", "Médicaments", "Vaccins", "Chirurgie"],
    budgetLimit: 2000,
    color: "#f97316",
  },
  {
    id: "equipment",
    name: "Équipement",
    type: "expense",
    subcategories: ["Matériel", "Maintenance", "Réparations", "Outils"],
    budgetLimit: 3000,
    color: "#eab308",
  },
  {
    id: "infrastructure",
    name: "Infrastructure",
    type: "expense",
    subcategories: ["Construction", "Rénovation", "Électricité", "Eau"],
    budgetLimit: 4000,
    color: "#22c55e",
  },
  {
    id: "labor",
    name: "Main d'œuvre",
    type: "expense",
    subcategories: ["Salaires", "Charges sociales", "Formation", "Intérim"],
    budgetLimit: 6000,
    color: "#3b82f6",
  },
  {
    id: "sales",
    name: "Ventes",
    type: "income",
    subcategories: [
      "Porcs de boucherie",
      "Reproducteurs",
      "Porcelets",
      "Autres",
    ],
    color: "#10b981",
  },
  {
    id: "subsidies",
    name: "Subventions",
    type: "income",
    subcategories: ["PAC", "Aides régionales", "Investissement", "Bio"],
    color: "#06b6d4",
  },
];

const mockTransactions: FinancialTransaction[] = [
  {
    id: "TXN-001",
    date: new Date("2023-06-01"),
    type: "expense",
    category: "Alimentation",
    subcategory: "Concentrés",
    amount: 1250.0,
    description: "Achat aliment porcs croissance 1 tonne",
    paymentMethod: "bank_transfer",
    reference: "VIR-2023-001",
    supplierId: "SUPP-001",
    invoiceNumber: "INV-2023-0601",
    status: "completed",
    createdBy: "Jean Dupont",
    approvedBy: "Marie Martin",
    tags: ["alimentation", "croissance"],
  },
  {
    id: "TXN-002",
    date: new Date("2023-06-02"),
    type: "income",
    category: "Ventes",
    subcategory: "Porcs de boucherie",
    amount: 3500.0,
    description: "Vente 5 porcs de boucherie",
    paymentMethod: "bank_transfer",
    reference: "VIR-2023-002",
    customerId: "CUST-001",
    invoiceNumber: "FACT-2023-0602",
    status: "completed",
    createdBy: "Jean Dupont",
    tags: ["vente", "boucherie"],
  },
  {
    id: "TXN-003",
    date: new Date("2023-06-03"),
    type: "expense",
    category: "Vétérinaire",
    subcategory: "Vaccins",
    amount: 450.0,
    description: "Vaccination annuelle troupeau",
    paymentMethod: "check",
    reference: "CHQ-001",
    animalId: "PORC-001",
    status: "completed",
    createdBy: "Jean Dupont",
    tags: ["santé", "vaccination"],
  },
  {
    id: "TXN-004",
    date: new Date("2023-06-04"),
    type: "expense",
    category: "Équipement",
    subcategory: "Maintenance",
    amount: 280.0,
    description: "Réparation système d'abreuvement",
    paymentMethod: "cash",
    enclosureId: "ENC-001",
    status: "completed",
    createdBy: "Jean Dupont",
    notes: "Réparation urgente suite à fuite",
    tags: ["maintenance", "urgence"],
  },
  {
    id: "TXN-005",
    date: new Date("2023-06-05"),
    type: "income",
    category: "Subventions",
    subcategory: "PAC",
    amount: 2100.0,
    description: "Aide PAC 2023",
    paymentMethod: "bank_transfer",
    reference: "PAC-2023-001",
    status: "pending",
    createdBy: "Jean Dupont",
    tags: ["subvention", "pac"],
  },
];

const calculateFinancialSummary = (
  transactions: FinancialTransaction[],
): FinancialSummary => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const totalIncome = transactions
    .filter((t) => t.type === "income" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyIncome = transactions
    .filter(
      (t) =>
        t.type === "income" &&
        t.status === "completed" &&
        t.date.getMonth() === currentMonth &&
        t.date.getFullYear() === currentYear,
    )
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyExpenses = transactions
    .filter(
      (t) =>
        t.type === "expense" &&
        t.status === "completed" &&
        t.date.getMonth() === currentMonth &&
        t.date.getFullYear() === currentYear,
    )
    .reduce((sum, t) => sum + t.amount, 0);

  const yearlyIncome = transactions
    .filter(
      (t) =>
        t.type === "income" &&
        t.status === "completed" &&
        t.date.getFullYear() === currentYear,
    )
    .reduce((sum, t) => sum + t.amount, 0);

  const yearlyExpenses = transactions
    .filter(
      (t) =>
        t.type === "expense" &&
        t.status === "completed" &&
        t.date.getFullYear() === currentYear,
    )
    .reduce((sum, t) => sum + t.amount, 0);

  const netProfit = totalIncome - totalExpenses;
  const monthlyProfit = monthlyIncome - monthlyExpenses;
  const yearlyProfit = yearlyIncome - yearlyExpenses;
  const profitMargin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;
  const roi = totalExpenses > 0 ? (netProfit / totalExpenses) * 100 : 0;

  // Calculate top categories
  const expensesByCategory = transactions
    .filter((t) => t.type === "expense" && t.status === "completed")
    .reduce(
      (acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      },
      {} as Record<string, number>,
    );

  const incomesByCategory = transactions
    .filter((t) => t.type === "income" && t.status === "completed")
    .reduce(
      (acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      },
      {} as Record<string, number>,
    );

  const topExpenseCategories = Object.entries(expensesByCategory)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  const topIncomeCategories = Object.entries(incomesByCategory)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: totalIncome > 0 ? (amount / totalIncome) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return {
    totalIncome,
    totalExpenses,
    netProfit,
    monthlyIncome,
    monthlyExpenses,
    monthlyProfit,
    yearlyIncome,
    yearlyExpenses,
    yearlyProfit,
    topExpenseCategories,
    topIncomeCategories,
    profitMargin,
    roi,
  };
};

const FinancialManagement = () => {
  const [transactions, setTransactions] =
    useState<FinancialTransaction[]>(mockTransactions);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTransaction, setSelectedTransaction] =
    useState<FinancialTransaction | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">(
    "all",
  );
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const handleFilterTypeChange = (value: string) => {
    if (value === "all" || value === "income" || value === "expense") {
      setFilterType(value as "all" | "income" | "expense");
    }
  };

  const financialSummary = calculateFinancialSummary(transactions);

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = filterType === "all" || transaction.type === filterType;
    const matchesCategory =
      filterCategory === "all" || transaction.category === filterCategory;
    const matchesStatus =
      filterStatus === "all" || transaction.status === filterStatus;

    return matchesSearch && matchesType && matchesCategory && matchesStatus;
  });

  const handleViewTransaction = (transaction: FinancialTransaction) => {
    setSelectedTransaction(transaction);
    setIsViewDialogOpen(true);
  };

  const handleEditTransaction = (transaction: FinancialTransaction) => {
    setSelectedTransaction(transaction);
    setIsEditDialogOpen(true);
  };

  const handleDeleteTransaction = (transaction: FinancialTransaction) => {
    setSelectedTransaction(transaction);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedTransaction) {
      setTransactions(
        transactions.filter((t) => t.id !== selectedTransaction.id),
      );
      setIsDeleteDialogOpen(false);
      setSelectedTransaction(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500">Terminé</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500">En attente</Badge>;
      case "cancelled":
        return <Badge className="bg-red-500">Annulé</Badge>;
      default:
        return <Badge>Inconnu</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "income":
        return <Badge className="bg-green-500">Recette</Badge>;
      case "expense":
        return <Badge className="bg-red-500">Dépense</Badge>;
      default:
        return <Badge>Inconnu</Badge>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(amount);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gestion Financière</h1>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" /> Importer
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Exporter
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> Nouvelle Transaction
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList className="grid grid-cols-4 w-full max-w-2xl">
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="analytics">Analyses</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Financial Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Recettes Totales
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(financialSummary.totalIncome)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Ce mois: {formatCurrency(financialSummary.monthlyIncome)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                  <TrendingDown className="h-4 w-4 mr-2" />
                  Dépenses Totales
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {formatCurrency(financialSummary.totalExpenses)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Ce mois: {formatCurrency(financialSummary.monthlyExpenses)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Bénéfice Net
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`text-2xl font-bold ${
                    financialSummary.netProfit >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {formatCurrency(financialSummary.netProfit)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Ce mois: {formatCurrency(financialSummary.monthlyProfit)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Marge Bénéficiaire
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`text-2xl font-bold ${
                    financialSummary.profitMargin >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {financialSummary.profitMargin.toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground">
                  ROI: {financialSummary.roi.toFixed(1)}%
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Top Categories */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Catégories de Dépenses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {financialSummary.topExpenseCategories.map((category) => (
                    <div key={category.category} className="flex items-center">
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">
                            {category.category}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {category.percentage.toFixed(1)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-red-500 h-2 rounded-full"
                            style={{ width: `${category.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="ml-4 text-sm font-semibold">
                        {formatCurrency(category.amount)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Catégories de Recettes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {financialSummary.topIncomeCategories.map((category) => (
                    <div key={category.category} className="flex items-center">
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">
                            {category.category}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {category.percentage.toFixed(1)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${category.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="ml-4 text-sm font-semibold">
                        {formatCurrency(category.amount)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Transactions Récentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {transactions
                  .sort((a, b) => b.date.getTime() - a.date.getTime())
                  .slice(0, 5)
                  .map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                          {transaction.type === "income" ? (
                            <TrendingUp className="h-5 w-5 text-green-500" />
                          ) : (
                            <TrendingDown className="h-5 w-5 text-red-500" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">
                            {transaction.description}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {transaction.category} •{" "}
                            {transaction.date.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-semibold ${
                            transaction.type === "income"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {transaction.type === "income" ? "+" : "-"}
                          {formatCurrency(transaction.amount)}
                        </p>
                        <p className="text-sm">
                          {getStatusBadge(transaction.status)}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par ID, description ou catégorie..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select value={filterType} onValueChange={handleFilterTypeChange}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="income">Recettes</SelectItem>
                  <SelectItem value="expense">Dépenses</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Catégorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes</SelectItem>
                  {mockCategories.map((category) => (
                    <SelectItem key={category.id} value={category.name}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="completed">Terminé</SelectItem>
                  <SelectItem value="pending">En attente</SelectItem>
                  <SelectItem value="cancelled">Annulé</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" /> Plus de filtres
              </Button>
            </div>
          </div>

          {/* Transactions Table */}
          <Card>
            <CardHeader>
              <CardTitle>
                Transactions ({filteredTransactions.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Montant</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransactions.length > 0 ? (
                      filteredTransactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell className="font-mono text-sm">
                            {transaction.id}
                          </TableCell>
                          <TableCell>
                            {transaction.date.toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            {getTypeBadge(transaction.type)}
                          </TableCell>
                          <TableCell>{transaction.category}</TableCell>
                          <TableCell className="max-w-xs truncate">
                            {transaction.description}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`font-semibold ${
                                transaction.type === "income"
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {transaction.type === "income" ? "+" : "-"}
                              {formatCurrency(transaction.amount)}
                            </span>
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(transaction.status)}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  handleViewTransaction(transaction)
                                }
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  handleEditTransaction(transaction)
                                }
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  handleDeleteTransaction(transaction)
                                }
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-4">
                          Aucune transaction trouvée
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Évolution Mensuelle
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border border-dashed rounded-md">
                  <p className="text-muted-foreground">
                    Graphique d'évolution mensuelle à venir
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="h-5 w-5 mr-2" />
                  Répartition par Catégorie
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border border-dashed rounded-md">
                  <p className="text-muted-foreground">
                    Graphique en secteurs à venir
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Analyse de Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">
                    Croissance Annuelle
                  </p>
                  <p className="text-2xl font-bold text-green-600">+12.5%</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">
                    Efficacité des Coûts
                  </p>
                  <p className="text-2xl font-bold text-blue-600">87%</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">
                    Prévision Trimestrielle
                  </p>
                  <p className="text-2xl font-bold text-purple-600">
                    {formatCurrency(15000)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="budget" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Budget par Catégorie</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockCategories
                  .filter((cat) => cat.type === "expense" && cat.budgetLimit)
                  .map((category) => {
                    const spent = transactions
                      .filter(
                        (t) =>
                          t.category === category.name &&
                          t.type === "expense" &&
                          t.status === "completed",
                      )
                      .reduce((sum, t) => sum + t.amount, 0);
                    const percentage = category.budgetLimit
                      ? (spent / category.budgetLimit) * 100
                      : 0;
                    const isOverBudget = percentage > 100;

                    return (
                      <div key={category.id} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{category.name}</span>
                          <div className="text-right">
                            <span
                              className={`font-semibold ${
                                isOverBudget ? "text-red-600" : "text-gray-900"
                              }`}
                            >
                              {formatCurrency(spent)} /{" "}
                              {formatCurrency(category.budgetLimit || 0)}
                            </span>
                            <p className="text-sm text-muted-foreground">
                              {percentage.toFixed(1)}% utilisé
                            </p>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className={`h-3 rounded-full ${
                              isOverBudget
                                ? "bg-red-500"
                                : percentage > 80
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                            }`}
                            style={{
                              width: `${Math.min(percentage, 100)}%`,
                            }}
                          ></div>
                        </div>
                        {isOverBudget && (
                          <p className="text-sm text-red-600">
                            ⚠️ Budget dépassé de{" "}
                            {formatCurrency(
                              spent - (category.budgetLimit || 0),
                            )}
                          </p>
                        )}
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Transaction Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Nouvelle Transaction</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner le type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="income">Recette</SelectItem>
                  <SelectItem value="expense">Dépense</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Catégorie</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner la catégorie" />
                </SelectTrigger>
                <SelectContent>
                  {mockCategories.map((category) => (
                    <SelectItem key={category.id} value={category.name}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Montant (€)</Label>
              <Input id="amount" type="number" placeholder="0.00" step="0.01" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" />
            </div>
            <div className="space-y-2 col-span-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                placeholder="Description de la transaction"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="paymentMethod">Méthode de Paiement</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Espèces</SelectItem>
                  <SelectItem value="bank_transfer">Virement</SelectItem>
                  <SelectItem value="check">Chèque</SelectItem>
                  <SelectItem value="credit_card">Carte de crédit</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reference">Référence</Label>
              <Input id="reference" placeholder="Numéro de référence" />
            </div>
            <div className="space-y-2 col-span-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" placeholder="Notes additionnelles" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Annuler
            </Button>
            <Button>Enregistrer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Transaction Dialog */}
      {selectedTransaction && (
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Détails de la Transaction</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    ID Transaction
                  </p>
                  <p className="font-mono">{selectedTransaction.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Date
                  </p>
                  <p>{selectedTransaction.date.toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Type
                  </p>
                  <p>{getTypeBadge(selectedTransaction.type)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Statut
                  </p>
                  <p>{getStatusBadge(selectedTransaction.status)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Catégorie
                  </p>
                  <p>{selectedTransaction.category}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Sous-catégorie
                  </p>
                  <p>{selectedTransaction.subcategory || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Montant
                  </p>
                  <p
                    className={`text-lg font-semibold ${
                      selectedTransaction.type === "income"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {selectedTransaction.type === "income" ? "+" : "-"}
                    {formatCurrency(selectedTransaction.amount)}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Méthode de Paiement
                  </p>
                  <p>{selectedTransaction.paymentMethod}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Description
                </p>
                <p>{selectedTransaction.description}</p>
              </div>
              {selectedTransaction.reference && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Référence
                  </p>
                  <p className="font-mono">{selectedTransaction.reference}</p>
                </div>
              )}
              {selectedTransaction.notes && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Notes
                  </p>
                  <p className="text-sm bg-gray-50 p-2 rounded">
                    {selectedTransaction.notes}
                  </p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Créé par
                  </p>
                  <p>{selectedTransaction.createdBy}</p>
                </div>
                {selectedTransaction.approvedBy && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Approuvé par
                    </p>
                    <p>{selectedTransaction.approvedBy}</p>
                  </div>
                )}
              </div>
              {selectedTransaction.tags &&
                selectedTransaction.tags.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Tags
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {selectedTransaction.tags.map((tag, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsViewDialogOpen(false)}
              >
                Fermer
              </Button>
              <Button
                onClick={() => handleEditTransaction(selectedTransaction)}
              >
                Modifier
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Transaction Dialog */}
      {selectedTransaction && (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Modifier la Transaction</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-type">Type</Label>
                <Select defaultValue={selectedTransaction.type}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Recette</SelectItem>
                    <SelectItem value="expense">Dépense</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-category">Catégorie</Label>
                <Select defaultValue={selectedTransaction.category}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCategories.map((category) => (
                      <SelectItem key={category.id} value={category.name}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-amount">Montant (€)</Label>
                <Input
                  id="edit-amount"
                  type="number"
                  defaultValue={selectedTransaction.amount}
                  step="0.01"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-date">Date</Label>
                <Input
                  id="edit-date"
                  type="date"
                  defaultValue={
                    selectedTransaction.date.toISOString().split("T")[0]
                  }
                />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="edit-description">Description</Label>
                <Input
                  id="edit-description"
                  defaultValue={selectedTransaction.description}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status">Statut</Label>
                <Select defaultValue={selectedTransaction.status}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">En attente</SelectItem>
                    <SelectItem value="completed">Terminé</SelectItem>
                    <SelectItem value="cancelled">Annulé</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-paymentMethod">Méthode de Paiement</Label>
                <Select defaultValue={selectedTransaction.paymentMethod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Espèces</SelectItem>
                    <SelectItem value="bank_transfer">Virement</SelectItem>
                    <SelectItem value="check">Chèque</SelectItem>
                    <SelectItem value="credit_card">Carte de crédit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="edit-notes">Notes</Label>
                <Textarea
                  id="edit-notes"
                  defaultValue={selectedTransaction.notes}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
              >
                Annuler
              </Button>
              <Button>Enregistrer les Modifications</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Transaction Dialog */}
      {selectedTransaction && (
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Confirmer la Suppression</DialogTitle>
            </DialogHeader>
            <p className="text-center py-4">
              Êtes-vous sûr de vouloir supprimer la transaction{" "}
              <strong>{selectedTransaction.id}</strong> ? Cette action ne peut
              pas être annulée.
            </p>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsDeleteDialogOpen(false)}
              >
                Annuler
              </Button>
              <Button variant="destructive" onClick={confirmDelete}>
                Supprimer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default FinancialManagement;
