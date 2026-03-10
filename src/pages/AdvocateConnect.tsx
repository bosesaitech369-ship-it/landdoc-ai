import { useState } from 'react';
import {
  Scale,
  Search,
  Star,
  MapPin,
  Phone,
  Briefcase,
  IndianRupee,
  MessageSquare,
  CalendarClock,
  Filter,
  Award,
  CheckCircle,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { advocates } from '@/data/mockData';

export function AdvocateConnect() {
  const [searchQuery, setSearchQuery] = useState('');
  const [specFilter, setSpecFilter] = useState('all');

  const filteredAdvocates = advocates.filter((adv) => {
    const matchesSearch = adv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          adv.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpec = specFilter === 'all' || adv.specialization.toLowerCase().includes(specFilter.toLowerCase());
    return matchesSearch && matchesSpec;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Advocate Connect</h1>
        <p className="text-zinc-500 text-sm">Find and connect with experienced property lawyers</p>
      </div>

      {/* Search & Filters */}
      <Card className="border-zinc-200">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <Input
                placeholder="Search advocates by name or specialization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={specFilter} onValueChange={setSpecFilter}>
              <SelectTrigger className="w-64">
                <Filter className="h-4 w-4 mr-2 text-zinc-400" />
                <SelectValue placeholder="Specialization" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specializations</SelectItem>
                <SelectItem value="property">Property & Real Estate</SelectItem>
                <SelectItem value="land">Land Revenue</SelectItem>
                <SelectItem value="agricultural">Agricultural Land</SelectItem>
                <SelectItem value="commercial">Commercial Property</SelectItem>
                <SelectItem value="succession">Succession & Will</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Advocate Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredAdvocates.map((adv) => (
          <Card key={adv.id} className="border-zinc-200 hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <Avatar className="h-14 w-14 border-2 border-emerald-200">
                  <AvatarFallback className="bg-emerald-100 text-emerald-700 text-lg font-semibold">
                    {adv.name.split(' ').filter((_, i) => i > 0).map((n) => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-zinc-900">{adv.name}</h3>
                    {adv.available ? (
                      <Badge className="bg-emerald-100 text-emerald-700 text-xs">Available</Badge>
                    ) : (
                      <Badge className="bg-zinc-100 text-zinc-500 text-xs">Unavailable</Badge>
                    )}
                  </div>
                  <p className="text-sm text-zinc-500 flex items-center gap-1 mt-0.5">
                    <Award className="h-3 w-3" /> {adv.barCouncilId}
                  </p>

                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <Badge variant="outline" className="text-xs">
                      <Briefcase className="h-3 w-3 mr-1" /> {adv.specialization}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-zinc-500">
                      <Star className="h-3 w-3 text-amber-500 fill-amber-500" /> {adv.rating}
                    </span>
                    <span className="text-xs text-zinc-500">{adv.experience} years exp.</span>
                  </div>

                  <Separator className="my-3" />

                  <div className="flex items-center gap-4 text-xs text-zinc-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {adv.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <IndianRupee className="h-3 w-3" /> {adv.fee.toLocaleString('en-IN')}/consultation
                    </span>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700" disabled={!adv.available}>
                          <CalendarClock className="h-3 w-3 mr-1" /> Book Consultation
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Book Consultation with {adv.name}</DialogTitle>
                          <DialogDescription>Schedule a consultation for your property matter</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 mt-4">
                          <div className="space-y-2">
                            <Label>Document (Optional)</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a document" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="doc1">Sale Deed - Plot #45</SelectItem>
                                <SelectItem value="doc2">Gift Deed - Agricultural Land</SelectItem>
                                <SelectItem value="doc3">Lease Agreement - Commercial Space</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>Preferred Date</Label>
                            <Input type="date" />
                          </div>
                          <div className="space-y-2">
                            <Label>Brief Description</Label>
                            <Textarea placeholder="Describe your legal matter briefly..." rows={3} />
                          </div>
                          <div className="rounded-lg bg-zinc-50 p-3 text-sm">
                            <div className="flex justify-between">
                              <span className="text-zinc-500">Consultation Fee</span>
                              <span className="font-semibold">Rs. {adv.fee.toLocaleString('en-IN')}</span>
                            </div>
                          </div>
                          <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                            <CheckCircle className="h-4 w-4 mr-1" /> Confirm Booking
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button variant="outline" size="sm">
                      <Phone className="h-3 w-3 mr-1" /> Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="h-3 w-3 mr-1" /> Chat
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAdvocates.length === 0 && (
        <Card className="border-zinc-200">
          <CardContent className="p-12 text-center">
            <Scale className="h-12 w-12 text-zinc-300 mx-auto mb-3" />
            <h3 className="font-medium text-zinc-900">No advocates found</h3>
            <p className="text-sm text-zinc-500 mt-1">Try adjusting your search or filters</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
