import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface DataPoint {
  time: string;
  value: number;
  timestamp: Date;
}

interface ParameterGraphProps {
  parameterId: string;
  parameterName: string;
  color: string;
  liveData?: any[];
}

export const ParameterGraph = ({ parameterId, parameterName, color, liveData }: ParameterGraphProps) => {
  // Use liveData from props, map to graph points
  const getUnit = (paramId: string): string => {
    const units: Record<string, string> = {
      temperature: '°C',
      humidity: '%',
      vibration: 'g',
      light: 'lux',
      ammonia: 'ppm',
      co2: 'ppm'
    };
    return units[paramId] || '';
  };

  const getColor = (colorName: string): string => {
    const colors: Record<string, string> = {
      temp: '#ef4444',
      humidity: '#3b82f6',
      vibration: '#8b5cf6',
      light: '#eab308',
      ammonia: '#ec4899',
      co2: '#06b6d4',
      primary: '#4ade80'
    };
    return colors[colorName] || colors.primary;
  };

  const formatTooltipValue = (value: number): string => {
    const unit = getUnit(parameterId);
    if (parameterId === 'temperature' || parameterId === 'vibration') {
      return `${value.toFixed(2)} ${unit}`;
    }
    return `${Math.round(value)} ${unit}`;
  };

  // Prepare data for graph: x-axis is time, y-axis is value
  const data = (liveData || []).map((entry: any) => ({
    time: entry.timestamp ? new Date(entry.timestamp).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) : '',
    value: entry[parameterId],
    timestamp: entry.timestamp ? new Date(entry.timestamp) : undefined
  }));

  return (
    <div className="w-full h-96 p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {parameterName} - Live Monitoring
        </h3>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <span>Last 30 values</span>
          <div className="flex items-center space-x-1">
            <div 
              className="w-3 h-3 rounded-full animate-pulse" 
              style={{ backgroundColor: getColor(color) }}
            />
            <span>Live Data</span>
          </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 12 }}
            interval="preserveStartEnd"
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            domain={['dataMin - 5', 'dataMax + 5']}
          />
          <Tooltip 
            labelStyle={{ color: '#374151' }}
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value: number) => [formatTooltipValue(value), parameterName]}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={getColor(color)}
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: getColor(color) }}
            filter="drop-shadow(0 2px 4px rgba(0,0,0,0.1))"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
