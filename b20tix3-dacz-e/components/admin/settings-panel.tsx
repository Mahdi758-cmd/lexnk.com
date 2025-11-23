"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { getSettings, saveSettings, logout, type Settings } from "@/lib/store"
import { Upload, ImageIcon, LogOut, Moon, Sun, CreditCard } from "lucide-react"

interface SettingsPanelProps {
  onUpdate: () => void
}

export function SettingsPanel({ onUpdate }: SettingsPanelProps) {
  const [settings, setSettings] = useState<Settings>(getSettings())
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    setLogoPreview(settings.logo)
    // Apply theme to document
    document.documentElement.classList.toggle("dark", settings.theme === "dark")
  }, [settings])

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setLogoPreview(result)
        const updatedSettings = { ...settings, logo: result }
        setSettings(updatedSettings)
        saveSettings(updatedSettings)
        onUpdate()
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSiteNameChange = (name: string) => {
    const updatedSettings = { ...settings, siteName: name }
    setSettings(updatedSettings)
    saveSettings(updatedSettings)
    onUpdate()
  }

  const handleCurrencyChange = (currency: string) => {
    const updatedSettings = { ...settings, currency }
    setSettings(updatedSettings)
    saveSettings(updatedSettings)
    onUpdate()
  }

  const handleThemeToggle = () => {
    const newTheme = settings.theme === "light" ? "dark" : "light"
    const updatedSettings = { ...settings, theme: newTheme }
    setSettings(updatedSettings)
    saveSettings(updatedSettings)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
    onUpdate()
  }

  const handlePaymentChange = (key: "orangeMoney" | "africellMoney", value: string) => {
    const updatedSettings = { ...settings, [key]: value }
    setSettings(updatedSettings)
    saveSettings(updatedSettings)
    onUpdate()
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <div className="space-y-6">
      <Card className="border-2 border-purple-200 dark:border-purple-800">
        <CardHeader>
          <CardTitle>Store Logo</CardTitle>
          <CardDescription>Upload your store logo (displayed in circular form)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-6">
            {/* Logo Preview Circle */}
            <div className="flex-shrink-0">
              {logoPreview ? (
                <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-purple-600 bg-white shadow-lg">
                  <img src={logoPreview || "/placeholder.svg"} alt="Logo" className="h-full w-full object-cover" />
                </div>
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-dashed border-purple-300 bg-purple-50">
                  <ImageIcon className="h-8 w-8 text-purple-400" />
                </div>
              )}
            </div>

            {/* Upload Button */}
            <div className="flex-1">
              <Label htmlFor="logo-upload" className="cursor-pointer">
                <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-purple-300 bg-purple-50 dark:bg-purple-900/20 p-4 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
                  <Upload className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="font-medium text-purple-700 dark:text-purple-300">Click to upload logo</p>
                    <p className="text-sm text-purple-500">PNG, JPG up to 5MB</p>
                  </div>
                </div>
              </Label>
              <Input id="logo-upload" type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle>Store Information</CardTitle>
          <CardDescription>Manage your store details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="siteName">Store Name</Label>
            <Input
              id="siteName"
              value={settings.siteName}
              onChange={(e) => handleSiteNameChange(e.target.value)}
              placeholder="Enter store name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="currency">Currency Symbol</Label>
            <Input
              id="currency"
              value={settings.currency}
              onChange={(e) => handleCurrencyChange(e.target.value)}
              placeholder="Nle"
              maxLength={5}
            />
            <p className="text-sm text-muted-foreground">
              Enter the currency symbol (e.g., Nle for New Leones, $ for Dollar)
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-orange-200 dark:border-orange-800">
        <CardHeader>
          <CardTitle>Payment Methods</CardTitle>
          <CardDescription>Configure payment numbers for customers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="orangeMoney">Orange Money Number</Label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-3 h-4 w-4 text-orange-500" />
              <Input
                id="orangeMoney"
                value={settings.orangeMoney || ""}
                onChange={(e) => handlePaymentChange("orangeMoney", e.target.value)}
                placeholder="+232 76 000 000"
                className="pl-9"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="africellMoney">Africell Money Number</Label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-3 h-4 w-4 text-red-500" />
              <Input
                id="africellMoney"
                value={settings.africellMoney || ""}
                onChange={(e) => handlePaymentChange("africellMoney", e.target.value)}
                placeholder="+232 77 000 000"
                className="pl-9"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-pink-200 dark:border-pink-800">
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Customize your admin experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <div className="flex items-center gap-3">
              {settings.theme === "light" ? (
                <Sun className="h-5 w-5 text-yellow-600" />
              ) : (
                <Moon className="h-5 w-5 text-blue-600" />
              )}
              <div>
                <p className="font-medium">Theme</p>
                <p className="text-sm text-muted-foreground">
                  {settings.theme === "light" ? "Light Mode" : "Dark Mode"}
                </p>
              </div>
            </div>
            <Button onClick={handleThemeToggle} variant="outline">
              Toggle Theme
            </Button>
          </div>

          <div className="pt-4 border-t">
            <Button onClick={handleLogout} variant="destructive" className="w-full">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
