import React from "react";
import { Link } from "react-router-dom";
import {
  Home,
  PiggyBank,
  Dna,
  Box,
  Bell,
  Settings,
  Menu,
  DollarSign,
  ArrowLeft,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import FinancialManagement from "./FinancialManagement";

const FinancePage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Navigation */}
      <div className="md:hidden flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <Link to="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Finances</h1>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <nav className="flex flex-col gap-4 mt-8">
              <Link
                to="/"
                className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
              >
                <Home className="h-5 w-5" />
                Dashboard
              </Link>
              <Link
                to="/animals"
                className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
              >
                <PiggyBank className="h-5 w-5" />
                Animals
              </Link>
              <Link
                to="/breeding"
                className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
              >
                <Dna className="h-5 w-5" />
                Breeding
              </Link>
              <Link
                to="/enclosures"
                className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
              >
                <Box className="h-5 w-5" />
                Enclosures
              </Link>
              <Link
                to="/financial"
                className="flex items-center gap-2 p-2 rounded-md hover:bg-accent bg-accent"
              >
                <DollarSign className="h-5 w-5" />
                Finances
              </Link>
              <Link
                to="/settings"
                className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
              >
                <Settings className="h-5 w-5" />
                Settings
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 border-r h-screen sticky top-0 p-4">
          <div className="mb-8">
            <h1 className="text-2xl font-bold">Pig Farm Manager</h1>
          </div>
          <nav className="flex flex-col gap-2">
            <Link
              to="/"
              className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
            >
              <Home className="h-5 w-5" />
              Dashboard
            </Link>
            <Link
              to="/animals"
              className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
            >
              <PiggyBank className="h-5 w-5" />
              Animals
            </Link>
            <Link
              to="/breeding"
              className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
            >
              <Dna className="h-5 w-5" />
              Breeding
            </Link>
            <Link
              to="/enclosures"
              className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
            >
              <Box className="h-5 w-5" />
              Enclosures
            </Link>
            <Link
              to="/financial"
              className="flex items-center gap-2 p-2 rounded-md hover:bg-accent bg-accent"
            >
              <DollarSign className="h-5 w-5" />
              Finances
            </Link>
            <Link
              to="/settings"
              className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
            >
              <Settings className="h-5 w-5" />
              Settings
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Link to="/" className="md:hidden">
                  <Button variant="ghost" size="icon">
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                </Link>
                <h1 className="text-3xl font-bold">Financial Management</h1>
              </div>
            </div>

            <FinancialManagement />
          </div>
        </main>
      </div>
    </div>
  );
};

export default FinancePage;
