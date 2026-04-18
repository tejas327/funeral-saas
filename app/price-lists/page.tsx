'use client'

import { useState } from 'react'
import { Sidebar, MobileNav } from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { priceListItems } from '@/lib/data'
import { formatCurrency } from '@/lib/utils'
import { 
  Download, 
  Code, 
  Printer, 
  CheckCircle,
  AlertCircle,
  Plus,
  Edit
} from 'lucide-react'
import { cn } from '@/lib/utils'

const categories = [
  { id: 'basic', name: 'Basic Services', required: true },
  { id: 'transport', name: 'Transportation' },
  { id: 'embalming', name: 'Embalming & Preparation' },
  { id: 'facility', name: 'Facility Use' },
  { id: 'cremation', name: 'Cremation Services' },
  { id: 'burial', name: 'Burial Services' },
]

export default function PriceListsPage() {
  const [copied, setCopied] = useState(false)

  const embedCode = `<iframe 
  src="https://funeral-saas.vercel.app/embed/gpl/serenity-gardens" 
  width="100%" 
  height="800"
  style="border:none;"
  title="Serenity Gardens Price List"
></iframe>`

  const copyToClipboard = () => {
    navigator.clipboard.writeText(embedCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-slate-50 md:pl-64">
      <Sidebar />
      
      <main className="p-4 md:p-8 pb-24 md:pb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">General Price List</h1>
            <p className="text-slate-500 mt-1">FTC-compliant pricing transparency</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
            <Button className="bg-gold hover:bg-gold-dark">
              <Plus className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </div>
        </div>

        {/* Compliance Status */}
        <Card className="mb-6 border-green-200 bg-green-50/50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-green-800">FTC Compliant</p>
                <p className="text-sm text-green-700 mt-1">
                  Your General Price List is complete and up-to-date. Last updated: January 15, 2024.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Price List */}
          <div className="lg:col-span-2 space-y-6">
            {categories.map((category) => {
              const items = priceListItems.filter(item => item.category === category.id)
              if (items.length === 0) return null
              
              return (
                <Card key={category.id}>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <CardTitle>{category.name}</CardTitle>
                      {category.required && (
                        <Badge variant="secondary" className="text-xs">FTC Required</Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="divide-y divide-slate-100">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-start justify-between py-4 first:pt-0">
                          <div>
                            <p className="font-medium text-slate-900">{item.name}</p>
                            {item.description && (
                              <p className="text-sm text-slate-500 mt-1">{item.description}</p>
                            )}
                            {item.isRequired && <Badge variant="gold" className="mt-2 text-xs">Required</Badge>}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">{formatCurrency(item.price)}</span>
                            <Button size="icon" variant="ghost" className="h-8 w-8">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Embed Code</CardTitle>
                <CardDescription>Add this to your website</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-900 rounded-lg p-4 font-mono text-xs text-slate-300 overflow-x-auto">
                  <pre>{embedCode}</pre>
                </div>
                <Button 
                  className={cn(
                    "w-full mt-4",
                    copied ? "bg-green-600 hover:bg-green-700" : "bg-gold hover:bg-gold-dark"
                  )}
                  onClick={copyToClipboard}
                >
                  <Code className="w-4 h-4 mr-2" />
                  {copied ? 'Copied!' : 'Copy Embed Code'}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Required Disclosures</CardTitle>
                <CardDescription>16 FTC-required statements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Consumers may choose only the goods and services desired</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Embalming may not be required by law</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Caskets for direct cremation are available</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-500">View all 16 disclosures</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  )
}
