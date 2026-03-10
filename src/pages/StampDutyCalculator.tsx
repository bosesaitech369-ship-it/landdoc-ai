import { useState } from 'react';
import {
  Calculator,
  IndianRupee,
  MapPin,
  Info,
  Download,
  ArrowRight,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { stateStampDutyRates } from '@/data/mockData';

export function StampDutyCalculator() {
  const navigate = useNavigate();
  const [state, setState] = useState('Karnataka');
  const [propertyValue, setPropertyValue] = useState('4800000');
  const [propertyType, setPropertyType] = useState('residential');
  const [gender, setGender] = useState('male');

  const rates = stateStampDutyRates[state] || { buyer: 5, seller: 0, registration: 1 };
  const value = parseFloat(propertyValue) || 0;

  const genderDiscount = gender === 'female' ? 0.01 : 0;
  const effectiveBuyerRate = Math.max(rates.buyer - genderDiscount, 0);

  const stampDuty = value * (effectiveBuyerRate / 100);
  const registrationFee = value * (rates.registration / 100);
  const sellerStampDuty = value * (rates.seller / 100);
  const totalCost = stampDuty + registrationFee;


  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Stamp Duty Calculator</h1>
        <p className="text-zinc-500 text-sm">Calculate stamp duty and registration charges for your property transaction</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calculator Form */}
        <Card className="border-zinc-200">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calculator className="h-5 w-5 text-emerald-600" />
              Calculate Stamp Duty
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>State *</Label>
              <Select value={state} onValueChange={setState}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(stateStampDutyRates).map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="propValue">Property Value (INR) *</Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <Input
                  id="propValue"
                  type="number"
                  placeholder="Enter property value"
                  value={propertyValue}
                  onChange={(e) => setPropertyValue(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Property Type</Label>
              <Select value={propertyType} onValueChange={setPropertyType}>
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

            <div className="space-y-2">
              <Label>Buyer Gender</Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female (1% discount in some states)</SelectItem>
                  <SelectItem value="joint">Joint (Male + Female)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
              <Calculator className="mr-2 h-4 w-4" /> Calculate
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-4">
          <Card className="border-zinc-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Calculation Results</CardTitle>
              <CardDescription>Based on {state} stamp duty rates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center">
                <p className="text-sm text-emerald-700">Total Payable Amount</p>
                <p className="text-3xl font-bold text-emerald-800 mt-1">
                  Rs. {totalCost.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-50">
                  <div>
                    <p className="text-sm font-medium text-zinc-900">Stamp Duty (Buyer)</p>
                    <p className="text-xs text-zinc-500">{effectiveBuyerRate}% of property value</p>
                  </div>
                  <span className="font-semibold text-zinc-900">Rs. {stampDuty.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-50">
                  <div>
                    <p className="text-sm font-medium text-zinc-900">Registration Fee</p>
                    <p className="text-xs text-zinc-500">{rates.registration}% of property value</p>
                  </div>
                  <span className="font-semibold text-zinc-900">Rs. {registrationFee.toLocaleString('en-IN')}</span>
                </div>

                {rates.seller > 0 && (
                  <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-50">
                    <div>
                      <p className="text-sm font-medium text-zinc-900">Stamp Duty (Seller)</p>
                      <p className="text-xs text-zinc-500">{rates.seller}% of property value</p>
                    </div>
                    <span className="font-semibold text-zinc-900">Rs. {sellerStampDuty.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <Separator />

                <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                  <span className="font-semibold text-emerald-800">Total (Buyer)</span>
                  <span className="font-bold text-emerald-800 text-lg">Rs. {totalCost.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {gender === 'female' && (
                <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 flex items-start gap-2">
                  <Info className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-blue-700">
                    Female buyers are eligible for a 1% concession on stamp duty in most states. The discount has been applied to your calculation.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Rate Table */}
          <Card className="border-zinc-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <MapPin className="h-4 w-4 text-zinc-400" />
                {state} Stamp Duty Rates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Buyer Stamp Duty</span>
                  <Badge variant="outline">{rates.buyer}%</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Seller Stamp Duty</span>
                  <Badge variant="outline">{rates.seller}%</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Registration Fee</span>
                  <Badge variant="outline">{rates.registration}%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              <Download className="h-4 w-4 mr-1" /> Download Report
            </Button>
            <Button onClick={() => navigate('/registration')} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
              Schedule Registration <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
