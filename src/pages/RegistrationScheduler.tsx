import { useState } from 'react';
import {
  CalendarClock,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Building2,
  FileText,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { registrationSlots } from '@/data/mockData';

const offices = [
  'Sub-Registrar Office, Whitefield',
  'Sub-Registrar Office, Koramangala',
  'Sub-Registrar Office, Indiranagar',
  'Sub-Registrar Office, Jayanagar',
];

export function RegistrationScheduler() {
  const [selectedOffice, setSelectedOffice] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  const filteredSlots = selectedOffice
    ? registrationSlots.filter((s) => s.office === selectedOffice)
    : registrationSlots;

  const grouped = filteredSlots.reduce<Record<string, typeof registrationSlots>>((acc, slot) => {
    if (!acc[slot.date]) acc[slot.date] = [];
    acc[slot.date].push(slot);
    return acc;
  }, {});

  const handleBook = () => {
    setBooked(true);
  };

  if (booked) {
    const slot = registrationSlots.find((s) => s.id === selectedSlot);
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Card className="border-zinc-200">
          <CardContent className="p-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle className="h-10 w-10 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-900">Registration Scheduled!</h2>
            <p className="text-zinc-500 mt-2">Your appointment has been confirmed</p>

            <div className="mt-6 rounded-lg border border-zinc-200 p-4 text-left space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Date</span>
                <span className="font-medium">{slot?.date ? new Date(slot.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : ''}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Time</span>
                <span className="font-medium">{slot?.time}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Office</span>
                <span className="font-medium">{slot?.office}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Document</span>
                <span className="font-medium">Sale Deed - Plot #45</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Confirmation #</span>
                <span className="font-medium text-emerald-600">REG-2026-00345</span>
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-amber-50 border border-amber-200 p-3 text-left">
              <p className="text-xs text-amber-700">
                <AlertCircle className="inline h-3 w-3 mr-1" />
                Please bring original documents, ID proofs of all parties, and stamp duty payment receipt. All parties must be present at the time of registration.
              </p>
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setBooked(false)}>
                Reschedule
              </Button>
              <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                Download Confirmation
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Registration Scheduler</h1>
        <p className="text-zinc-500 text-sm">Schedule your property registration appointment at the Sub-Registrar Office</p>
      </div>

      {/* Document Info */}
      <Card className="border-zinc-200 bg-zinc-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center">
              <FileText className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">Sale Deed - Plot #45, Whitefield</p>
              <p className="text-xs text-zinc-500">Stamp Duty: Rs. 2,64,000 (Paid)</p>
            </div>
            <Badge className="bg-purple-100 text-purple-700">Stamp Duty Paid</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Office Selection */}
      <Card className="border-zinc-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Building2 className="h-5 w-5 text-emerald-600" />
            Select Sub-Registrar Office
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedOffice} onValueChange={setSelectedOffice}>
            <SelectTrigger>
              <SelectValue placeholder="Choose an office" />
            </SelectTrigger>
            <SelectContent>
              {offices.map((office) => (
                <SelectItem key={office} value={office}>{office}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Available Slots */}
      <Card className="border-zinc-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <CalendarClock className="h-5 w-5 text-blue-600" />
            Available Time Slots
          </CardTitle>
          <CardDescription>Select a convenient date and time</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {Object.entries(grouped).map(([date, slots]) => (
            <div key={date}>
              <h4 className="font-medium text-sm text-zinc-700 mb-3">
                {new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {slots.map((slot) => (
                  <button
                    key={slot.id}
                    disabled={!slot.available}
                    onClick={() => setSelectedSlot(slot.id)}
                    className={`p-3 rounded-lg border-2 text-left transition-all ${
                      !slot.available
                        ? 'border-zinc-100 bg-zinc-50 opacity-50 cursor-not-allowed'
                        : selectedSlot === slot.id
                        ? 'border-emerald-500 bg-emerald-50 shadow-md'
                        : 'border-zinc-200 hover:border-zinc-300 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Clock className={`h-4 w-4 ${selectedSlot === slot.id ? 'text-emerald-600' : 'text-zinc-400'}`} />
                      <span className="font-medium text-sm">{slot.time}</span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 truncate">
                      <MapPin className="inline h-3 w-3 mr-1" />
                      {slot.office.replace('Sub-Registrar Office, ', '')}
                    </p>
                    {!slot.available && (
                      <Badge variant="outline" className="mt-1 text-xs">Booked</Badge>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Required Documents */}
      <Card className="border-zinc-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Required at Registration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {[
              'Original Sale Deed (signed)',
              'Stamp Duty Payment Receipt',
              'Aadhaar Card (all parties)',
              'PAN Card (all parties)',
              'Passport Size Photos (2 each)',
              'Previous Title Documents',
              'Encumbrance Certificate',
              'Tax Paid Receipts',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-zinc-600">
                <CheckCircle className="h-3 w-3 text-emerald-500 shrink-0" />
                <span className="text-xs">{item}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Book Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleBook}
          disabled={!selectedSlot}
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          <CalendarClock className="mr-2 h-4 w-4" />
          Book Appointment
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
