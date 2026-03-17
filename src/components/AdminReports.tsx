import { useState, useEffect, useCallback } from 'react';
import { BarChart3, Calendar, AlertCircle } from 'lucide-react';

interface DailyReport {
  date: string;
  total_invoices: number;
  total_items: number;
  total_subtotal: number;
  total_gst: number;
  total_amount: number;
  avg_silver_rate: number;
}

interface MonthlyReport {
  month: string;
  total_invoices: number;
  total_items: number;
  total_subtotal: number;
  total_gst: number;
  total_amount: number;
  avg_silver_rate: number;
  unique_customers: number;
}

interface WeeklyReport {
  weekStart: string;
  weekEnd: string;
  total_invoices: number;
  total_amount: number;
  daywise: { date: string; invoices: number; amount: number }[];
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function AdminReports() {
  const [reportType, setReportType] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [dailyReport, setDailyReport] = useState<DailyReport | null>(null);
  const [weeklyReport, setWeeklyReport] = useState<WeeklyReport | null>(null);
  const [monthlyReport, setMonthlyReport] = useState<MonthlyReport | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDailyReport = useCallback(async (date: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/reports/daily?date=${date}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      // Parse string values to numbers
      const processedData: DailyReport = {
        date: data.date ? new Date(data.date).toLocaleDateString('en-IN') : date,
        total_invoices: Number(data.total_invoices) || 0,
        total_items: Number(data.total_items) || 0,
        total_subtotal: parseFloat(data.total_subtotal) || 0,
        total_gst: parseFloat(data.total_gst) || 0,
        total_amount: parseFloat(data.total_amount) || 0,
        avg_silver_rate: parseFloat(data.avg_silver_rate) || 0
      };

      setDailyReport(processedData);
    } catch (error) {
      console.error('Error fetching daily report:', error);
      setError('Failed to load daily report. Please try again.');
      setDailyReport(null);
    }
    setLoading(false);
  }, []);

  const fetchWeeklyReport = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/reports/weekly`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      // Process the data
      const processedData: WeeklyReport = {
        weekStart: data.weekStart ? new Date(data.weekStart).toLocaleDateString('en-IN') : '',
        weekEnd: data.weekEnd ? new Date(data.weekEnd).toLocaleDateString('en-IN') : '',
        total_invoices: Number(data.total_invoices) || 0,
        total_amount: parseFloat(data.total_amount) || 0,
        daywise: (data.daywise || []).map((day: any) => ({
          date: day.date ? new Date(day.date).toLocaleDateString('en-IN') : '',
          invoices: Number(day.invoices) || 0,
          amount: parseFloat(day.amount) || 0
        }))
      };

      setWeeklyReport(processedData);
    } catch (error) {
      console.error('Error fetching weekly report:', error);
      setError('Failed to load weekly report. Please try again.');
      setWeeklyReport(null);
    }
    setLoading(false);
  }, []);

  const fetchMonthlyReport = useCallback(async (month: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/reports/monthly?month=${month}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      // Parse string values to numbers
      const processedData: MonthlyReport = {
        month: data.month || month,
        total_invoices: Number(data.total_invoices) || 0,
        total_items: Number(data.total_items) || 0,
        total_subtotal: parseFloat(data.total_subtotal) || 0,
        total_gst: parseFloat(data.total_gst) || 0,
        total_amount: parseFloat(data.total_amount) || 0,
        avg_silver_rate: parseFloat(data.avg_silver_rate) || 0,
        unique_customers: Number(data.unique_customers) || 0
      };

      setMonthlyReport(processedData);
    } catch (error) {
      console.error('Error fetching monthly report:', error);
      setError('Failed to load monthly report. Please try again.');
      setMonthlyReport(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (reportType === 'daily') {
      fetchDailyReport(selectedDate);
    } else if (reportType === 'weekly') {
      fetchWeeklyReport();
    } else if (reportType === 'monthly') {
      fetchMonthlyReport(selectedMonth);
    }
  }, [reportType, selectedDate, selectedMonth, fetchDailyReport, fetchWeeklyReport, fetchMonthlyReport]);

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <BarChart3 className="w-6 h-6 text-gray-700" />
        <h2 className="text-2xl font-bold text-gray-800">Sales Reports</h2>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-2">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <p className="text-red-700">{error}</p>
          <button
            onClick={() => setError(null)}
            className="ml-auto text-red-500 hover:text-red-700"
          >
            ×
          </button>
        </div>
      )}

      {/* Report Type Selector */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Report Type</h3>
        <div className="flex gap-4 flex-wrap">
          {(['daily', 'weekly', 'monthly'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setReportType(type)}
              className={`px-6 py-2 rounded-lg font-medium transition-colors capitalize ${
                reportType === type
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type} Report
            </button>
          ))}
        </div>
      </div>

      {/* Date/Month Selector */}
      {reportType === 'daily' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="w-4 h-4 inline mr-1" />
            Select Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              fetchDailyReport(e.target.value);
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
          />
        </div>
      )}

      {reportType === 'monthly' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="w-4 h-4 inline mr-1" />
            Select Month
          </label>
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => {
              setSelectedMonth(e.target.value);
              fetchMonthlyReport(e.target.value);
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
          />
        </div>
      )}

      {/* Daily Report */}
      {reportType === 'daily' && dailyReport && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Daily Report - {dailyReport.date}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Total Invoices</p>
              <p className="text-2xl font-bold text-blue-600">{dailyReport.total_invoices}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Total Items Sold</p>
              <p className="text-2xl font-bold text-green-600">{dailyReport.total_items}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Subtotal</p>
              <p className="text-2xl font-bold text-purple-600">₹{dailyReport.total_subtotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">GST</p>
              <p className="text-2xl font-bold text-orange-600">₹{dailyReport.total_gst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg md:col-span-1">
              <p className="text-gray-600 text-sm font-medium">Total Amount</p>
              <p className="text-2xl font-bold text-red-600">₹{dailyReport.total_amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Avg Silver Rate</p>
              <p className="text-2xl font-bold text-teal-600">₹{dailyReport.avg_silver_rate.toFixed(2)}/gm</p>
            </div>
          </div>
        </div>
      )}

      {/* Weekly Report */}
      {reportType === 'weekly' && weeklyReport && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Weekly Report - {weeklyReport.weekStart} to {weeklyReport.weekEnd}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Total Invoices</p>
              <p className="text-2xl font-bold text-blue-600">{weeklyReport.total_invoices}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Total Amount</p>
              <p className="text-2xl font-bold text-green-600">₹{weeklyReport.total_amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
            </div>
          </div>

          {/* Day-wise breakdown */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold text-gray-700">Date</th>
                  <th className="px-4 py-2 text-right font-semibold text-gray-700">Invoices</th>
                  <th className="px-4 py-2 text-right font-semibold text-gray-700">Amount</th>
                </tr>
              </thead>
              <tbody className="border-t border-gray-200">
                {weeklyReport.daywise.map((day) => (
                  <tr key={day.date} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium text-gray-800">{day.date}</td>
                    <td className="px-4 py-2 text-right text-gray-600">{day.invoices}</td>
                    <td className="px-4 py-2 text-right text-gray-600">₹{day.amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Monthly Report */}
      {reportType === 'monthly' && monthlyReport && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Report - {monthlyReport.month}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Total Invoices</p>
              <p className="text-2xl font-bold text-blue-600">{monthlyReport.total_invoices}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Total Items</p>
              <p className="text-2xl font-bold text-green-600">{monthlyReport.total_items}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Unique Customers</p>
              <p className="text-2xl font-bold text-purple-600">{monthlyReport.unique_customers}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Subtotal</p>
              <p className="text-2xl font-bold text-orange-600">₹{monthlyReport.total_subtotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Total Amount</p>
              <p className="text-2xl font-bold text-red-600">₹{monthlyReport.total_amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-medium">Avg Silver Rate</p>
              <p className="text-2xl font-bold text-teal-600">₹{monthlyReport.avg_silver_rate.toFixed(2)}/gm</p>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-600">
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
            <span>Loading report...</span>
          </div>
        </div>
      )}

      {/* No data state */}
      {!loading && !error && reportType === 'daily' && !dailyReport && (
        <div className="bg-gray-50 rounded-lg shadow-md p-6 text-center text-gray-600">
          No daily report data available. Try selecting a different date.
        </div>
      )}

      {!loading && !error && reportType === 'weekly' && !weeklyReport && (
        <div className="bg-gray-50 rounded-lg shadow-md p-6 text-center text-gray-600">
          No weekly report data available.
        </div>
      )}

      {!loading && !error && reportType === 'monthly' && !monthlyReport && (
        <div className="bg-gray-50 rounded-lg shadow-md p-6 text-center text-gray-600">
          No monthly report data available. Try selecting a different month.
        </div>
      )}
    </div>
  );
}
