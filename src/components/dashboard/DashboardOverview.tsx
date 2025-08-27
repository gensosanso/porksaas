import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  CalendarIcon,
  UsersIcon,
  UserIcon,
  HeartPulseIcon,
  TrendingUpIcon,
  AlertCircleIcon,
  DollarSignIcon,
  CreditCardIcon,
} from "lucide-react";

interface DashboardOverviewProps {
  totalAnimals?: number;
  maleCount?: number;
  femaleCount?: number;
  pregnantCount?: number;
  targetAnimals?: number;
  projectedDate?: Date;
  healthAlerts?: number;
  monthlyRevenue?: number;
  monthlyExpenses?: number;
  monthlyProfit?: number;
}

const DashboardOverview = ({
  totalAnimals = 5,
  maleCount = 3,
  femaleCount = 2,
  pregnantCount = 0,
  targetAnimals = 1000,
  projectedDate = new Date(
    new Date().setFullYear(new Date().getFullYear() + 4),
  ),
  healthAlerts = 0,
  monthlyRevenue = 8500,
  monthlyExpenses = 6200,
  monthlyProfit = 2300,
}: DashboardOverviewProps) => {
  // Calculate progress percentage
  const progressPercentage = Math.round((totalAnimals / targetAnimals) * 100);

  // Format projected date
  const formattedDate = projectedDate.toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
  });

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 w-full">
      <div className="flex flex-col space-y-6">
        {/* Main KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Animaux
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <UsersIcon className="h-5 w-5 text-primary mr-2" />
                <span className="text-2xl font-bold">{totalAnimals}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Répartition
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <UserIcon className="h-5 w-5 text-blue-500 mr-1" />
                  <span className="text-lg font-semibold">{maleCount}</span>
                </div>
                <Separator orientation="vertical" className="h-8 mx-4" />
                <div className="flex items-center">
                  <UserIcon className="h-5 w-5 text-pink-500 mr-1" />
                  <span className="text-lg font-semibold">{femaleCount}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Truies Gestantes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <HeartPulseIcon className="h-5 w-5 text-pink-500 mr-2" />
                <span className="text-2xl font-bold">{pregnantCount}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Alertes Santé
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <AlertCircleIcon className="h-5 w-5 text-red-500 mr-2" />
                <span className="text-2xl font-bold">{healthAlerts}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Bénéfice Mensuel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <DollarSignIcon
                  className={`h-5 w-5 mr-2 ${monthlyProfit >= 0 ? "text-green-500" : "text-red-500"}`}
                />
                <span
                  className={`text-2xl font-bold ${monthlyProfit >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {formatCurrency(monthlyProfit)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Recettes: {formatCurrency(monthlyRevenue)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Progress Toward Goal */}
        <Card>
          <CardHeader>
            <CardTitle>Progression vers l'objectif</CardTitle>
            <CardDescription>
              Objectif: {totalAnimals} sur {targetAnimals} animaux
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Progress value={progressPercentage} className="h-2" />

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <TrendingUpIcon className="h-4 w-4 text-primary mr-1" />
                  <span>{progressPercentage}% complété</span>
                </div>
                <div className="flex items-center">
                  <CalendarIcon className="h-4 w-4 text-muted-foreground mr-1" />
                  <span>Projection: {formattedDate}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Financière</CardTitle>
              <CardDescription>
                Résumé des revenus et dépenses du mois
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Recettes</span>
                  <span className="text-lg font-semibold text-green-600">
                    {formatCurrency(monthlyRevenue)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Dépenses</span>
                  <span className="text-lg font-semibold text-red-600">
                    {formatCurrency(monthlyExpenses)}
                  </span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Bénéfice Net</span>
                    <span
                      className={`text-xl font-bold ${monthlyProfit >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {formatCurrency(monthlyProfit)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Taux de croissance</CardTitle>
              <CardDescription>
                Basé sur les naissances et la reproduction planifiée
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[100px] flex items-center justify-center border border-dashed rounded-md">
                <p className="text-muted-foreground">
                  Graphique de croissance à venir
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
