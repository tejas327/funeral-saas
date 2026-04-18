'use client'

import { Sidebar, MobileNav } from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { families } from '@/lib/data'
import { formatCurrency, formatDate } from '@/lib/utils'
import Link from 'next/link'
import {
  Users,
  Plus,
  Calendar,
  DollarSign,
  FileText,
  ChevronRight,
  Search
} from 'lucide-react'
import { Input } from '@/components/ui/input'

export default function FamiliesPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'planning': return <Badge variant="blue">Planning</Badge>
      case 'scheduled': return <Badge variant="gold">Scheduled</Badge>
      case 'service_date': return <Badge variant="amber">Service Date Set</Badge>
      case 'completed': return <Badge variant="green">Completed</Badge>
      case 'pending': return <Badge variant="secondary">Pending</Badge>
      default: return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 md:pl-64">
      <Sidebar />
      
      <main className="p-4 md:p-8 pb-24 md:pb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Families</h1>
            <p className="text-slate-500 mt-1">Active cases and service arrangements</p>
          </div>
          <Button className="bg-gold hover:bg-gold-dark">
            <Plus className="w-4 h-4 mr-2" />
            New Case
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {families.map((family) => (
            <Card key={family.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-gold font-bold text-lg">
                    {family.name[0]}
                  </div>
                  {getStatusBadge(family.status)}
                </div>
                <CardTitle className="text-lg mt-2">{family.name}</CardTitle>
                <p className="text-sm text-slate-500">Case #{family.caseNumber}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users className="w-4 h-4 text-slate-400" />
                    {family.primaryContact}
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    {family.serviceDate ? formatDate(family.serviceDate) : 'Not scheduled'}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <DollarSign className="w-4 h-4 text-slate-400" />
                    <span className="font-medium text-slate-900">
                      {formatCurrency(family.amountPaid)}
                    </span>
                    <span className="text-slate-400">/ {formatCurrency(family.totalAmount)}</span>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-500 capitalize">{family.serviceType.replace('_', ' ')}</span>
                      <Button variant="ghost" size="sm" className="text-gold h-auto py-1">
                        View <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      <MobileNav />
    </div>
  )
}
