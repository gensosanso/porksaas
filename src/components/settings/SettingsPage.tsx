import React, { useState } from "react";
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
  User,
  Shield,
  Database,
  Palette,
  Globe,
  Save,
  RefreshCw,
  Download,
  Upload,
  Trash2,
  Eye,
  EyeOff,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

const SettingsPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
    breeding: true,
    health: true,
    financial: false,
  });

  const [farmSettings, setFarmSettings] = useState({
    name: "Ferme Dupont",
    address: "123 Route de la Campagne, 12345 Ville",
    phone: "+33 1 23 45 67 89",
    email: "contact@fermedupont.fr",
    currency: "EUR",
    language: "fr",
    timezone: "Europe/Paris",
    maxAnimalsPerEnclosure: 10,
    breedingSeasonStart: "03-01",
    breedingSeasonEnd: "11-30",
    vaccinationReminder: 30,
  });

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
          <h1 className="text-xl font-bold">Settings</h1>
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
                className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
              >
                <DollarSign className="h-5 w-5" />
                Finances
              </Link>
              <Link
                to="/settings"
                className="flex items-center gap-2 p-2 rounded-md hover:bg-accent bg-accent"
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
              className="flex items-center gap-2 p-2 rounded-md hover:bg-accent"
            >
              <DollarSign className="h-5 w-5" />
              Finances
            </Link>
            <Link
              to="/settings"
              className="flex items-center gap-2 p-2 rounded-md hover:bg-accent bg-accent"
            >
              <Settings className="h-5 w-5" />
              Settings
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Link to="/" className="md:hidden">
                  <Button variant="ghost" size="icon">
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                </Link>
                <h1 className="text-3xl font-bold">Settings</h1>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
                <Button>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </div>

            <Tabs defaultValue="general" className="space-y-6">
              <TabsList className="grid grid-cols-5 w-full max-w-2xl">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="farm">Farm</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="data">Data</TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      User Profile
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" defaultValue="Jean" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" defaultValue="Dupont" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        defaultValue="jean.dupont@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" defaultValue="+33 1 23 45 67 89" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-5 w-5" />
                      Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="language">Language</Label>
                        <Select defaultValue="fr">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fr">Français</SelectItem>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="es">Español</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="timezone">Timezone</Label>
                        <Select defaultValue="Europe/Paris">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Europe/Paris">
                              Europe/Paris
                            </SelectItem>
                            <SelectItem value="Europe/London">
                              Europe/London
                            </SelectItem>
                            <SelectItem value="America/New_York">
                              America/New_York
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Select defaultValue="EUR">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="EUR">EUR (€)</SelectItem>
                          <SelectItem value="USD">USD ($)</SelectItem>
                          <SelectItem value="GBP">GBP (£)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="farm" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Farm Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="farmName">Farm Name</Label>
                      <Input
                        id="farmName"
                        defaultValue={farmSettings.name}
                        onChange={(e) =>
                          setFarmSettings({
                            ...farmSettings,
                            name: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="farmAddress">Address</Label>
                      <Textarea
                        id="farmAddress"
                        defaultValue={farmSettings.address}
                        onChange={(e) =>
                          setFarmSettings({
                            ...farmSettings,
                            address: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="farmPhone">Phone</Label>
                        <Input
                          id="farmPhone"
                          defaultValue={farmSettings.phone}
                          onChange={(e) =>
                            setFarmSettings({
                              ...farmSettings,
                              phone: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="farmEmail">Email</Label>
                        <Input
                          id="farmEmail"
                          type="email"
                          defaultValue={farmSettings.email}
                          onChange={(e) =>
                            setFarmSettings({
                              ...farmSettings,
                              email: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Farm Configuration</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="maxAnimals">
                        Maximum Animals per Enclosure
                      </Label>
                      <Input
                        id="maxAnimals"
                        type="number"
                        defaultValue={farmSettings.maxAnimalsPerEnclosure}
                        onChange={(e) =>
                          setFarmSettings({
                            ...farmSettings,
                            maxAnimalsPerEnclosure: parseInt(e.target.value),
                          })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="breedingStart">
                          Breeding Season Start
                        </Label>
                        <Input
                          id="breedingStart"
                          type="date"
                          defaultValue={`2024-${farmSettings.breedingSeasonStart}`}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="breedingEnd">Breeding Season End</Label>
                        <Input
                          id="breedingEnd"
                          type="date"
                          defaultValue={`2024-${farmSettings.breedingSeasonEnd}`}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vaccinationReminder">
                        Vaccination Reminder (days before)
                      </Label>
                      <Input
                        id="vaccinationReminder"
                        type="number"
                        defaultValue={farmSettings.vaccinationReminder}
                        onChange={(e) =>
                          setFarmSettings({
                            ...farmSettings,
                            vaccinationReminder: parseInt(e.target.value),
                          })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Notification Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Email Notifications</p>
                          <p className="text-sm text-muted-foreground">
                            Receive notifications via email
                          </p>
                        </div>
                        <Switch
                          checked={notifications.email}
                          onCheckedChange={(checked) =>
                            setNotifications({
                              ...notifications,
                              email: checked,
                            })
                          }
                        />
                      </div>
                      <Separator />
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Push Notifications</p>
                          <p className="text-sm text-muted-foreground">
                            Receive push notifications in browser
                          </p>
                        </div>
                        <Switch
                          checked={notifications.push}
                          onCheckedChange={(checked) =>
                            setNotifications({
                              ...notifications,
                              push: checked,
                            })
                          }
                        />
                      </div>
                      <Separator />
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">SMS Notifications</p>
                          <p className="text-sm text-muted-foreground">
                            Receive notifications via SMS
                          </p>
                        </div>
                        <Switch
                          checked={notifications.sms}
                          onCheckedChange={(checked) =>
                            setNotifications({ ...notifications, sms: checked })
                          }
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium">Notification Categories</h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Breeding Alerts</p>
                            <p className="text-sm text-muted-foreground">
                              Breeding recommendations and schedules
                            </p>
                          </div>
                          <Switch
                            checked={notifications.breeding}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                breeding: checked,
                              })
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Health Reminders</p>
                            <p className="text-sm text-muted-foreground">
                              Vaccination and health check reminders
                            </p>
                          </div>
                          <Switch
                            checked={notifications.health}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                health: checked,
                              })
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Financial Reports</p>
                            <p className="text-sm text-muted-foreground">
                              Monthly financial summaries and budget alerts
                            </p>
                          </div>
                          <Switch
                            checked={notifications.financial}
                            onCheckedChange={(checked) =>
                              setNotifications({
                                ...notifications,
                                financial: checked,
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Security Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <div className="relative">
                        <Input
                          id="currentPassword"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter current password"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-2 top-1/2 -translate-y-1/2"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder="Enter new password"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">
                        Confirm New Password
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm new password"
                      />
                    </div>
                    <Button className="w-full">Update Password</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Session Management</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Active Sessions</p>
                        <p className="text-sm text-muted-foreground">
                          You are currently signed in on 2 devices
                        </p>
                      </div>
                      <Badge variant="outline">2 Active</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">Chrome on Windows</p>
                          <p className="text-sm text-muted-foreground">
                            Current session • Paris, France
                          </p>
                        </div>
                        <Badge className="bg-green-500">Current</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">Safari on iPhone</p>
                          <p className="text-sm text-muted-foreground">
                            Last active 2 hours ago • Paris, France
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          Revoke
                        </Button>
                      </div>
                    </div>
                    <Button variant="destructive" className="w-full">
                      Sign Out All Devices
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="data" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="h-5 w-5" />
                      Data Management
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium">Export Data</h4>
                        <p className="text-sm text-muted-foreground">
                          Download all your farm data as CSV or JSON
                        </p>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Export CSV
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Export JSON
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-medium">Import Data</h4>
                        <p className="text-sm text-muted-foreground">
                          Import data from CSV files
                        </p>
                        <Button variant="outline" size="sm">
                          <Upload className="mr-2 h-4 w-4" />
                          Import CSV
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Backup & Restore</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-medium">Automatic Backups</h4>
                      <p className="text-sm text-muted-foreground">
                        Last backup: Today at 3:00 AM
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">
                          Enable automatic daily backups
                        </span>
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <h4 className="font-medium">Manual Backup</h4>
                      <p className="text-sm text-muted-foreground">
                        Create a backup of all your data right now
                      </p>
                      <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Create Backup
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-red-200">
                  <CardHeader>
                    <CardTitle className="text-red-600 flex items-center gap-2">
                      <Trash2 className="h-5 w-5" />
                      Danger Zone
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-medium text-red-600">
                        Delete All Data
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Permanently delete all farm data. This action cannot be
                        undone.
                      </p>
                      <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete All Data
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SettingsPage;
