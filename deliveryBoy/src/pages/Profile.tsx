import React, { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashBoardLayout';
import {
  User, Phone, MapPin, FileText,
  Bike, CheckCircle2, Clock, AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

type ProfileData = {
  name: string;
  pic: string; // Cloudinary URL
  phoneNumber: string;
  gender: string;
  dob: string;
  aadharCardNumber: string;
  aadharCardurl: string; // Cloudinary URL
  panCardNumber: string;
  panCardurl: string; // Cloudinary URL
  homeAddress: string;
  vehicleType: string;
  vehicleNumber: string;
  licenseNumber: string;
  isVerified: boolean;
  joiningDate: string;
};

const Profile = () => {
  const [user, setUser] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:1234/deliveryBoy/dashBoard/getProfile',{
      method: 'GET',
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setUser(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getVerificationStatus = (isVerified: boolean) => {
    if (isVerified) {
      return {
        icon: CheckCircle2,
        color: 'text-status-completed',
        bg: 'bg-status-completed/10',
        label: 'Verified',
      };
    } else {
      return {
        icon: Clock,
        color: 'text-status-pending',
        bg: 'bg-status-pending/10',
        label: 'Pending Verification',
      };
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6">Loading profile...</div>
      </DashboardLayout>
    );
  }

  if (!user) {
    return (
      <DashboardLayout>
        <div className="p-6 text-red-500">Failed to load profile</div>
      </DashboardLayout>
    );
  }

  const status = getVerificationStatus(user.isVerified);

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">

        {/* Header */}
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Profile</h1>
          <p className="text-muted-foreground mt-1">
            Personal and verification details
          </p>
        </div>

        {/* Profile Card */}
        <div className="border rounded-xl p-6">
          <div className="flex items-center gap-6">

            {/* Avatar (Cloudinary URL) */}
            <div className="w-24 h-24 rounded-full bg-muted overflow-hidden flex items-center justify-center">
              {user.pic ? (
                <img
                  src={user.pic}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-12 h-12 text-muted-foreground" />
              )}
            </div>

            {/* Basic Info */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{user.name}</h2>
              <p className="text-muted-foreground">{user.phoneNumber}</p>

              <div className="flex gap-2 mt-3">
                <span
                  className={cn(
                    'px-2 py-1 text-xs rounded-md flex items-center gap-1',
                    status.bg,
                    status.color
                  )}
                >
                  <status.icon className="w-3 h-3" />
                  {status.label}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Details */}
        <div className="border rounded-xl p-6 space-y-4">
          <h3 className="flex items-center gap-2 font-semibold">
            <User className="w-5 h-5 text-primary" />
            Personal Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-muted-foreground text-sm">Date of Birth</p>
              <p className="font-medium">{user.dob || 'Not set'}</p>
            </div>

            <div>
              <p className="text-muted-foreground text-sm">Gender</p>
              <p className="font-medium capitalize">
                {user.gender || 'Not set'}
              </p>
            </div>

            <div className="sm:col-span-2">
              <p className="text-muted-foreground flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4" />
                Home Address
              </p>
              <p className="font-medium">{user.homeAddress || 'Not set'}</p>
            </div>
          </div>
        </div>

        {/* Documents */}
        <div className="border rounded-xl p-6 space-y-4">
          <h3 className="flex items-center gap-2 font-semibold">
            <FileText className="w-5 h-5 text-primary" />
            Documents
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Aadhar */}
            <div className="p-4 bg-muted/50 rounded-lg space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">Aadhar Card</span>
              </div>

              <p className="text-sm text-muted-foreground">
                {user.aadharCardNumber
                  ? `XXXX XXXX ${user.aadharCardNumber.slice(-4)}`
                  : 'Not submitted'}
              </p>

              {user.aadharCardurl && (
                <img
                  src={user.aadharCardurl}
                  alt="Aadhar"
                  className="w-full h-24 object-cover rounded"
                />
              )}
            </div>

            {/* PAN */}
            <div className="p-4 bg-muted/50 rounded-lg space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">PAN Card</span>
              </div>

              <p className="text-sm text-muted-foreground">
                {user.panCardNumber
                  ? `XXXXX${user.panCardNumber.slice(-5)}`
                  : 'Not submitted'}
              </p>

              {user.panCardurl && (
                <img
                  src={user.panCardurl}
                  alt="PAN"
                  className="w-full h-24 object-cover rounded"
                />
              )}
            </div>
          </div>
        </div>

        {/* Vehicle Details */}
        <div className="border rounded-xl p-6 space-y-4">
          <h3 className="flex items-center gap-2 font-semibold">
            <Bike className="w-5 h-5 text-primary" />
            Vehicle Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-muted-foreground text-sm">Vehicle Type</p>
              <p className="font-medium capitalize">
                {user.vehicleType || 'Not set'}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground text-sm">Vehicle Number</p>
              <p className="font-medium">
                {user.vehicleNumber || 'Not set'}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground text-sm">License Number</p>
              <p className="font-medium">
                {user.licenseNumber || 'Not set'}
              </p>
            </div>
          </div>
        </div>

        {/* Account Info */}
        <div className="border rounded-xl p-6 space-y-4">
          <h3 className="font-semibold">Account Information</h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Joining Date</p>
              <p className="font-medium">
                {user.joiningDate
                  ? new Date(user.joiningDate).toLocaleDateString('en-IN')
                  : 'Not set'}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground">Verification</p>
              <p className="font-medium">
                {user.isVerified ? 'Verified' : 'Not Verified'}
              </p>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default Profile;
