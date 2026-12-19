
import { createContext, useContext } from "react";

export const regionConfig = {
  uk: {
    code: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    currency: "GBP",
    currencySymbol: "£",
    locale: "en-GB",
    phone: "+447441924582",
    phoneDisplay: "+44 74419 24582",
    whatsapp: "447441924582",
    email: "support@nextleapeducation.com",
    officeLines: [
      "Office 1848",
      "92 Castle Street",
      "Belfast",
      "Northern Ireland",
      "BT1 1HE, United Kingdom",
    ],
  },

  in: {
    code: "in",
    name: "India",
    flag: "🇮🇳",
    currency: "INR",
    currencySymbol: "₹",
    locale: "en-IN",
    phone: "+919289150287",
    phoneDisplay: "+91 92891 50287",
    whatsapp: "919289150287",
    email: "support@nextleapeducation.com",
    officeLines: [
      "First floor, Office 101, C-127, AGS Park, C Block,",
      "Sector 63, Noida, Uttar Pradesh 201309",
    ],
  },

  us: {
    code: "us",
    name: "United States",
    flag: "🇺🇸",
    currency: "USD",
    currencySymbol: "$",
    locale: "en-US",
    phone: "+447441924582",
    phoneDisplay: "+44 74419 24582",
    whatsapp: "447441924582",
    email: "support@nextleapeducation.com",
    officeLines: [
      "Office 1848",
      "92 Castle Street",
      "Belfast",
      "Northern Ireland",
      "BT1 1HE, United Kingdom",
    ],
  },

  au: {
    code: "au",
    name: "Australia",
    flag: "🇦🇺",
    currency: "AUD",
    currencySymbol: "A$",
    locale: "en-AU",
    phone: "+447441924582",
    phoneDisplay: "+44 74419 24582",
    whatsapp: "447441924582",
    email: "support@nextleapeducation.com",
    officeLines: [
      "Office 1848",
      "92 Castle Street",
      "Belfast",
      "Northern Ireland",
      "BT1 1HE, United Kingdom",
    ],
  },
};

export type RegionCode = keyof typeof regionConfig;

type RegionContextType = {
  region: RegionCode;
  config: (typeof regionConfig)[RegionCode];
};

const RegionContext = createContext<RegionContextType | null>(null);

export function RegionProvider({
  region,
  children,
}: {
  region: string;
  children: React.ReactNode;
}) {
  const selectedRegion = region as RegionCode;

  return (
    <RegionContext.Provider
      value={{
        region: selectedRegion,
        config: regionConfig[selectedRegion],
      }}
    >
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  const context = useContext(RegionContext);

  if (!context) {
    throw new Error("useRegion must be used inside RegionProvider");
  }

  return context;
}
