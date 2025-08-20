import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'contacts.json');
const backupPath = path.join(process.cwd(), 'data', 'contacts-backup.json');

interface Contact {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  message: string;
  status: string;
  created_at: string;
  updated_at: string;
}

// Ensure data directory exists
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Load contact data with fallback to defaults
export function loadContactData(): Contact[] {
  try {
    ensureDataDirectory();
    
    if (fs.existsSync(dataPath)) {
      const data = fs.readFileSync(dataPath, 'utf8');
      const parsedData = JSON.parse(data);
      return parsedData.contacts || [];
    } else {
      // Create default data file
      const defaultData = {
        contacts: []
      };
      saveContactData(defaultData.contacts);
      return defaultData.contacts;
    }
  } catch (error) {
    console.error('Error loading contact data:', error);
    
    // Return empty array if file is corrupted
    return [];
  }
}

// Save contact data with backup
export function saveContactData(contacts: Contact[]) {
  try {
    ensureDataDirectory();
    
    // Create backup of existing data
    if (fs.existsSync(dataPath)) {
      fs.copyFileSync(dataPath, backupPath);
    }
    
    // Save new data
    const data = { contacts };
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving contact data:', error);
    
    // Try to restore from backup
    try {
      if (fs.existsSync(backupPath)) {
        fs.copyFileSync(backupPath, dataPath);
      }
    } catch (restoreError) {
      console.error('Error restoring from backup:', restoreError);
    }
    
    return false;
  }
}

// Add new contact
export function addContact(contactData: {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
}): Contact {
  const contacts = loadContactData();
  
  const newContact: Contact = {
    id: contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1,
    first_name: contactData.firstName,
    last_name: contactData.lastName,
    email: contactData.email,
    phone: contactData.phone,
    message: contactData.message,
    status: 'new',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  contacts.push(newContact);
  saveContactData(contacts);
  
  return newContact;
}

// Get all contacts
export function getAllContacts(): Contact[] {
  return loadContactData();
}

// Update contact status
export function updateContactStatus(id: number, status: string): Contact | null {
  const contacts = loadContactData();
  const contactIndex = contacts.findIndex(c => c.id === id);
  
  if (contactIndex === -1) {
    return null;
  }
  
  contacts[contactIndex].status = status;
  contacts[contactIndex].updated_at = new Date().toISOString();
  
  saveContactData(contacts);
  return contacts[contactIndex];
}

// Get contact by ID
export function getContactById(id: number): Contact | null {
  const contacts = loadContactData();
  return contacts.find(c => c.id === id) || null;
}

// Delete contact
export function deleteContact(id: number): boolean {
  const contacts = loadContactData();
  const filteredContacts = contacts.filter(c => c.id !== id);
  
  if (filteredContacts.length === contacts.length) {
    return false; // Contact not found
  }
  
  saveContactData(filteredContacts);
  return true;
}
