"use client"

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, ArrowLeft, BarChart3 } from "lucide-react";

export default function RiskLevelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#151a2b] via-[#243454] to-[#2d365c] text-white">
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/home" className="inline-flex items-center text-sm text-gray-200 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
          </Link>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-400" /> Risk Level Overview
          </h1>
          <div />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle>Current Site Risk Distribution</CardTitle>
              <CardDescription className="text-gray-300">Risk levels across all monitored sites</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-red-500/20 border border-red-500/30">
                  <div className="text-3xl font-bold">3</div>
                  <div className="text-sm text-red-300">High Risk</div>
                </div>
                <div className="p-4 rounded-lg bg-yellow-500/20 border border-yellow-500/30">
                  <div className="text-3xl font-bold">6</div>
                  <div className="text-sm text-yellow-300">Medium Risk</div>
                </div>
                <div className="p-4 rounded-lg bg-emerald-500/20 border border-emerald-500/30">
                  <div className="text-3xl font-bold">9</div>
                  <div className="text-sm text-emerald-300">Low Risk</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle>Recommendations</CardTitle>
              <CardDescription className="text-gray-300">Immediate actions for high-risk sites</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-gray-200">
                <li>• Increase monitoring frequency on North Wall and West Slope.</li>
                <li>• Deploy ground sensors in flagged areas.</li>
                <li>• Review recent rainfall impact within last 24 hours.</li>
              </ul>
              <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                <BarChart3 className="w-4 h-4 mr-2" /> View Detailed Analytics
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}




