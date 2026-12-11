# Payment Form Structure

This directory contains a unified payment form system that connects all payment components through a single form instance.

## Architecture

### Components

1. **PaymentFormProvider** (`_components/payment-form-context.tsx`)

   - Provides React context for the unified form
   - Manages form state and validation
   - Handles loading states

2. **PaymentFormWrapper** (`_components/payment-form-wrapper.tsx`)

   - Main container component
   - Handles form submission
   - Loads initial data from API
   - Renders all payment sections

3. **AddressInputSection** (`_components/address-input-section/index.tsx`)

   - Address and recipient information form
   - Shipping method selection
   - Connected to main form via context

4. **PaymentDetailsSection** (`_components/payment-details.section.tsx`)

   - Payment gateway selection
   - Order summary with dynamic pricing
   - Connected to main form via context

5. **PaymentSummarySection** (`_components/payment-summary-section.tsx`)
   - Header component with navigation

### Form Schema

The unified form includes:

```typescript
{
  // Address Information
  fullName: string;
  mobile: string;
  email: string;
  province: string;
  city: string;
  postalCode: string;
  address: string;
  description: string;

  // Shipping method
  shippingMethod: "express";

  // Payment method
  paymentGateway: "asan" | "mellat" | "saman";

  // Order summary (from API)
  basketTotal: number;
  discount: number;
  shippingCost: number;
  finalAmount: number;
}
```

### Server Actions

1. **getPaymentInitialData** (`actions.ts`)

   - Fetches user data and basket information
   - Returns initial form values
   - Called on component mount

2. **submitPayment** (`actions.ts`)
   - Handles form submission
   - Processes payment through gateway
   - Returns transaction result

## Usage

The payment page automatically:

1. Loads initial data from API
2. Populates form fields
3. Handles validation
4. Submits payment data

## Features

- ✅ Unified form state management
- ✅ Server-side data loading
- ✅ Form validation with Zod
- ✅ Loading states
- ✅ Error handling
- ✅ Persian number formatting
- ✅ Price conversion (rials to toman)
- ✅ Responsive design

## Data Flow

1. Page loads → PaymentFormProvider initializes
2. PaymentFormWrapper loads initial data from API
3. Form fields are populated with user/basket data
4. User interacts with form sections
5. Form validation occurs on field changes
6. Submit button triggers payment processing
7. Success/error feedback is shown

## Price Handling

- Backend provides prices in rials
- Frontend converts to toman (divide by 10)
- Persian digits are used for display
- All calculations maintain precision
