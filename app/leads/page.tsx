'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Sidebar, MobileNav } from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { leads } from '@/lib/data'
import { formatCurrency, formatDate } from '@/lib/utils'
import { 
  Search, 
  Filter, 
  Phone, 
  MessageSquare, 
  Mail,
  Plus,
  ChevronRight,
  ChevronDown
} from 'lucide-react'
import { cn } from '@/lib/utils'

const statusColumns = [
  { id: 'new', title: 'New', color: 'gold' },
  { id: 'contacted', title: 'Contacted', color: 'blue' },
  { id: 'qualified', title: 'Qualified', color: 'green' },
  { id: 'closed', title: 'Closed', color: 'secondary' },
]

export default function LeadsPage() {
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredLeads = leads.filter(lead => 
    `${lead.firstName} ${lead.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.phone.includes(searchQuery) ||
    (lead.email && lead.email.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new': return <Badge variant="gold">New</Badge>
      case 'contacted': return <Badge variant="blue">Contacted</Badge>
      case 'qualified': return <Badge variant="green">Qualified</Badge>
      case 'closed': return <Badge variant="secondary">Closed</Badge>
      default: return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 md:pl-64">
      <Sidebar />
      
      <main className="p-4 md:p-8 pb-24 md:pb-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Leads</h1>
            <p className="text-slate-500 mt-1">Manage inquiries and pre-need contacts</p>
          </div>
          <Button className="bg-gold hover:bg-gold-dark">
            <Plus className="w-4 h-4 mr-2" />
            Add New Lead
          </Button>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search leads by name, phone, or email..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                  <ChevronDown className="w-4 h-4" />
                </Button>
                <div className="flex border border-slate-200 rounded-md overflow-hidden">
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className={cn(
                      "rounded-none",
                      viewMode === 'list' && 'bg-slate-900'
                    )}
                  >
                    List
                  </Button>
                  <Button
                    variant={viewMode === 'kanban' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('kanban')}
                    className={cn(
                      "rounded-none",
                      viewMode === 'kanban' && 'bg-slate-900'
                    )}
                  >
                    Board
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leads List */}
        {viewMode === 'list' ? (
          <div className="space-y-4">
            {filteredLeads.map((lead) => (
              <Card key={lead.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Avatar fallback={`${lead.firstName[0]}${lead.lastName[0]}`} />
                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {lead.firstName} {lead.lastName}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 mt-1">
                          <span className="flex items-center gap-1">
                            {lead.serviceInterest === 'traditional' && '🏛️ Traditional'}
                            {lead.serviceInterest === 'cremation' && '🔥 Cremation'}
                            {lead.serviceInterest === 'memorial' && '🌸 Memorial'}
                            {lead.serviceInterest === 'direct' && '✨ Direct'}
                            {lead.serviceInterest === 'uncertain' && '❓ Uncertain'}
                          </span>
                          <span>{formatDate(lead.createdAt)}</span>
                          {lead.nextFollowUp && (
                            <span className="text-amber-600">Follow-up: {formatDate(lead.nextFollowUp)}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-4">
                      <div className="text-right">
                        <p className="text-lg font-semibold text-slate-900">
                          {lead.estimatedValue ? formatCurrency(lead.estimatedValue) : '-'}
                        </p>
                        <p className="text-sm text-slate-500">Est. value</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(lead.status)}
                        <div className="flex gap-1">
                          <Button size="icon" variant="ghost" className="h-8 w-8">
                            <Phone className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8 w-8">
                            <MessageSquare className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  {lead.notes && (
                    <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                      <p className="text-sm text-slate-600">{lead.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* Kanban View */
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {statusColumns.map((column) => (
              <div key={column.id} className="bg-slate-100 rounded-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900">{column.title}</h3>
                  <Badge variant={column.color as any}>
                    {leads.filter(l => l.status === column.id).length}
                  </Badge>
                </div>
                <div className="space-y-3">
                  {filteredLeads
                    .filter(lead => lead.status === column.id)
                    .map((lead) => (
                      <Card key={lead.id} className="cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <Avatar fallback={`${lead.firstName[0]}${lead.lastName[0]}`} size="sm" />
                            <span className="text-xs text-slate-500">{formatDate(lead.createdAt)}</span>
                          </div>
                          <h4 className="font-medium text-slate-900 mb-1">
                            {lead.firstName} {lead.lastName}
                          </h4>
                          <p className="text-sm text-slate-500 capitalize mb-2">{lead.serviceInterest}</p>
                          <p className="text-sm font-semibold text-slate-900">
                            {lead.estimatedValue ? formatCurrency(lead.estimatedValue) : '-'}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <MobileNav />
    </div>
  )
}
