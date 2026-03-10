import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, ArrowLeft, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const states = [
  'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Delhi', 'Uttar Pradesh',
  'Rajasthan', 'Gujarat', 'Kerala', 'Telangana', 'West Bengal',
  'Andhra Pradesh', 'Madhya Pradesh', 'Bihar', 'Punjab', 'Haryana',
];

export function LandDetailsForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    surveyNumber: '',
    plotNumber: '',
    area: '',
    areaUnit: 'sqft',
    address: '',
    district: '',
    state: 'Karnataka',
    pincode: '',
    landType: 'residential',
    marketValue: '',
    encumbrances: '',
    latitude: '',
    longitude: '',
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/new-document')}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Land Details</h1>
          <p className="text-zinc-500 text-sm">Enter the property details for your document</p>
        </div>
      </div>

      <Card className="border-zinc-200">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5 text-emerald-600" />
            Property Identification
          </CardTitle>
          <CardDescription>Survey and plot details of the land</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="surveyNumber">Survey Number *</Label>
              <Input
                id="surveyNumber"
                placeholder="e.g., SY-45/2"
                value={formData.surveyNumber}
                onChange={(e) => updateField('surveyNumber', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="plotNumber">Plot Number *</Label>
              <Input
                id="plotNumber"
                placeholder="e.g., 45"
                value={formData.plotNumber}
                onChange={(e) => updateField('plotNumber', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="area">Total Area *</Label>
              <Input
                id="area"
                type="number"
                placeholder="e.g., 2400"
                value={formData.area}
                onChange={(e) => updateField('area', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Unit</Label>
              <Select value={formData.areaUnit} onValueChange={(v) => updateField('areaUnit', v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sqft">Sq. Ft.</SelectItem>
                  <SelectItem value="sqm">Sq. M.</SelectItem>
                  <SelectItem value="acres">Acres</SelectItem>
                  <SelectItem value="hectares">Hectares</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Land Type *</Label>
            <Select value={formData.landType} onValueChange={(v) => updateField('landType', v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="residential">Residential</SelectItem>
                <SelectItem value="commercial">Commercial</SelectItem>
                <SelectItem value="agricultural">Agricultural</SelectItem>
                <SelectItem value="industrial">Industrial</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="border-zinc-200">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            Location Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="address">Full Address *</Label>
            <Textarea
              id="address"
              placeholder="Enter the complete property address"
              value={formData.address}
              onChange={(e) => updateField('address', e.target.value)}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="district">District *</Label>
              <Input
                id="district"
                placeholder="e.g., Bangalore Urban"
                value={formData.district}
                onChange={(e) => updateField('district', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>State *</Label>
              <Select value={formData.state} onValueChange={(v) => updateField('state', v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {states.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="pincode">Pincode *</Label>
              <Input
                id="pincode"
                placeholder="e.g., 560066"
                value={formData.pincode}
                onChange={(e) => updateField('pincode', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="latitude">Latitude (Optional)</Label>
              <Input
                id="latitude"
                placeholder="e.g., 12.9716"
                value={formData.latitude}
                onChange={(e) => updateField('latitude', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude">Longitude (Optional)</Label>
              <Input
                id="longitude"
                placeholder="e.g., 77.5946"
                value={formData.longitude}
                onChange={(e) => updateField('longitude', e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-zinc-200">
        <CardHeader>
          <CardTitle className="text-lg">Valuation & Encumbrances</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="marketValue">Market Value (INR) *</Label>
            <Input
              id="marketValue"
              type="number"
              placeholder="e.g., 4800000"
              value={formData.marketValue}
              onChange={(e) => updateField('marketValue', e.target.value)}
            />
            <p className="text-xs text-zinc-400">Enter the current market value as per government guidelines</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="encumbrances">Existing Encumbrances</Label>
            <Textarea
              id="encumbrances"
              placeholder="List any existing mortgages, liens, or encumbrances (enter 'None' if clear)"
              value={formData.encumbrances}
              onChange={(e) => updateField('encumbrances', e.target.value)}
              rows={2}
            />
          </div>

          <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-start gap-2">
            <Info className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
            <p className="text-xs text-amber-700">
              Ensure the market value matches the latest government guidance value for accurate stamp duty calculation. Incorrect values may lead to registration delays.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => navigate('/new-document')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Document Type
        </Button>
        <Button onClick={() => navigate('/party-details')} className="bg-emerald-600 hover:bg-emerald-700">
          Continue to Party Details <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
