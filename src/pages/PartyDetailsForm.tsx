import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Plus, Trash2, ArrowRight, ArrowLeft, Upload, UserCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

interface PartyForm {
  id: string;
  name: string;
  role: string;
  aadhaar: string;
  pan: string;
  address: string;
  phone: string;
  email: string;
}

const emptyParty = (): PartyForm => ({
  id: Math.random().toString(36).substring(7),
  name: '',
  role: 'buyer',
  aadhaar: '',
  pan: '',
  address: '',
  phone: '',
  email: '',
});

export function PartyDetailsForm() {
  const navigate = useNavigate();
  const [parties, setParties] = useState<PartyForm[]>([
    { ...emptyParty(), role: 'buyer' },
    { ...emptyParty(), role: 'seller' },
  ]);

  const addParty = () => {
    setParties([...parties, emptyParty()]);
  };

  const removeParty = (id: string) => {
    if (parties.length > 2) {
      setParties(parties.filter((p) => p.id !== id));
    }
  };

  const updateParty = (id: string, field: string, value: string) => {
    setParties(parties.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const roleColors: Record<string, string> = {
    buyer: 'bg-blue-100 text-blue-700',
    seller: 'bg-amber-100 text-amber-700',
    witness: 'bg-purple-100 text-purple-700',
    guarantor: 'bg-zinc-100 text-zinc-700',
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/land-details')}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Party Details</h1>
          <p className="text-zinc-500 text-sm">Add details of all parties involved in the transaction</p>
        </div>
      </div>

      {/* Party Summary */}
      <div className="flex items-center gap-2 flex-wrap">
        {parties.map((p) => (
          <Badge key={p.id} className={roleColors[p.role]}>
            {p.name || 'Unnamed'} ({p.role})
          </Badge>
        ))}
      </div>

      {/* Party Forms */}
      {parties.map((party, index) => (
        <Card key={party.id} className="border-zinc-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5 text-emerald-600" />
                Party {index + 1}
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge className={roleColors[party.role]}>{party.role}</Badge>
                {parties.length > 2 && (
                  <Button variant="ghost" size="sm" onClick={() => removeParty(party.id)} className="text-red-500 hover:text-red-700 hover:bg-red-50">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name *</Label>
                <Input
                  placeholder="Enter full name"
                  value={party.name}
                  onChange={(e) => updateParty(party.id, 'name', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Role *</Label>
                <Select value={party.role} onValueChange={(v) => updateParty(party.id, 'role', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="buyer">Buyer / Transferee</SelectItem>
                    <SelectItem value="seller">Seller / Transferor</SelectItem>
                    <SelectItem value="witness">Witness</SelectItem>
                    <SelectItem value="guarantor">Guarantor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Aadhaar Number *</Label>
                <Input
                  placeholder="XXXX-XXXX-XXXX"
                  value={party.aadhaar}
                  onChange={(e) => updateParty(party.id, 'aadhaar', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>PAN Number *</Label>
                <Input
                  placeholder="ABCDE1234F"
                  value={party.pan}
                  onChange={(e) => updateParty(party.id, 'pan', e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Address *</Label>
              <Input
                placeholder="Enter full address"
                value={party.address}
                onChange={(e) => updateParty(party.id, 'address', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Phone Number *</Label>
                <Input
                  placeholder="+91 98765 43210"
                  value={party.phone}
                  onChange={(e) => updateParty(party.id, 'phone', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Email Address</Label>
                <Input
                  placeholder="email@example.com"
                  type="email"
                  value={party.email}
                  onChange={(e) => updateParty(party.id, 'email', e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Upload className="mr-2 h-3 w-3" /> Upload ID Proof
              </Button>
              <Button variant="outline" size="sm">
                <UserCheck className="mr-2 h-3 w-3" /> Verify KYC
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Add Party */}
      <Button variant="outline" onClick={addParty} className="w-full border-dashed border-2 h-12">
        <Plus className="mr-2 h-4 w-4" /> Add Another Party
      </Button>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={() => navigate('/land-details')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Land Details
        </Button>
        <Button onClick={() => navigate('/ai-draft')} className="bg-emerald-600 hover:bg-emerald-700">
          Generate AI Draft <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
