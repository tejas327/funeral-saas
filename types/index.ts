export interface StaffMember {
  id: string
  name: string
  role: 'owner' | 'admin' | 'director' | 'staff'
  email: string
  phone: string
  avatar?: string
  isActive: boolean
}

export interface Lead {
  id: string
  firstName: string
  lastName: string
  email?: string
  phone: string
  type: 'individual' | 'family' | 'at_need' | 'inquiry'
  status: 'new' | 'contacted' | 'qualified' | 'closed'
  serviceInterest: 'traditional' | 'cremation' | 'memorial' | 'direct' | 'uncertain'
  notes?: string
  assignedTo?: string
  createdAt: string
  nextFollowUp?: string
  estimatedValue?: number
}

export interface Family {
  id: string
  name: string
  primaryContact: string
  phone: string
  email?: string
  caseNumber: string
  serviceType: 'traditional' | 'cremation' | 'memorial' | 'direct' | 'pre_need'
  status: 'planning' | 'scheduled' | 'service_date' | 'completed' | 'pending'
  serviceDate?: string
  staffAssigned: string[]
  totalAmount: number
  amountPaid: number
  documents: Document[]
  createdAt: string
}

export interface Document {
  id: string
  type: 'contract' | 'price_list' | 'authorization' | 'certificate' | 'other'
  name: string
  url?: string
  uploadedAt: string
  uploadedBy: string
}

export interface PriceListItem {
  id: string
  category: 'basic' | 'embalming' | 'transport' | 'facility' | 'merchandise' | 'cremation' | 'burial' | 'memorial' | 'staff' | 'cash_advance'
  name: string
  description?: string
  price: number
  isRequired: boolean
  isOnlyIfSelected: boolean
}

export interface PriceList {
  id: string
  name: string
  effectiveDate: string
  items: PriceListItem[]
  isActive: boolean
}

export interface ServicePackage {
  id: string
  name: string
  description: string
  totalPrice: number
  savingsDescription?: string
  items: { itemId: string; name: string; price: number }[]
}

export interface Appointment {
  id: string
  time: string
  name: string
  type: string
  status: 'confirmed' | 'pending' | 'new'
  phone?: string
}

export interface Stats {
  newLeadsThisMonth: number
  pendingFollowUps: number
  revenueThisMonth: number
  activeFamilies: number
}
