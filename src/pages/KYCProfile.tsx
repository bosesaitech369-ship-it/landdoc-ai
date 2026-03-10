import { useState } from 'react';
import {
  Shield,
  CheckCircle,
  Upload,
  Edit3,
  Phone,
  Mail,
  CreditCard,
  FileText,
  Lock,
  Save,
  Eye,
  EyeOff,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { currentUser } from '@/data/mockData';

export function KYCProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [showAadhaar, setShowAadhaar] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">KYC & Profile</h1>
        <p className="text-zinc-500 text-sm">Manage your profile and identity verification</p>
      </div>

      {/* Profile Card */}
      <Card className="border-zinc-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <div className="relative">
              <Avatar className="h-20 w-20 border-4 border-emerald-200">
                <AvatarFallback className="bg-emerald-100 text-emerald-700 text-2xl font-bold">
                  {currentUser.name.split(' ').map((n) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <button className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 transition-colors">
                <Edit3 className="h-3 w-3" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-zinc-900">{currentUser.name}</h2>
                <Badge className="bg-emerald-100 text-emerald-700">
                  <CheckCircle className="h-3 w-3 mr-1" /> KYC Verified
                </Badge>
              </div>
              <p className="text-sm text-zinc-500 capitalize mt-0.5">{currentUser.role} Account</p>
              <div className="flex items-center gap-4 mt-3 text-sm text-zinc-500">
                <span className="flex items-center gap-1">
                  <Mail className="h-3 w-3" /> {currentUser.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="h-3 w-3" /> {currentUser.phone}
                </span>
              </div>
            </div>
            <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
              <Edit3 className="h-4 w-4 mr-1" /> {isEditing ? 'Cancel' : 'Edit Profile'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="kyc">
        <TabsList>
          <TabsTrigger value="kyc">KYC Verification</TabsTrigger>
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        {/* KYC Tab */}
        <TabsContent value="kyc" className="space-y-4 mt-4">
          {/* KYC Status */}
          <Card className="border-zinc-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="h-5 w-5 text-emerald-600" />
                KYC Verification Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Progress value={100} className="h-3 flex-1" />
                <span className="text-sm font-medium text-emerald-600">100% Complete</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                  <CheckCircle className="h-6 w-6 text-emerald-600 mb-2" />
                  <p className="font-medium text-sm text-zinc-900">Aadhaar Verified</p>
                  <p className="text-xs text-zinc-500 mt-0.5">Verified on Jan 10, 2026</p>
                </div>
                <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                  <CheckCircle className="h-6 w-6 text-emerald-600 mb-2" />
                  <p className="font-medium text-sm text-zinc-900">PAN Verified</p>
                  <p className="text-xs text-zinc-500 mt-0.5">Verified on Jan 10, 2026</p>
                </div>
                <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                  <CheckCircle className="h-6 w-6 text-emerald-600 mb-2" />
                  <p className="font-medium text-sm text-zinc-900">Photo ID</p>
                  <p className="text-xs text-zinc-500 mt-0.5">Verified on Jan 10, 2026</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Identity Documents */}
          <Card className="border-zinc-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Identity Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border border-zinc-200">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Aadhaar Card</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs text-zinc-500">
                        {showAadhaar ? '1234-5678-9012' : 'XXXX-XXXX-9012'}
                      </p>
                      <button onClick={() => setShowAadhaar(!showAadhaar)} className="text-zinc-400 hover:text-zinc-600">
                        {showAadhaar ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700">Verified</Badge>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border border-zinc-200">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-purple-50 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">PAN Card</p>
                    <p className="text-xs text-zinc-500">ABCDE1234F</p>
                  </div>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700">Verified</Badge>
              </div>

              <Button variant="outline" className="w-full border-dashed border-2">
                <Upload className="h-4 w-4 mr-2" /> Upload Additional Document
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Personal Info Tab */}
        <TabsContent value="personal" className="space-y-4 mt-4">
          <Card className="border-zinc-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input defaultValue="Rajesh" disabled={!isEditing} />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input defaultValue="Kumar" disabled={!isEditing} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email Address</Label>
                <Input defaultValue={currentUser.email} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input defaultValue={currentUser.phone} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <Input defaultValue="123, MG Road, Bangalore - 560001" disabled={!isEditing} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>City</Label>
                  <Input defaultValue="Bangalore" disabled={!isEditing} />
                </div>
                <div className="space-y-2">
                  <Label>State</Label>
                  <Input defaultValue="Karnataka" disabled={!isEditing} />
                </div>
                <div className="space-y-2">
                  <Label>Pincode</Label>
                  <Input defaultValue="560001" disabled={!isEditing} />
                </div>
              </div>

              {isEditing && (
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  <Save className="h-4 w-4 mr-1" /> Save Changes
                </Button>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-4 mt-4">
          <Card className="border-zinc-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Lock className="h-5 w-5 text-zinc-400" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Current Password</Label>
                <Input type="password" placeholder="Enter current password" />
              </div>
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" placeholder="Enter new password" />
              </div>
              <div className="space-y-2">
                <Label>Confirm Password</Label>
                <Input type="password" placeholder="Confirm new password" />
              </div>
              <Button className="bg-emerald-600 hover:bg-emerald-700">Update Password</Button>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Two-Factor Authentication</p>
                  <p className="text-xs text-zinc-500">Add an extra layer of security to your account</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Login Notifications</p>
                  <p className="text-xs text-zinc-500">Get notified when your account is accessed</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="space-y-4 mt-4">
          <Card className="border-zinc-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Document Status Updates', desc: 'Get notified when document status changes', defaultChecked: true },
                { label: 'Registration Reminders', desc: 'Reminders for upcoming registration appointments', defaultChecked: true },
                { label: 'AI Draft Completion', desc: 'Notified when AI completes document drafting', defaultChecked: true },
                { label: 'Advocate Messages', desc: 'Messages from your connected advocates', defaultChecked: true },
                { label: 'Marketing & Updates', desc: 'Product updates and new feature announcements', defaultChecked: false },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{pref.label}</p>
                    <p className="text-xs text-zinc-500">{pref.desc}</p>
                  </div>
                  <Switch defaultChecked={pref.defaultChecked} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
