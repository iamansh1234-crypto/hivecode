"use client"

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, ArrowLeft } from "lucide-react";

export default function AccuracyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#151a2b] via-[#243454] to-[#2d365c] text-white">
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/home" className="inline-flex items-center text-sm text-gray-200 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
          </Link>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-green-400" /> Model Accuracy
          </h1>
          <div />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle>Overall Accuracy</CardTitle>
              <CardDescription className="text-gray-300">Performance for the last 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-5xl font-extrabold">94.2%</div>
              <p className="text-gray-300 mt-2">+1.2% vs previous month</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle>Notes</CardTitle>
              <CardDescription className="text-gray-300">What impacts accuracy</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside text-gray-200 space-y-2">
                <li>Sensor coverage and calibration quality</li>
                <li>Weather conditions (rain, wind, temperature changes)</li>
                <li>Fresh training data and model version</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}



