export interface PriceItem {
  title: string;
  single: string;
  singleOld?: string;
  multi: string;
  multiOld?: string;
}

export const pricing = {
  newSoftware: [
    { title: 'Miracle Billing Copy', single: '₹ 7,000', singleOld: '₹ 9,000', multi: '₹ 11,500', multiOld: '₹ 14,000' },
    { title: 'Miracle Lite Copy', single: '₹ 9,000', singleOld: '₹ 11,000', multi: '₹ 14,000', multiOld: '₹ 16,500' },
    { title: 'Miracle Standard Copy', single: '₹ 14,000', singleOld: '₹ 16,000', multi: '₹ 23,000', multiOld: '₹ 26,000' },
    { title: 'Miracle Addon Copy', single: '₹ 4,000', singleOld: '₹ 5,000', multi: 'Not Applicable', multiOld: '' }
  ] as PriceItem[],

  versionUpgrade: [
    { title: 'Billing Copy', single: '₹ 2,500', multi: 'Not Applicable' },
    { title: 'Account Copy', single: '₹ 4,500', multi: '₹ 8,500' },
    { title: 'Super Account Copy', single: '₹ 4,500', multi: '₹ 8,500' },
    { title: 'Standard Copy', single: '₹ 4,500', multi: '₹ 8,500' },
    { title: 'Premium Copy', single: '₹ 4,500', multi: '₹ 8,500' },
    { title: 'Excise Copy', single: '₹ 4,500', multi: '₹ 8,500' },
    { title: 'Excise Copy (W/o ACC.)', single: '₹ 4,500', multi: '₹ 8,500' },
    { title: 'Addon', single: '₹ 1,800', multi: 'Not Applicable' }
  ] as PriceItem[],

  subscription: [
    { title: 'Miracle Billing Copy', single: '₹ 2,500', multi: '₹ 3,500' },
    { title: 'Miracle Lite Copy', single: '₹ 2,500', multi: '₹ 3,500' },
    { title: 'Miracle Standard Copy', single: '₹ 3,500', multi: '₹ 5,500' },
    { title: 'Miracle Addon Copy', single: '₹ 1,400', multi: 'Not Applicable' }
  ] as PriceItem[]
};


