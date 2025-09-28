"use client"

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, ArrowLeft } from "lucide-react";

const alerts = [
  { id: "A-1023", title: "Slope Instability Detected", site: "Site A - North Wall", severity: "Critical", time: "Just now" },
  { id: "A-1022", title: "Heavy Rain Warning", site: "Site B - East Ramp", severity: "Warning", time: "8 min ago" },
  { id: "A-1021", title: "Seismic Activity Spike", site: "Site D - West Slope", severity: "Warning", time: "34 min ago" },
  { id: "A-1020", title: "System Calibration Complete", site: "Site C - Pit Floor", severity: "Info", time: "1 hr ago" },
];

export default function AlertsTodayPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#151a2b] via-[#243454] to-[#2d365c] text-white">
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/home" className="inline-flex items-center text-sm text-gray-200 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
          </Link>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Bell className="w-5 h-5 text-red-400" /> Alerts Today
          </h1>
          <div />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle>Latest Alerts</CardTitle>
            <CardDescription className="text-gray-300">Events detected in the last 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.map((a) => (
                <div key={a.id} className="flex items-center justify-between p-4 rounded-lg border border-white/10 bg-white/5">
                  <div>
                    <div className="font-semibold">{a.title}</div>
                    <div className="text-sm text-gray-300">{a.site} • {a.time}</div>
                  </div>
                  <div>
                    {a.severity === "Critical" && <Badge variant="destructive">Critical</Badge>}
                    {a.severity === "Warning" && <Badge className="bg-yellow-600/30 text-yellow-300 border border-yellow-400/30" variant="secondary">Warning</Badge>}
                    {a.severity === "Info" && <Badge className="bg-blue-600/30 text-blue-300 border border-blue-400/30" variant="secondary">Info</Badge>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}



