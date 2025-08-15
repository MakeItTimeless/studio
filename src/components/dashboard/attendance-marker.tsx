"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { classes, students as allStudents, attendance as initialAttendance } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import type { Student, AttendanceRecord } from "@/lib/data";

type AttendanceStatus = 'Present' | 'Absent';

export default function AttendanceMarker() {
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [attendance, setAttendance] = useState<Map<string, AttendanceStatus>>(new Map());
  const { toast } = useToast();

  const selectedClass = classes.find(c => c.id === selectedClassId);
  const studentsInClass = selectedClass ? allStudents.filter(s => selectedClass.studentIds.includes(s.id)) : [];

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    const newAttendance = new Map(attendance);
    newAttendance.set(studentId, status);
    setAttendance(newAttendance);
  };

  const handleSubmit = () => {
    if (!selectedClassId || !selectedDate || attendance.size !== studentsInClass.length) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select a class, a date, and mark attendance for all students.",
      });
      return;
    }
    
    // Here you would typically send the data to your backend.
    // For this demo, we'll just show a success toast.
    console.log({
      classId: selectedClassId,
      date: format(selectedDate, "yyyy-MM-dd"),
      records: Array.from(attendance.entries()),
    });

    toast({
      title: "Success",
      description: "Attendance submitted successfully.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mark Attendance</CardTitle>
        <CardDescription>Select a class and date to mark student attendance.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4">
          <Select onValueChange={setSelectedClassId}>
            <SelectTrigger className="md:w-[250px]">
              <SelectValue placeholder="Select a class" />
            </SelectTrigger>
            <SelectContent>
              {classes.map((c) => (
                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full md:w-[280px] justify-start text-left font-normal",
                  !selectedDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {selectedClassId && (
          <div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Name</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentsInClass.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell className="text-right">
                      <RadioGroup
                        onValueChange={(value: AttendanceStatus) => handleStatusChange(student.id, value)}
                        className="flex justify-end gap-4"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Present" id={`present-${student.id}`} />
                          <Label htmlFor={`present-${student.id}`}>Present</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Absent" id={`absent-${student.id}`} />
                          <Label htmlFor={`absent-${student.id}`}>Absent</Label>
                        </div>
                      </RadioGroup>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex justify-end mt-6">
              <Button onClick={handleSubmit}>Submit Attendance</Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
