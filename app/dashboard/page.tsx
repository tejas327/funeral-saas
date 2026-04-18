'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Sidebar, MobileNav } from '@/components/sidebar'
import { StatsCard } from '@/components/stats-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { leads, appointments, stats, staffMembers } from '@/lib/data'
import { formatCurrency, formatDate } from '@/lib/utils'
import { 
  Plus, 
  Phone, 
  MessageSquare, 
  Clock, 
  Calendar, 
  TrendingUp, 
  Users, 
  DollarSign,
  ChevronRight,
  AlertCircle
} from 'lucide-react'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('today')
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new': return <Badge variant="gold">New</Badge>
      case 'contacted': return <Badge variant="blue">Contacted</Badge>
      case 'qualified': return <Badge variant="green">Qualified</Badge>
      case 'closed': return <Badge variant="secondary">Closed</Badge>
      case 'confirmed': return <Badge variant="green">Confirmed</Badge>
      case 'pending': return <Badge variant="amber">Pending</Badge>
      default: return <Badge variant="secondary">{status}</Badge>
    }
  }

  const recentLeads = leads.slice(0, 5)

  return (
    <div className="min-h-screen bg-slate-50 md:pl-64">
      <Sidebar />
      
      <main className="p-4 md:p-8 pb-24 md:pb-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-sm text-slate-500 mb-1">{formatDate(new Date())}</p>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Welcome back</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="hidden md:flex">
              <Calendar className="w-4 h-4 mr-2" />
              View Calendar
            </Button>
            <Avatar fallback="JD" size="md" className="bg-gold text-white" />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard
            title="New Leads"
            value={stats.newLeadsThisMonth}
            label="this month"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Pending Follow-ups"
            value={stats.pendingFollowUps}
            label="need attention"
            className="border-amber-200 bg-amber-50/50"
          />
          <StatsCard
            title="Revenue"
            value={formatCurrency(stats.revenueThisMonth)}
            label="this month"
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Active Families"
            value={stats.activeFamilies}
            label="in planning"
            trend={{ value: 3, isPositive: true }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Leads */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Leads</CardTitle>
                <CardDescription>Latest inquiries and contacts</CardDescription>
              </div>
              <Link href="/leads">
                <Button variant="ghost" size="sm" className="text-gold">
                  View all <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentLeads.map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <Avatar fallback={`${lead.firstName[0]}${lead.lastName[0]}`} size="sm" />
                      <div>
                        <p className="font-medium text-slate-900">
                          {lead.firstName} {lead.lastName}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Clock className="w-3 h-3" />
                          {formatDate(lead.createdAt)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-slate-900">
                          {lead.estimatedValue ? formatCurrency(lead.estimatedValue) : '-'}
                        </p>
                        <p className="text-xs text-slate-500">Est. value</p>
                      </div>
                      <div>
                        {getStatusBadge(lead.status)}
                      </div>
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
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Appointments and meetings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointments.map((apt) => (
                  <div key={apt.id} className="flex gap-4 p-4 border border-slate-100 rounded-lg">
                    <div className="text-center min-w-[60px]">
                      <p className="text-sm font-semibold text-slate-900">{apt.time}</p>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{apt.name}</p>
                      <p className="text-sm text-slate-500">{apt.type}</p>
                      <div className="mt-2">
                        {getStatusBadge(apt.status)}
                      </div>
                    </div>
                    {apt.phone && (
                      <Button size="icon" variant="ghost" className="h-8 w-8">
                        <Phone className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-gold/10 rounded-lg border border-gold/20">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Compliance Reminder</p>
                    <p className="text-sm text-slate-600 mt-1">
                      Your General Price List expires in 14 days. Review and update now.
                    </p>
                    <Link href="/price-lists">
                      <Button size="sm" variant="link" className="text-gold p-0 mt-2">
                        Update Price List
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-6 flex flex-col items-center text-center">
              <Plus className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">New Lead</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col items-center text-center">
              <Users className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">Add Family</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col items-center text-center">
              <DollarSign className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">Record Payment</span>
            </Button>
            <Button variant="outline" className="h-auto py-6 flex flex-col items-center text-center">
              <Calendar className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">Schedule</span>
            </Button>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  )
}
