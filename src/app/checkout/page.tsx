'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import CustomAlert from '@/components/CustomAlert';
import QRCodeComponent from '@/components/QRCode';

interface OrderItem {
  title: string;
  type: 'single' | 'multi';
  price: string;
  quantity: number;
}

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const [orderItem, setOrderItem] = useState<OrderItem | null>(null);
  const [category, setCategory] = useState<'new' | 'other'>('other');
  const [customerId, setCustomerId] = useState('');
  const [billingInfo, setBillingInfo] = useState({
    name: '',
    firmName: '',
    gstin: '',
    country: 'India',
    state: '',
    city: '',
    zipCode: '',
    phone: '',
    email: '',
    remark: ''
  });
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [showUPIModal, setShowUPIModal] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [alertConfig, setAlertConfig] = useState({
    isOpen: false,
    message: '',
    type: 'info' as 'info' | 'warning' | 'error' | 'success'
  });
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showValidation, setShowValidation] = useState(false);

  useEffect(() => {
    // Get order details from URL params
    const title = searchParams.get('title');
    const type = searchParams.get('type') as 'single' | 'multi';
    const price = searchParams.get('price');
    const categoryParam = (searchParams.get('category') as 'new' | 'other') || 'other';
    
    if (title && type && price) {
      setOrderItem({
        title,
        type,
        price,
        quantity: 1
      });
      setCategory(categoryParam);
    }
  }, [searchParams]);

  const calculateSubtotal = () => {
    if (!orderItem) return 0;
    const price = parseInt(orderItem.price.replace(/[^\d]/g, ''));
    return price * orderItem.quantity;
  };

  const calculateTaxes = () => {
    const subtotal = calculateSubtotal();
    const cgst = subtotal * 0.09;
    const sgst = subtotal * 0.09;
    return { cgst, sgst };
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const { cgst, sgst } = calculateTaxes();
    return subtotal + cgst + sgst;
  };

  const handleInputChange = (field: string, value: string) => {
    setBillingInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const showAlert = (message: string, type: 'info' | 'warning' | 'error' | 'success' = 'info') => {
    console.log('showAlert called:', message, type);
    setAlertConfig({
      isOpen: true,
      message,
      type
    });
  };

  const closeAlert = () => {
    setAlertConfig(prev => ({ ...prev, isOpen: false }));
  };

  const handleProceedToPayment = () => {
    if (!acceptTerms) {
      showAlert('Please accept the terms and conditions', 'warning');
      return;
    }
    
      setShowUPIModal(true);
  };

  const handleDirectPayment = async () => {
    // Validate required fields
    const requiredFields = {
      name: billingInfo.name.trim(),
      state: billingInfo.state,
      city: billingInfo.city.trim(),
      zipCode: billingInfo.zipCode.trim(),
      phone: billingInfo.phone.trim(),
      email: billingInfo.email.trim()
    };

    // Check for missing required fields
    const missingFields = [];
    if (!requiredFields.name) missingFields.push('Name');
    if (!requiredFields.state) missingFields.push('State');
    if (!requiredFields.city) missingFields.push('City');
    if (!requiredFields.zipCode) missingFields.push('Zip Code');
    if (!requiredFields.phone) missingFields.push('Phone');
    if (!requiredFields.email) missingFields.push('Email');

    // Check customer ID for non-new software
    if (category !== 'new' && !customerId.trim()) {
      missingFields.push('Customer ID');
    }

    if (missingFields.length > 0) {
      setShowValidation(true);
      showAlert(`Please fill in the following required fields: ${missingFields.join(', ')}`, 'warning');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(requiredFields.email)) {
      showAlert('Please enter a valid email address', 'warning');
      return;
    }

    // Validate phone number (basic validation)
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    if (!phoneRegex.test(requiredFields.phone)) {
      showAlert('Please enter a valid phone number (minimum 10 digits)', 'warning');
      return;
    }

    try {
      // Prepare order data for database
      const orderData = {
        customer_id: category !== 'new' ? customerId.trim() : undefined,
        name: requiredFields.name,
        firm_name: billingInfo.firmName.trim() || null,
        gstin: billingInfo.gstin.trim() || null,
        country: billingInfo.country,
        state: requiredFields.state,
        city: requiredFields.city,
        zip_code: requiredFields.zipCode,
        phone: requiredFields.phone,
        email: requiredFields.email,
        remark: billingInfo.remark.trim() || null,
        product_title: orderItem!.title,
        product_type: orderItem!.type,
        quantity: orderItem!.quantity,
        unit_price: parseInt(orderItem!.price.replace(/[^\d]/g, '')),
        subtotal: calculateSubtotal(),
        cgst: calculateTaxes().cgst,
        sgst: calculateTaxes().sgst,
        total_amount: calculateTotal(),
        payment_method: 'upi',
        payment_status: 'pending' as const,
        order_status: 'pending' as const,
        category: category
      };

      // Save order to database
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        const result = await response.json();
        showAlert(`Order submitted successfully!\n\nOrder Number: ${result.order.order_number}\n\nWe will verify your payment and contact you shortly.`, 'success');
        setShowUPIModal(false);
      } else {
        const error = await response.json();
        showAlert(`Error saving order: ${error.error}`, 'error');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      showAlert('Error submitting order. Please try again.', 'error');
    }
  };

  if (!orderItem) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">No Order Found</h1>
            <p className="text-gray-600 mb-8">Please select a product to proceed with checkout.</p>
            <Link href="/buy" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }



  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Billing Information */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                Billing Information
              </h2>
              
                             <div className="space-y-4">
                {category !== 'new' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Customer ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={customerId}
                      onChange={(e) => setCustomerId(e.target.value)}
                      placeholder="Enter your existing Customer ID"
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        showValidation && category === 'other' && customerId.trim() === '' ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      required
                    />
                    {showValidation && category === 'other' && customerId.trim() === '' && (
                      <p className="text-red-500 text-xs mt-1">Customer ID is required</p>
                    )}
                  </div>
                )}
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">
                     Name <span className="text-red-500">*</span>
                   </label>
                   <input
                     type="text"
                     value={billingInfo.name}
                     onChange={(e) => handleInputChange('name', e.target.value)}
                     placeholder="Enter contact person name"
                     className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                       showValidation && billingInfo.name.trim() === '' ? 'border-red-300 bg-red-50' : 'border-gray-300'
                     }`}
                     required
                   />
                   {showValidation && billingInfo.name.trim() === '' && (
                     <p className="text-red-500 text-xs mt-1">Name is required</p>
                   )}
                 </div>

                                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">
                     Firm Name
                   </label>
                   <input
                     type="text"
                     value={billingInfo.firmName}
                     onChange={(e) => handleInputChange('firmName', e.target.value)}
                     placeholder="Enter firm name"
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                   />
                 </div>

                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">
                     GSTIN No
                   </label>
                   <input
                     type="text"
                     value={billingInfo.gstin}
                     onChange={(e) => handleInputChange('gstin', e.target.value)}
                     placeholder="Enter GSTIN No"
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                   />
                 </div>

                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                       Country <span className="text-red-500">*</span>
                     </label>
                     <select
                       value={billingInfo.country}
                       onChange={(e) => handleInputChange('country', e.target.value)}
                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                     >
                       <option value="">Select Country</option>
                       <option value="Afghanistan">Afghanistan</option>
                       <option value="Albania">Albania</option>
                       <option value="Algeria">Algeria</option>
                       <option value="Andorra">Andorra</option>
                       <option value="Angola">Angola</option>
                       <option value="Antigua and Barbuda">Antigua and Barbuda</option>
                       <option value="Argentina">Argentina</option>
                       <option value="Armenia">Armenia</option>
                       <option value="Australia">Australia</option>
                       <option value="Austria">Austria</option>
                       <option value="Azerbaijan">Azerbaijan</option>
                       <option value="Bahamas">Bahamas</option>
                       <option value="Bahrain">Bahrain</option>
                       <option value="Bangladesh">Bangladesh</option>
                       <option value="Barbados">Barbados</option>
                       <option value="Belarus">Belarus</option>
                       <option value="Belgium">Belgium</option>
                       <option value="Belize">Belize</option>
                       <option value="Benin">Benin</option>
                       <option value="Bhutan">Bhutan</option>
                       <option value="Bolivia">Bolivia</option>
                       <option value="Bosnia and Herzegovina">Bosnia and Herzegovina</option>
                       <option value="Botswana">Botswana</option>
                       <option value="Brazil">Brazil</option>
                       <option value="Brunei">Brunei</option>
                       <option value="Bulgaria">Bulgaria</option>
                       <option value="Burkina Faso">Burkina Faso</option>
                       <option value="Burundi">Burundi</option>
                       <option value="Cabo Verde">Cabo Verde</option>
                       <option value="Cambodia">Cambodia</option>
                       <option value="Cameroon">Cameroon</option>
                       <option value="Canada">Canada</option>
                       <option value="Central African Republic">Central African Republic</option>
                       <option value="Chad">Chad</option>
                       <option value="Chile">Chile</option>
                       <option value="China">China</option>
                       <option value="Colombia">Colombia</option>
                       <option value="Comoros">Comoros</option>
                       <option value="Congo">Congo</option>
                       <option value="Costa Rica">Costa Rica</option>
                       <option value="Croatia">Croatia</option>
                       <option value="Cuba">Cuba</option>
                       <option value="Cyprus">Cyprus</option>
                       <option value="Czech Republic">Czech Republic</option>
                       <option value="Democratic Republic of the Congo">Democratic Republic of the Congo</option>
                       <option value="Denmark">Denmark</option>
                       <option value="Djibouti">Djibouti</option>
                       <option value="Dominica">Dominica</option>
                       <option value="Dominican Republic">Dominican Republic</option>
                       <option value="East Timor">East Timor</option>
                       <option value="Ecuador">Ecuador</option>
                       <option value="Egypt">Egypt</option>
                       <option value="El Salvador">El Salvador</option>
                       <option value="Equatorial Guinea">Equatorial Guinea</option>
                       <option value="Eritrea">Eritrea</option>
                       <option value="Estonia">Estonia</option>
                       <option value="Eswatini">Eswatini</option>
                       <option value="Ethiopia">Ethiopia</option>
                       <option value="Fiji">Fiji</option>
                       <option value="Finland">Finland</option>
                       <option value="France">France</option>
                       <option value="Gabon">Gabon</option>
                       <option value="Gambia">Gambia</option>
                       <option value="Georgia">Georgia</option>
                       <option value="Germany">Germany</option>
                       <option value="Ghana">Ghana</option>
                       <option value="Greece">Greece</option>
                       <option value="Grenada">Grenada</option>
                       <option value="Guatemala">Guatemala</option>
                       <option value="Guinea">Guinea</option>
                       <option value="Guinea-Bissau">Guinea-Bissau</option>
                       <option value="Guyana">Guyana</option>
                       <option value="Haiti">Haiti</option>
                       <option value="Honduras">Honduras</option>
                       <option value="Hungary">Hungary</option>
                       <option value="Iceland">Iceland</option>
                       <option value="India">India</option>
                       <option value="Indonesia">Indonesia</option>
                       <option value="Iran">Iran</option>
                       <option value="Iraq">Iraq</option>
                       <option value="Ireland">Ireland</option>
                       <option value="Israel">Israel</option>
                       <option value="Italy">Italy</option>
                       <option value="Ivory Coast">Ivory Coast</option>
                       <option value="Jamaica">Jamaica</option>
                       <option value="Japan">Japan</option>
                       <option value="Jordan">Jordan</option>
                       <option value="Kazakhstan">Kazakhstan</option>
                       <option value="Kenya">Kenya</option>
                       <option value="Kiribati">Kiribati</option>
                       <option value="Kuwait">Kuwait</option>
                       <option value="Kyrgyzstan">Kyrgyzstan</option>
                       <option value="Laos">Laos</option>
                       <option value="Latvia">Latvia</option>
                       <option value="Lebanon">Lebanon</option>
                       <option value="Lesotho">Lesotho</option>
                       <option value="Liberia">Liberia</option>
                       <option value="Libya">Libya</option>
                       <option value="Liechtenstein">Liechtenstein</option>
                       <option value="Lithuania">Lithuania</option>
                       <option value="Luxembourg">Luxembourg</option>
                       <option value="Madagascar">Madagascar</option>
                       <option value="Malawi">Malawi</option>
                       <option value="Malaysia">Malaysia</option>
                       <option value="Maldives">Maldives</option>
                       <option value="Mali">Mali</option>
                       <option value="Malta">Malta</option>
                       <option value="Marshall Islands">Marshall Islands</option>
                       <option value="Mauritania">Mauritania</option>
                       <option value="Mauritius">Mauritius</option>
                       <option value="Mexico">Mexico</option>
                       <option value="Micronesia">Micronesia</option>
                       <option value="Moldova">Moldova</option>
                       <option value="Monaco">Monaco</option>
                       <option value="Mongolia">Mongolia</option>
                       <option value="Montenegro">Montenegro</option>
                       <option value="Morocco">Morocco</option>
                       <option value="Mozambique">Mozambique</option>
                       <option value="Myanmar">Myanmar</option>
                       <option value="Namibia">Namibia</option>
                       <option value="Nauru">Nauru</option>
                       <option value="Nepal">Nepal</option>
                       <option value="Netherlands">Netherlands</option>
                       <option value="New Zealand">New Zealand</option>
                       <option value="Nicaragua">Nicaragua</option>
                       <option value="Niger">Niger</option>
                       <option value="Nigeria">Nigeria</option>
                       <option value="North Korea">North Korea</option>
                       <option value="North Macedonia">North Macedonia</option>
                       <option value="Norway">Norway</option>
                       <option value="Oman">Oman</option>
                       <option value="Pakistan">Pakistan</option>
                       <option value="Palau">Palau</option>
                       <option value="Panama">Panama</option>
                       <option value="Papua New Guinea">Papua New Guinea</option>
                       <option value="Paraguay">Paraguay</option>
                       <option value="Peru">Peru</option>
                       <option value="Philippines">Philippines</option>
                       <option value="Poland">Poland</option>
                       <option value="Portugal">Portugal</option>
                       <option value="Qatar">Qatar</option>
                       <option value="Romania">Romania</option>
                       <option value="Russia">Russia</option>
                       <option value="Rwanda">Rwanda</option>
                       <option value="Saint Kitts and Nevis">Saint Kitts and Nevis</option>
                       <option value="Saint Lucia">Saint Lucia</option>
                       <option value="Saint Vincent and the Grenadines">Saint Vincent and the Grenadines</option>
                       <option value="Samoa">Samoa</option>
                       <option value="San Marino">San Marino</option>
                       <option value="Sao Tome and Principe">Sao Tome and Principe</option>
                       <option value="Saudi Arabia">Saudi Arabia</option>
                       <option value="Senegal">Senegal</option>
                       <option value="Serbia">Serbia</option>
                       <option value="Seychelles">Seychelles</option>
                       <option value="Sierra Leone">Sierra Leone</option>
                       <option value="Singapore">Singapore</option>
                       <option value="Slovakia">Slovakia</option>
                       <option value="Slovenia">Slovenia</option>
                       <option value="Solomon Islands">Solomon Islands</option>
                       <option value="Somalia">Somalia</option>
                       <option value="South Africa">South Africa</option>
                       <option value="South Korea">South Korea</option>
                       <option value="South Sudan">South Sudan</option>
                       <option value="Spain">Spain</option>
                       <option value="Sri Lanka">Sri Lanka</option>
                       <option value="Sudan">Sudan</option>
                       <option value="Suriname">Suriname</option>
                       <option value="Sweden">Sweden</option>
                       <option value="Switzerland">Switzerland</option>
                       <option value="Syria">Syria</option>
                       <option value="Taiwan">Taiwan</option>
                       <option value="Tajikistan">Tajikistan</option>
                       <option value="Tanzania">Tanzania</option>
                       <option value="Thailand">Thailand</option>
                       <option value="Togo">Togo</option>
                       <option value="Tonga">Tonga</option>
                       <option value="Trinidad and Tobago">Trinidad and Tobago</option>
                       <option value="Tunisia">Tunisia</option>
                       <option value="Turkey">Turkey</option>
                       <option value="Turkmenistan">Turkmenistan</option>
                       <option value="Tuvalu">Tuvalu</option>
                       <option value="Uganda">Uganda</option>
                       <option value="Ukraine">Ukraine</option>
                       <option value="United Arab Emirates">United Arab Emirates</option>
                       <option value="United Kingdom">United Kingdom</option>
                       <option value="United States">United States</option>
                       <option value="Uruguay">Uruguay</option>
                       <option value="Uzbekistan">Uzbekistan</option>
                       <option value="Vanuatu">Vanuatu</option>
                       <option value="Vatican City">Vatican City</option>
                       <option value="Venezuela">Venezuela</option>
                       <option value="Vietnam">Vietnam</option>
                       <option value="Yemen">Yemen</option>
                       <option value="Zambia">Zambia</option>
                       <option value="Zimbabwe">Zimbabwe</option>
                     </select>
                   </div>
                   
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                       State <span className="text-red-500">*</span>
                     </label>
                     <select
                       value={billingInfo.state}
                       onChange={(e) => handleInputChange('state', e.target.value)}
                       className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                         showValidation && billingInfo.state === '' ? 'border-red-300 bg-red-50' : 'border-gray-300'
                       }`}
                       required
                     >
                       <option value="">Select State</option>
                       <option value="Andhra Pradesh">Andhra Pradesh</option>
                       <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                       <option value="Assam">Assam</option>
                       <option value="Bihar">Bihar</option>
                       <option value="Chhattisgarh">Chhattisgarh</option>
                       <option value="Goa">Goa</option>
                       <option value="Gujarat">Gujarat</option>
                       <option value="Haryana">Haryana</option>
                       <option value="Himachal Pradesh">Himachal Pradesh</option>
                       <option value="Jharkhand">Jharkhand</option>
                       <option value="Karnataka">Karnataka</option>
                       <option value="Kerala">Kerala</option>
                       <option value="Madhya Pradesh">Madhya Pradesh</option>
                       <option value="Maharashtra">Maharashtra</option>
                       <option value="Manipur">Manipur</option>
                       <option value="Meghalaya">Meghalaya</option>
                       <option value="Mizoram">Mizoram</option>
                       <option value="Nagaland">Nagaland</option>
                       <option value="Odisha">Odisha</option>
                       <option value="Punjab">Punjab</option>
                       <option value="Rajasthan">Rajasthan</option>
                       <option value="Sikkim">Sikkim</option>
                       <option value="Tamil Nadu">Tamil Nadu</option>
                       <option value="Telangana">Telangana</option>
                       <option value="Tripura">Tripura</option>
                       <option value="Uttar Pradesh">Uttar Pradesh</option>
                       <option value="Uttarakhand">Uttarakhand</option>
                       <option value="West Bengal">West Bengal</option>
                       <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
                       <option value="Chandigarh">Chandigarh</option>
                       <option value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</option>
                       <option value="Delhi">Delhi</option>
                       <option value="Jammu and Kashmir">Jammu and Kashmir</option>
                       <option value="Ladakh">Ladakh</option>
                       <option value="Lakshadweep">Lakshadweep</option>
                       <option value="Puducherry">Puducherry</option>
                     </select>
                   </div>
                 </div>

                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                       Town/City <span className="text-red-500">*</span>
                     </label>
                     <input
                       type="text"
                       value={billingInfo.city}
                       onChange={(e) => handleInputChange('city', e.target.value)}
                       placeholder="Enter city name"
                       className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                         showValidation && billingInfo.city.trim() === '' ? 'border-red-300 bg-red-50' : 'border-gray-300'
                       }`}
                       required
                     />
                     {showValidation && billingInfo.city.trim() === '' && (
                       <p className="text-red-500 text-xs mt-1">City is required</p>
                     )}
                   </div>
                   
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                       Zip Code <span className="text-red-500">*</span>
                     </label>
                     <input
                       type="text"
                       value={billingInfo.zipCode}
                       onChange={(e) => handleInputChange('zipCode', e.target.value)}
                       placeholder="Enter zip code"
                       className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                         showValidation && billingInfo.zipCode.trim() === '' ? 'border-red-300 bg-red-50' : 'border-gray-300'
                       }`}
                       required
                     />
                     {showValidation && billingInfo.zipCode.trim() === '' && (
                       <p className="text-red-500 text-xs mt-1">Zip code is required</p>
                     )}
                   </div>
                 </div>

                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                       Phone <span className="text-red-500">*</span>
                     </label>
                     <input
                       type="tel"
                       value={billingInfo.phone}
                       onChange={(e) => handleInputChange('phone', e.target.value)}
                       placeholder="Enter Mobile,LandLine no."
                       className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                         showValidation && billingInfo.phone.trim() === '' ? 'border-red-300 bg-red-50' : 'border-gray-300'
                       }`}
                       required
                     />
                     {showValidation && billingInfo.phone.trim() === '' && (
                       <p className="text-red-500 text-xs mt-1">Phone number is required</p>
                     )}
                   </div>
                   
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                       Email Address <span className="text-red-500">*</span>
                     </label>
                     <input
                       type="email"
                       value={billingInfo.email}
                       onChange={(e) => handleInputChange('email', e.target.value)}
                       placeholder="miracle@example.com"
                       className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                         showValidation && billingInfo.email.trim() === '' ? 'border-red-300 bg-red-50' : 'border-gray-300'
                       }`}
                       required
                     />
                     {showValidation && billingInfo.email.trim() === '' && (
                       <p className="text-red-500 text-xs mt-1">Email is required</p>
                     )}
                   </div>
                 </div>

                                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">
                     Remark
                   </label>
                   <textarea
                     value={billingInfo.remark}
                     onChange={(e) => handleInputChange('remark', e.target.value)}
                     placeholder="Enter your message"
                     rows={3}
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                   />
                 </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  Your Order
                </h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <div>
                      <span className="font-medium">{orderItem.quantity} X {orderItem.title}</span>
                      <span className="text-gray-500 ml-2">({orderItem.type === 'single' ? 'Single User' : 'Multi User'})</span>
                    </div>
                    <span className="font-medium">{orderItem.price}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Convenience Charge (0.0%)</span>
                    <span className="text-gray-600">₹0</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="font-medium">Subtotal</span>
                    <span className="font-medium">₹{calculateSubtotal()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">9% CGST</span>
                    <span className="text-gray-600">₹{calculateTaxes().cgst}</span>
                  </div>
                  
                                     <div className="flex justify-between items-center py-2 border-b border-gray-200">
                     <span className="text-gray-600">9% SGST</span>
                     <span className="text-gray-600">₹{calculateTaxes().sgst}</span>
                   </div>
                  
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Round Off</span>
                    <span className="text-gray-600">₹0</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-4">
                    <span className="text-xl font-bold">Total</span>
                    <span className="text-xl font-bold">₹{calculateTotal()}</span>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Method</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="upi"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="upi" className="ml-3 flex items-center">
                      <span className="text-lg mr-2">📱</span>
                      <span className="font-medium">Pay with UPI QR Code</span>
                    </label>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="terms" className="ml-3 text-sm text-gray-700">
                      I accept the <button 
                        type="button"
                        onClick={() => setShowTermsModal(true)}
                        className="text-blue-600 hover:underline"
                      >
                        Terms and conditions
                      </button>
                    </label>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    onClick={handleProceedToPayment}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Proceed to Payment
                  </button>
                  
                  <button className="w-full bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* UPI QR Code Modal */}
      {showUPIModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-md w-full border border-white/20">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white px-6 py-4 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Payment</h3>
                <button
                  onClick={() => setShowUPIModal(false)}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              {/* QR Code */}
              <div className="text-center mb-6">
                <QRCodeComponent 
                  upiId={category === 'new' ? 'adityainfosoft99-2@okicici' : 'adityatechnologies2021@icici'}
                  amount={calculateTotal()}
                  name="Miracle Software"
                />
              </div>
              
              {/* Payment Details */}
              <div className="space-y-4 mb-6">
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-2">UPI ID</div>
                                     <div className="text-sm font-sans bg-gray-50 px-4 py-3 rounded-lg border border-gray-200 tracking-wide">
                     {category === 'new' ? 'adityainfosoft99-2@okicici' : 'adityatechnologies2021@icici'}
                   </div>
                </div>
                
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-2">Amount</div>
                  <div className="text-2xl font-bold text-gray-900">
                    ₹{calculateTotal().toLocaleString()}
                  </div>
                </div>
              </div>
              
              {/* Instructions */}
              <div className="text-sm text-gray-600 mb-6 text-center">
                Scan the QR code with any UPI app to complete payment
              </div>
              
              {/* Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleDirectPayment}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg"
                >
                  Confirm Payment
                </button>
                
                <button
                  onClick={() => setShowUPIModal(false)}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}



      {/* Custom Alert */}
      <CustomAlert
        isOpen={alertConfig.isOpen}
        message={alertConfig.message}
        type={alertConfig.type}
        onClose={closeAlert}
      />

      {/* Terms and Conditions Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-200 rounded-lg shadow-xl max-w-6xl w-full mx-auto h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Terms and Conditions for Online Payments</h2>
                <button
                  onClick={() => setShowTermsModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                >
                  ×
                </button>
              </div>
              
              <div className="prose prose-sm max-w-none text-gray-700 space-y-4">
                <p className="text-sm">
                  These terms and conditions apply to the User who uses the Online Services provided for any payment made to Miracle Software for purchasing Software, Subscription, Software upgrade or any other such services (Referred as "Product / Service") through our website. It would be treated as a deemed acceptance to these terms and conditions for Each Applicant. It is the responsibility of the User to have read the terms and conditions before using the Service.
                </p>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">PRIVACY POLICY:</h3>
                  <p className="text-sm mb-2">
                    Miracle Software respects and protects the privacy of the individuals that access the information and use the services provided through them. Individually identifiable information about the Applicant is not wilfully disclosed to any third party without first receiving the Applicant's permission, as covered in this Privacy Policy.
                  </p>
                  <p className="text-sm mb-2">Please be aware, however, that Miracle Software will release specific personal information about the Applicant if required to do so in the following circumstances:</p>
                  <ul className="list-disc pl-6 text-sm space-y-1">
                    <li>In order to comply with any valid legal process such as a search warrant, statute, or court order</li>
                    <li>If any of Applicant's actions on our website violate the Terms of Service or any of our guidelines for specific services</li>
                    <li>To protect or defend our legal rights or property, the website or our Applicants</li>
                    <li>Information related to payments using debit or credit card is not accessed or stored by Miracle Software</li>
                    <li>The information provided by the user on this website shall be kept confidential and shall not be shared with anyone</li>
                    <li>To investigate, prevent, or take action regarding illegal activities, suspected fraud, situations involving potential threats to the security, integrity of our website/offerings</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">GENERAL TERMS AND CONDITIONS FOR ONLINE PAYMENTS:</h3>
                  <p className="text-sm mb-2">Once an Applicant has accepted these Terms and Conditions, they may register and avail the Services.</p>
                  <ul className="list-disc pl-6 text-sm space-y-1">
                    <li>Our rights, obligations, undertakings shall be subject to the laws in force in India, as well as any directives / procedures of Government of India</li>
                    <li>Each Applicant accepts and agrees that the provision of details of their use of the Website to regulators or police or to any other third party in order to resolve disputes or complaints which relate to the Website shall be at our absolute discretion</li>
                    <li>These Terms and Conditions constitute the entire agreement between the Applicant and Miracle Software</li>
                    <li>The entries in our books and/or the Payment Service Providers kept in the ordinary course of business with regard to transactions covered under these Terms and Conditions shall be binding on the Applicant</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">LIMITATION OF LIABILITIES:</h3>
                  <ul className="list-disc pl-6 text-sm space-y-1">
                    <li>Miracle Software has made this Service available to the Applicant as a matter of convenience</li>
                    <li>We expressly disclaim any claim or liability arising out of the provision of this Service</li>
                    <li>The Applicant agrees and acknowledges that he/she shall be solely responsible for his/ her conduct</li>
                    <li>We reserve the right to terminate the rights to use the Service immediately without giving any prior notice thereof</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">DEBIT CARD/CREDIT CARD, BANK ACCOUNT DETAILS:</h3>
                  <ul className="list-disc pl-6 text-sm space-y-1">
                    <li>Payment(s) through this Service may only be made with a Credit Card, Debit card or Net Banking</li>
                    <li>The Applicant agrees that the debit/credit card details provided by him/ her for use of the aforesaid Service(s) must be correct and accurate</li>
                    <li>The Applicant shall not use a debit/ credit card, that is not lawfully owned by him/ her</li>
                    <li>The Applicant is responsible to ensure that sufficient credit is available on the nominated card/ bank account at the time of making the payment</li>
                  </ul>
                </div>

              <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">REFUND AND CANCELLATION POLICY:</h3>
                  <ul className="list-disc pl-6 text-sm space-y-1">
                    <li>Miracle Software will not entertain any refund request for purchased and activated Product / Services</li>
                    <li>The Applicant shall directly contact to respective bank for any fraudulent transaction(s)</li>
                    <li>In case of server issues during transaction, the Applicant shall check whether his/her Bank Account has been debited before initiating a second payment</li>
                    <li>The convenience fee is charged to cover the cost of processing payments and is non-refundable under any circumstances</li>
                  </ul>
              </div>
              
              <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Product and Services sold:</h3>
                  <ol className="list-decimal pl-6 text-sm space-y-1">
                    <li>Miracle Accounting Software</li>
                    <li>Miracle Accounting Software Upgrade</li>
                    <li>Miracle Accounting Software Subscription</li>
                  </ol>
              </div>
              
                <p className="text-sm text-gray-600 mt-6">
                  <strong>Policy Effective from:</strong> 15th December 2019
              </p>
            </div>
            
              <div className="mt-6 flex justify-end">
              <button
                  onClick={() => setShowTermsModal(false)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                  Close
              </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
