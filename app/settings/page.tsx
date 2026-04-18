'use client'

import { Sidebar, MobileNav } from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { staffMembers } from '@/lib/data'
import { Avatar } from '@/components/ui/avatar'
import { 
  Save,
  Plus,
  CreditCard,
  Calendar,
  Mail,
  CheckCircle,
  User
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-slate-50 md:pl-64">
      <Sidebar />
      
      <main className="p-4 md:p-8 pb-24 md:pb-8">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Settings</h1>
          <p className="text-slate-500 mt-1">Manage your funeral home profile and team</p>
        </div>

        <div className="max-w-3xl space-y-6">
          {/* Profile Card */}
          <Card>
            <CardHeader>
              <CardTitle>Funeral Home Profile</CardTitle>
              <CardDescription>Your business information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-slate-900 rounded-xl flex items-center justify-center">
                  <span className="text-gold text-2xl font-bold">SG</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-lg">Serenity Gardens</p>
                  <p className="text-sm text-slate-500">License #FD-2847</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Business Name</label>
                  <Input defaultValue="Serenity Gardens Funeral Home" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">License Number</label>
                  <Input defaultValue="FD-2847" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Phone</label>
                  <Input defaultValue="(555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Email</label>
                  <Input defaultValue="info@serenitygardens.com" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-slate-700">Address</label>
                  <Input defaultValue="1234 Peaceful Lane, Somerville, TX 77879" />
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-gold hover:bg-gold-dark">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Staff Management */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Staff & Access</CardTitle>
                <CardDescription>Manage team members</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Staff
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {staffMembers.map((staff) => (
                  <div key={staff.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar fallback={staff.name} size="md" />
                      <div>
                        <p className="font-medium text-slate-900">{staff.name}</p>
                        <p className="text-sm text-slate-500 capitalize">{staff.role.replace('_', ' ')} • {staff.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={staff.isActive ? 'green' : 'secondary'}>
                        {staff.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                      <Button size="icon" variant="ghost" className="h-8 w-8">
                        <User className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Integrations */}
          <Card>
            <CardHeader>
              <CardTitle>Integrations</CardTitle>
              <CardDescription>Connected services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { icon: CreditCard, name: 'Stripe', desc: 'Payments • Active', status: 'green', color: '#635BFF' },
                  { icon: Calendar, name: 'Google Calendar', desc: 'Scheduling • Connected', status: 'green', color: '#4285F4' },
                  { icon: Mail, name: 'Mailchimp', desc: 'Email • Disconnected', status: 'secondary', color: '#FFE01B' },
                ].map((integration) => (
                  <div key={integration.name} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
                        style={{ backgroundColor: integration.color }}
                      >
                        <integration.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{integration.name}</p>
                        <p className="text-sm text-slate-500">{integration.desc}</p>
                      </div>
                    </div>
                    {integration.status === 'green' ? (
                      <Badge variant="green" className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Connected
                      </Badge>
                    ) : (
                      <Button size="sm" variant="outline">Connect</Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <MobileNav />
    </div>
  )
}
