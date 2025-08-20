// Mock database for testing when PostgreSQL is not available
interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

// In-memory storage
let contacts: Contact[] = [
  {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+91 98765 43210",
    message: "Hi, I'm interested in your Miracle Billing Software. Can you please provide more information about pricing and features?",
    status: "new",
    createdAt: new Date("2024-01-20T10:30:00Z"),
    updatedAt: new Date("2024-01-20T10:30:00Z")
  },
  {
    id: 2,
    firstName: "Sarah",
    lastName: "Smith",
    email: "sarah.smith@business.com",
    phone: "+91 87654 32109",
    message: "We are looking for a comprehensive accounting solution for our textile business. Does Miracle Software have industry-specific features?",
    status: "in-progress",
    createdAt: new Date("2024-01-19T14:15:00Z"),
    updatedAt: new Date("2024-01-19T16:45:00Z")
  },
  {
    id: 3,
    firstName: "Rajesh",
    lastName: "Patel",
    email: "rajesh.patel@mandi.com",
    phone: "+91 76543 21098",
    message: "I need information about Miracle Mandi software for agricultural market management. Please send me the brochure and pricing details.",
    status: "completed",
    createdAt: new Date("2024-01-18T09:20:00Z"),
    updatedAt: new Date("2024-01-18T11:30:00Z")
  }
];
let nextId = 4;

export async function initMockDatabase() {
  console.log('Mock database initialized successfully');
  return Promise.resolve();
}

export async function submitMockContactForm(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
}) {
  console.log('submitMockContactForm called with data:', data);
  console.log('Current contacts before submission:', contacts.length);
  
  const contact: Contact = {
    id: nextId++,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
    message: data.message,
    status: 'new',
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  contacts.push(contact);
  
  console.log(`Mock contact form submitted successfully - ID: ${contact.id}, Email: ${contact.email}`);
  console.log('Current contacts in mock database after submission:', contacts.length);
  console.log('All contacts:', contacts);
  
  return {
    id: contact.id,
    created_at: contact.createdAt
  };
}

export async function getAllMockContacts() {
  console.log('Getting all mock contacts, total:', contacts.length);
  const result = contacts.map(contact => ({
    id: contact.id,
    first_name: contact.firstName,
    last_name: contact.lastName,
    email: contact.email,
    phone: contact.phone,
    message: contact.message,
    status: contact.status,
    created_at: contact.createdAt
  }));
  console.log('Returning contacts:', result);
  return result;
}

export async function updateMockContactStatus(id: number, status: string) {
  const contact = contacts.find(c => c.id === id);
  if (!contact) {
    return null;
  }
  
  contact.status = status;
  contact.updatedAt = new Date();
  
  return {
    id: contact.id,
    status: contact.status,
    updated_at: contact.updatedAt
  };
}

export function clearMockData() {
  contacts = [];
  nextId = 1;
  console.log('Mock data cleared');
} 