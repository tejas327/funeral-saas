import { StaffMember, Lead, Family, PriceListItem, Appointment, Stats } from '@/types'

export const staffMembers: StaffMember[] = [
  { id: '1', name: 'John Davidson', role: 'owner', email: 'john@serenitygardens.com', phone: '(555) 123-4567', isActive: true },
  { id: '2', name: 'Sarah Miller', role: 'director', email: 'sarah@serenitygardens.com', phone: '(555) 234-5678', isActive: true },
  { id: '3', name: 'Michael Chen', role: 'director', email: 'michael@serenitygardens.com', phone: '(555) 345-6789', isActive: true },
  { id: '4', name: 'Emily Rodriguez', role: 'staff', email: 'emily@serenitygardens.com', phone: '(555) 456-7890', isActive: true },
  { id: '5', name: 'David Thompson', role: 'admin', email: 'david@serenitygardens.com', phone: '(555) 567-8901', isActive: false },
]

export const leads: Lead[] = [
  { id: '1', firstName: 'Margaret', lastName: 'Johnson', email: 'm.johnson@email.com', phone: '(555) 111-2222', type: 'pre_need', status: 'new', serviceInterest: 'traditional', notes: 'Planning for parents, both 80+', assignedTo: '1', createdAt: '2024-01-15T09:00:00Z', nextFollowUp: '2024-01-18T14:00:00Z', estimatedValue: 12500 },
  { id: '2', firstName: 'Robert', lastName: 'Martinez', phone: '(555) 222-3333', type: 'at_need', status: 'contacted', serviceInterest: 'cremation', notes: 'Sister passed away yesterday', assignedTo: '2', createdAt: '2024-01-15T08:30:00Z', nextFollowUp: '2024-01-15T16:00:00Z', estimatedValue: 5800 },
  { id: '3', firstName: 'Linda', lastName: 'Crawford', email: 'lcrawford@email.com', phone: '(555) 333-4444', type: 'pre_need', status: 'qualified', serviceInterest: 'cremation', notes: 'Wants memorial service in spring', assignedTo: '3', createdAt: '2024-01-12T11:00:00Z', nextFollowUp: '2024-01-22T10:00:00Z', estimatedValue: 7200 },
  { id: '4', firstName: 'James', lastName: 'Wilson', phone: '(555) 444-5555', type: 'inquiry', status: 'contacted', serviceInterest: 'traditional', notes: 'Comparing with two other homes', assignedTo: '1', createdAt: '2024-01-14T15:30:00Z', nextFollowUp: '2024-01-19T09:00:00Z', estimatedValue: 9800 },
  { id: '5', firstName: 'Patricia', lastName: 'Anderson', email: 'panderson@email.com', phone: '(555) 555-6666', type: 'at_need', status: 'closed', serviceInterest: 'direct', notes: 'Service completed on Jan 13', assignedTo: '2', createdAt: '2024-01-10T08:00:00Z', estimatedValue: 3200 },
  { id: '6', firstName: 'Thomas', lastName: 'Brown', phone: '(555) 666-7777', type: 'pre_need', status: 'new', serviceInterest: 'traditional', notes: 'Veteran, interested in honors', assignedTo: '3', createdAt: '2024-01-15T13:45:00Z', nextFollowUp: '2024-01-20T11:00:00Z', estimatedValue: 11200 },
  { id: '7', firstName: 'Sandra', lastName: 'Lee', email: 'slee@email.com', phone: '(555) 777-8888', type: 'pre_need', status: 'qualified', serviceInterest: 'memorial', notes: 'Already selected casket', assignedTo: '2', createdAt: '2024-01-08T10:00:00Z', nextFollowUp: '2024-01-25T14:00:00Z', estimatedValue: 8500 },
  { id: '8', firstName: 'William', lastName: 'Garcia', phone: '(555) 888-9999', type: 'inquiry', status: 'new', serviceInterest: 'cremation', notes: 'Price shopping only', assignedTo: '4', createdAt: '2024-01-15T11:20:00Z', nextFollowUp: '2024-01-16T09:00:00Z', estimatedValue: 4500 },
  { id: '9', firstName: 'Barbara', lastName: 'Thompson', email: 'bthompson@email.com', phone: '(555) 999-0000', type: 'pre_need', status: 'closed', serviceInterest: 'traditional', notes: 'Prepaid contract signed', assignedTo: '1', createdAt: '2024-01-05T08:30:00Z', estimatedValue: 13500 },
  { id: '10', firstName: 'Charles', lastName: 'Davis', phone: '(555) 000-1111', type: 'at_need', status: 'contacted', serviceInterest: 'traditional', notes: 'Out of town family arriving Friday', assignedTo: '3', createdAt: '2024-01-14T20:00:00Z', nextFollowUp: '2024-01-16T08:00:00Z', estimatedValue: 11000 },
  { id: '11', firstName: 'Dorothy', lastName: 'Miller', email: 'dmiller@email.com', phone: '(555) 101-2020', type: 'pre_need', status: 'qualified', serviceInterest: 'cremation', notes: 'Emphasis on green/eco options', assignedTo: '2', createdAt: '2024-01-09T14:00:00Z', nextFollowUp: '2024-01-24T13:00:00Z', estimatedValue: 6800 },
  { id: '12', firstName: 'Richard', lastName: 'Taylor', phone: '(555) 202-3030', type: 'inquiry', status: 'new', serviceInterest: 'direct', notes: 'Second call for information', assignedTo: '4', createdAt: '2024-01-15T10:15:00Z', nextFollowUp: '2024-01-17T09:30:00Z', estimatedValue: 2800 },
]

export const families: Family[] = [
  { id: '1', name: 'Johnson Family', primaryContact: 'Michael Johnson', phone: '(555) 111-2222', email: 'mjohnson@email.com', caseNumber: 'SG-2024-0142', serviceType: 'traditional', status: 'service_date', serviceDate: '2024-01-20T14:00:00Z', staffAssigned: ['2', '4'], totalAmount: 12850, amountPaid: 8500, createdAt: '2024-01-12T00:00:00Z', documents: [{ id: 'd1', type: 'contract', name: 'Service Agreement.pdf', uploadedAt: '2024-01-13T00:00:00Z', uploadedBy: '2' }] },
  { id: '2', name: 'Martinez Memorial', primaryContact: 'Carlos Martinez', phone: '(555) 222-3333', caseNumber: 'SG-2024-0141', serviceType: 'memorial', status: 'scheduled', serviceDate: '2024-01-22T10:00:00Z', staffAssigned: ['2'], totalAmount: 7200, amountPaid: 3500, createdAt: '2024-01-14T00:00:00Z', documents: [{ id: 'd2', type: 'authorization', name: 'Cremation Authorization.pdf', uploadedAt: '2024-01-14T00:00:00Z', uploadedBy: '2' }] },
  { id: '3', name: 'Wilson Family', primaryContact: 'Richard Wilson', phone: '(555) 444-5555', email: 'rwilson@email.com', caseNumber: 'SG-2024-0140', serviceType: 'pre_need', status: 'planning', staffAssigned: ['1'], totalAmount: 11500, amountPaid: 0, createdAt: '2024-01-10T00:00:00Z', documents: [{ id: 'd3', type: 'price_list', name: 'GPL Acknowledgment.pdf', uploadedAt: '2024-01-10T00:00:00Z', uploadedBy: '1' }] },
  { id: '4', name: 'Garcia Family', primaryContact: 'Maria Garcia', phone: '(555) 888-9999', caseNumber: 'SG-2024-0139', serviceType: 'direct', status: 'completed', serviceDate: '2024-01-13T10:00:00Z', staffAssigned: ['3'], totalAmount: 3200, amountPaid: 3200, createdAt: '2024-01-11T00:00:00Z', documents: [{ id: 'd4', type: 'contract', name: 'Direct Cremation Agreement.pdf', uploadedAt: '2024-01-11T00:00:00Z', uploadedBy: '3' }] },
  { id: '5', name: 'Anderson Pre-Need', primaryContact: 'Patricia Anderson', phone: '(555) 555-6666', email: 'panderson@email.com', caseNumber: 'SG-2024-0138', serviceType: 'pre_need', status: 'completed', staffAssigned: ['2'], totalAmount: 8500, amountPaid: 8500, createdAt: '2023-12-15T00:00:00Z', documents: [{ id: 'd5', type: 'contract', name: 'Pre-Need Contract.pdf', uploadedAt: '2023-12-15T00:00:00Z', uploadedBy: '2' }, { id: 'd6', type: 'certificate', name: 'Death Certificate.pdf', uploadedAt: '2024-01-13T00:00:00Z', uploadedBy: '2' }] },
  { id: '6', name: 'Taylor Family', primaryContact: 'Jennifer Taylor', phone: '(555) 202-3030', caseNumber: 'SG-2024-0137', serviceType: 'traditional', status: 'pending', staffAssigned: ['1', '4'], totalAmount: 14200, amountPaid: 5000, createdAt: '2024-01-08T00:00:00Z', documents: [{ id: 'd7', type: 'contract', name: 'Funeral Agreement.pdf', uploadedAt: '2024-01-08T00:00:00Z', uploadedBy: '1' }] },
  { id: '7', name: 'Smith Memorial', primaryContact: 'Robert Smith', phone: '(555) 303-4040', caseNumber: 'SG-2024-0136', serviceType: 'cremation', status: 'service_date', serviceDate: '2024-01-19T09:00:00Z', staffAssigned: ['3'], totalAmount: 5400, amountPaid: 5400, createdAt: '2024-01-11T00:00:00Z', documents: [] },
  { id: '8', name: 'Brown Estate', primaryContact: 'Elizabeth Brown', phone: '(555) 404-5050', email: 'ebrown@email.com', caseNumber: 'SG-2024-0135', serviceType: 'memorial', status: 'scheduled', serviceDate: '2024-01-28T14:00:00Z', staffAssigned: ['2', '3'], totalAmount: 8900, amountPaid: 2500, createdAt: '2024-01-09T00:00:00Z', documents: [{ id: 'd8', type: 'contract', name: 'Memorial Service Agreement.pdf', uploadedAt: '2024-01-09T00:00:00Z', uploadedBy: '2' }] },
]

export const priceListItems: PriceListItem[] = [
  { id: '1', category: 'basic', name: 'Basic Services of Funeral Director and Staff', description: 'Includes counseling, arrangement conference, preparation and filing of documents', price: 2195, isRequired: true, isOnlyIfSelected: false },
  { id: '2', category: 'transport', name: 'Transfer of Remains to Funeral Home', description: 'Within 25 miles', price: 495, isRequired: false, isOnlyIfSelected: false },
  { id: '3', category: 'embalming', name: 'Embalming', description: 'Standard embalming and preparation', price: 895, isRequired: false, isOnlyIfSelected: false },
  { id: '4', category: 'facility', name: 'Use of Facilities for Viewing', description: 'Per day (4-hour block)', price: 395, isRequired: false, isOnlyIfSelected: false },
  { id: '5', category: 'facility', name: 'Use of Facilities for Funeral Ceremony', description: 'Service at funeral home', price: 495, isRequired: false, isOnlyIfSelected: false },
  { id: '6', category: 'transport', name: 'Hearse', description: 'Within 25 miles', price: 350, isRequired: false, isOnlyIfSelected: false },
  { id: '7', category: 'transport', name: 'Limousine', description: 'Within 25 miles', price: 295, isRequired: false, isOnlyIfSelected: false },
  { id: '8', category: 'burial', name: 'Immediate Burial', description: 'Direct burial without services', price: 2850, isRequired: false, isOnlyIfSelected: false },
  { id: '9', category: 'cremation', name: 'Direct Cremation', description: 'Cremation without services, basic urn included', price: 2195, isRequired: false, isOnlyIfSelected: false },
  { id: '10', category: 'cremation', name: 'Cremation with Memorial Service', description: 'Cremation with service at our facility', price: 3950, isRequired: false, isOnlyIfSelected: false },
]

export const appointments: Appointment[] = [
  { id: '1', time: '10:00 AM', name: 'Johnson Family', type: 'Arrangement Conference', status: 'confirmed', phone: '(555) 111-2222' },
  { id: '2', time: '2:30 PM', name: 'Martinez Family', type: 'Service Planning', status: 'pending', phone: '(555) 222-3333' },
  { id: '3', time: '4:00 PM', name: 'New Lead - Smith', type: 'Initial Contact', status: 'new', phone: '(555) 303-4040' },
]

export const stats: Stats = {
  newLeadsThisMonth: 23,
  pendingFollowUps: 8,
  revenueThisMonth: 84750,
  activeFamilies: 12,
}
