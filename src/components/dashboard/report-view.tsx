"use client";

import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { classes, students, attendance as allAttendance } from "@/lib/data";

export default function ReportView() {
  const [selectedClassId, setSelectedClassId] = useState<string | "all">("all");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  const filteredAttendance = allAttendance.filter(record => {
    const recordDate = new Date(record.date);
    const inDateRange = dateRange?.from && dateRange?.to
      ? recordDate >= dateRange.from && recordDate <= dateRange.to
      : true;
    const inClass = selectedClassId === "all" || record.classId === selectedClassId;
    return inDateRange && inClass;
  });

  const getStudentName = (id: string) => students.find(s => s.id === id)?.name || "Unknown";
  const getClassName = (id: string) => classes.find(c => c.id === id)?.name || "Unknown";
  
  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Student,Class,Date,Status\n" 
      + filteredAttendance.map(e => `${getStudentName(e.studentId)},${getClassName(e.classId)},${e.date},${e.status}`).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "attendance_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <CardTitle>Attendance Reports</CardTitle>
                <CardDescription>View and export detailed attendance records.</CardDescription>
            </div>
            <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
                <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                    <SelectTrigger className="w-full md:w-[200px]">
                    <SelectValue placeholder="Select a class" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="all">All Classes</SelectItem>
                    {classes.map((c) => (
                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        id="date"
                        variant={"outline"}
                        className={cn(
                        "w-full md:w-[300px] justify-start text-left font-normal",
                        !dateRange && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange?.from ? (
                        dateRange.to ? (
                            <>
                            {format(dateRange.from, "LLL dd, y")} -{" "}
                            {format(dateRange.to, "LLL dd, y")}
                            </>
                        ) : (
                            format(dateRange.from, "LLL dd, y")
                        )
                        ) : (
                        <span>Pick a date range</span>
                        )}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={dateRange?.from}
                        selected={dateRange}
                        onSelect={setDateRange}
                        numberOfMonths={2}
                    />
                    </PopoverContent>
                </Popover>
                <Button onClick={handleExport}>
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                </Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Class</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAttendance.length > 0 ? filteredAttendance.map((record) => (
              <TableRow key={record.id}>
                <TableCell className="font-medium">{getStudentName(record.studentId)}</TableCell>
                <TableCell>{getClassName(record.classId)}</TableCell>
                <TableCell>{format(new Date(record.date), "PPP")}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={record.status === 'Present' ? "default" : "destructive"} className={cn(record.status === 'Present' ? 'bg-green-500/20 text-green-700' : 'bg-red-500/20 text-red-700', 'border-none')}>
                    {record.status}
                  </Badge>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">No results found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
