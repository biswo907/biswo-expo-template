// src/utils/validators/signupValidator.ts

export const validateSignup = (formData: any) => {
  let errors: any = {};

  // --- Step 1: Business Identity ---
  if (!formData.shopName?.trim()) errors.shopName = "Shop name is required";
  if (!formData.shopCategory) errors.shopCategory = "Shop category required";

  // PAN Validation (simple check: 10 characters, capital letters/numbers)
  // if (!formData.panNo || !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNo)) {
  //   errors.panNo = "Enter a valid 10-digit PAN (Ex: ABCDE1234F)";
  // }
  // GST is optional, no validation here unless provided

  // --- Step 2: Shop Address ---
  if (!formData.state) errors.state = "Select a state";
  if (!formData.district) errors.district = "Select a district";
  if (!formData.area) errors.area = "Select an area/locality";
  // Landmark is optional, no validation here

  // Pincode Validation
  if (!formData.pincode || !/^[0-9]{6}$/.test(formData.pincode)) {
    errors.pincode = "Enter valid 6-digit Pincode";
  }

  // --- Step 3: Owner Details (Contact) ---
  if (!formData.ownerName?.trim()) errors.ownerName = "Owner name is required";

  // Mobile
  if (!formData.phone || !/^[0-9]{10}$/.test(formData.phone)) {
    errors.phone = "Enter valid 10-digit mobile number";
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email || !emailRegex.test(formData.email)) {
    errors.email = "Enter valid email address";
  }

  // --- Step 4: Security ---
  // Password
  if (!formData.password || formData.password.length < 6) {
    errors.password = "Password must be 6+ characters";
  }

  // Confirm Password
  if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
};
