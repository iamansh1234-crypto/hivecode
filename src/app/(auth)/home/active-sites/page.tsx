"use client"

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MapPin, Plus, ArrowLeft } from "lucide-react";

const sites = [
  { id: "S-001", name: "Site A - North Wall", status: "Active", risk: "High", lastUpdated: "2 min ago" },
  { id: "S-002", name: "Site B - East Ramp", status: "Monitoring", risk: "Medium", lastUpdated: "12 min ago" },
  { id: "S-003", name: "Site C - Pit Floor", status: "Paused", risk: "Low", lastUpdated: "1 hr ago" },
  { id: "S-004", name: "Site D - West Slope", status: "Active", risk: "Medium", lastUpdated: "5 min ago" },
];

export default function ActiveSitesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#151a2b] via-[#243454] to-[#2d365c] text-white">
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/home" className="inline-flex items-center text-sm text-gray-200 hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
            </Link>
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold">Active Sites</h1>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" /> Add Site
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle>All Sites</CardTitle>
            <CardDescription className="text-gray-300">Overview of monitored locations and current risk</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10">
                    <TableHead className="text-gray-300">ID</TableHead>
                    <TableHead className="text-gray-300">Name</TableHead>
                    <TableHead className="text-gray-300">Status</TableHead>
                    <TableHead className="text-gray-300">Risk</TableHead>
                    <TableHead className="text-gray-300">Last Updated</TableHead>
                    <TableHead className="text-right text-gray-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sites.map((site) => (
                    <TableRow key={site.id} className="border-white/10">
                      <TableCell className="font-medium text-white/90">{site.id}</TableCell>
                      <TableCell className="text-white">{site.name}</TableCell>
                      <TableCell>
                        {site.status === "Active" && <Badge className="bg-green-600/30 text-green-300 border border-green-400/30" variant="secondary">Active</Badge>}
                        {site.status === "Monitoring" && <Badge className="bg-blue-600/30 text-blue-300 border border-blue-400/30" variant="secondary">Monitoring</Badge>}
                        {site.status === "Paused" && <Badge className="bg-gray-600/30 text-gray-300 border border-gray-400/30" variant="secondary">Paused</Badge>}
                      </TableCell>
                      <TableCell>
                        {site.risk === "High" && <Badge variant="destructive">High</Badge>}
                        {site.risk === "Medium" && <Badge className="bg-yellow-600/30 text-yellow-300 border border-yellow-400/30" variant="secondary">Medium</Badge>}
                        {site.risk === "Low" && <Badge className="bg-emerald-600/30 text-emerald-300 border border-emerald-400/30" variant="secondary">Low</Badge>}
                      </TableCell>
                      <TableCell className="text-gray-300">{site.lastUpdated}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">View</Button>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Analyze</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}


