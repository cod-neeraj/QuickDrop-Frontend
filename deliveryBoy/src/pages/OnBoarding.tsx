import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../hooks/useToast';
import {
  User, MapPin, FileText, Bike,
  ArrowLeft, ArrowRight, Check,
  Calendar
} from 'lucide-react';
import { cn } from '../lib/utils';

/* -------------------- CLOUDINARY CONFIG -------------------- */

const CLOUD_NAME = "djmsaiprs";
const UPLOAD_PRESET = "quickdrop";
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

/* -------------------- STEPS -------------------- */

const steps = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Address', icon: MapPin },
  { id: 3, title: 'Documents', icon: FileText },
  { id: 4, title: 'Vehicle', icon: Bike },
];

const Onboarding = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    dob: '',
    gender: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    aadharCardNumber: '',
    aadharCardurl: '',
    panCardNumber: '',
    panCardurl: '',
    pic: '',
    vehicleType: '',
    vehicleNumber: '',
    licenseNumber: '',
  });

  /* -------------------- CHECK LOGIN -------------------- */

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch('http://localhost:1234/deliver/me', {
          method: 'GET',
          credentials: 'include',
        });

        if (!response.ok) {
          navigate('/auth');
          return;
        }

        const data = await response.json();
        if (data.isOnboarded) {
          navigate('/dashboard');
        }
      } catch {
        navigate('/auth');
      }
    };

    checkSession();
  }, [navigate]);

  /* -------------------- CLOUDINARY UPLOAD HANDLER -------------------- */

  const uploadToCloudinary = async (
    file: File,
    field: keyof typeof formData
  ) => {
    const form = new FormData();
    form.append('file', file);
    form.append('upload_preset', UPLOAD_PRESET);

    try {
      setUploadingField(field);

      const response = await fetch(CLOUDINARY_URL, {
        method: 'POST',
        body: form,
      });

      const data = await response.json();

      if (!data.secure_url) {
        throw new Error('Upload failed');
      }

      setFormData((prev) => ({
        ...prev,
        [field]: data.secure_url,
      }));

      toast({
        title: 'Image uploaded',
        description: 'File uploaded successfully',
      });

    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Upload failed',
        description: 'Unable to upload image. Try again.',
      });
    } finally {
      setUploadingField(null);
    }
  };

  const handleImageUpload =
    (field: keyof typeof formData) =>
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        toast({
          variant: 'destructive',
          title: 'Invalid file',
          description: 'Please upload an image file',
        });
        return;
      }

      await uploadToCloudinary(file, field);
    };

  /* -------------------- STEP VALIDATION -------------------- */

  const validateStep = () => {
    switch (currentStep) {
      case 1:
        if (!formData.dob || !formData.gender) {
          toast({ variant: 'destructive', title: 'Please fill all fields' });
          return false;
        }
        break;

      case 2:
        if (!formData.street || !formData.city || !formData.state || !formData.pincode) {
          toast({ variant: 'destructive', title: 'Please fill all address fields' });
          return false;
        }
        break;

      case 3:
        if (!formData.aadharCardNumber || !formData.panCardNumber) {
          toast({ variant: 'destructive', title: 'Please enter document numbers' });
          return false;
        }
        if (!formData.aadharCardurl || !formData.panCardurl) {
          toast({ variant: 'destructive', title: 'Please upload all document images' });
          return false;
        }
        if (formData.aadharCardNumber.length !== 12) {
          toast({ variant: 'destructive', title: 'Aadhar number must be 12 digits' });
          return false;
        }
        if (formData.panCardNumber.length !== 10) {
          toast({ variant: 'destructive', title: 'PAN number must be 10 characters' });
          return false;
        }
        break;

      case 4:
        if (!formData.vehicleType || !formData.vehicleNumber || !formData.licenseNumber) {
          toast({ variant: 'destructive', title: 'Please fill all vehicle details' });
          return false;
        }
        break;
    }

    return true;
  };

  /* -------------------- NEXT / SUBMIT -------------------- */

  const handleNext = () => {
    if (!validateStep()) return;

    if (currentStep < 4) {
      setCurrentStep((s) => s + 1);
    } else {
      handleSubmit();
    }
  };

  /* -------------------- FINAL SUBMIT -------------------- */

  const handleSubmit = async () => {
    setIsLoading(true);

    const homeAddress = `${formData.street}, ${formData.city}, ${formData.state} - ${formData.pincode}`;

    // 🔑 Read location from localStorage
    const latitudeRaw = localStorage.getItem('latitude');
    const longitudeRaw = localStorage.getItem('longitude');

    const latitude = latitudeRaw ? Number(latitudeRaw) : null;
    const longitude = longitudeRaw ? Number(longitudeRaw) : null;

    // Optional: sanity check
    if (latitude === null || longitude === null || Number.isNaN(latitude) || Number.isNaN(longitude)) {
      console.warn('Location not found in localStorage, sending null');
    }

    const payload = {
      pic: formData.pic,
      gender: formData.gender,
      dob: formData.dob,
      aadharCardNumber: formData.aadharCardNumber,
      aadharCardurl: formData.aadharCardurl,
      panCardNumber: formData.panCardNumber,
      panCardurl: formData.panCardurl,
      homeAddress: homeAddress,
      vehicleType: formData.vehicleType,
      vehicleNumber: formData.vehicleNumber,
      licenseNumber: formData.licenseNumber,

      // 🔑 ADD LOCATION HERE
      latitude: latitude,
      longitude: longitude,
    };

    try {
      const response = await fetch('http://localhost:1234/deliver/signUp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      const text = await response.text();

      if (!response.ok) {
        toast({
          variant: 'destructive',
          title: 'Submission failed',
          description: text || 'Unable to complete onboarding',
        });
        return;
      }

      toast({
        title: 'Profile completed!',
        description: 'Your documents are under review.',
      });

      navigate('/dashboard');

    } catch {
      toast({
        variant: 'destructive',
        title: 'Submission error',
        description: 'Server not reachable. Try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  /* -------------------- UI -------------------- */

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Complete Your Profile</h1>
          <p className="text-muted-foreground">
            Please provide the following details to start delivering
          </p>
        </div>

        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'w-12 h-12 rounded-full flex items-center justify-center',
                    currentStep > step.id
                      ? 'gradient-primary text-primary-foreground'
                      : currentStep === step.id
                      ? 'border-2 border-primary text-primary'
                      : 'border-2 border-muted text-muted-foreground'
                  )}
                >
                  {currentStep > step.id ? <Check className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
                </div>
                <span className="text-xs mt-2">{step.title}</span>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'flex-1 h-1 mx-2 rounded',
                    currentStep > step.id ? 'gradient-primary' : 'bg-muted'
                  )}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="border rounded-xl shadow-lg p-6 space-y-6">

          {/* STEP 1 */}
          {currentStep === 1 && (
            <>
              <input
                type="date"
                className="w-full px-3 py-2 border rounded-md"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              />

              <select
                className="w-full px-3 py-2 border rounded-md"
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>

              <div>
                <label>Profile Photo</label>
                <input type="file" accept="image/*" onChange={handleImageUpload('pic')} />
                {uploadingField === 'pic' && <p className="text-sm">Uploading...</p>}
                {formData.pic && <p className="text-xs text-green-600">Uploaded</p>}
              </div>
            </>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <>
              <input
                placeholder="Street Address"
                className="w-full px-3 py-2 border rounded-md"
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="City"
                  className="w-full px-3 py-2 border rounded-md"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
                <input
                  placeholder="State"
                  className="w-full px-3 py-2 border rounded-md"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                />
              </div>

              <input
                placeholder="Pincode"
                className="w-full px-3 py-2 border rounded-md"
                maxLength={6}
                value={formData.pincode}
                onChange={(e) =>
                  setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })
                }
              />
            </>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <>
              <input
                placeholder="Aadhar Number"
                className="w-full px-3 py-2 border rounded-md"
                value={formData.aadharCardNumber}
                onChange={(e) => setFormData({ ...formData, aadharCardNumber: e.target.value })}
              />
              <input type="file" accept="image/*" onChange={handleImageUpload('aadharCardurl')} />
              {uploadingField === 'aadharCardurl' && <p className="text-sm">Uploading...</p>}
              {formData.aadharCardurl && <p className="text-xs text-green-600">Uploaded</p>}

              <input
                placeholder="PAN Number"
                className="w-full px-3 py-2 border rounded-md"
                value={formData.panCardNumber}
                onChange={(e) => setFormData({ ...formData, panCardNumber: e.target.value })}
              />
              <input type="file" accept="image/*" onChange={handleImageUpload('panCardurl')} />
              {uploadingField === 'panCardurl' && <p className="text-sm">Uploading...</p>}
              {formData.panCardurl && <p className="text-xs text-green-600">Uploaded</p>}
            </>
          )}

          {/* STEP 4 */}
          {currentStep === 4 && (
            <>
              <input
                placeholder="Vehicle Type"
                className="w-full px-3 py-2 border rounded-md"
                value={formData.vehicleType}
                onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
              />
              <input
                placeholder="Vehicle Number"
                className="w-full px-3 py-2 border rounded-md"
                value={formData.vehicleNumber}
                onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
              />
              <input
                placeholder="License Number"
                className="w-full px-3 py-2 border rounded-md"
                value={formData.licenseNumber}
                onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
              />
            </>
          )}

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setCurrentStep((s) => s - 1)}
              disabled={currentStep === 1}
              className="px-4 py-2 border rounded-md"
            >
              <ArrowLeft className="w-4 h-4 inline mr-2" />
              Back
            </button>

            <button
              onClick={handleNext}
              disabled={isLoading || uploadingField !== null}
              className="px-4 py-2 rounded-md gradient-primary text-primary-foreground"
            >
              {currentStep === 4 ? (isLoading ? 'Submitting...' : 'Complete') : 'Next'}
              {currentStep < 4 && <ArrowRight className="w-4 h-4 inline ml-2" />}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Onboarding;
