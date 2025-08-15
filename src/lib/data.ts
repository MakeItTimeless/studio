export type Student = {
  id: string;
  name: string;
};

export type Class = {
  id: string;
  name: string;
  teacherId: string;
  studentIds: string[];
};

export type AttendanceRecord = {
  id: string;
  studentId: string;
  classId: string;
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent';
};

export const students: Student[] = [
  { id: '1', name: 'Alice Johnson' },
  { id: '2', name: 'Bob Williams' },
  { id: '3', name: 'Charlie Brown' },
  { id: '4', name: 'Diana Miller' },
  { id: '5', name: 'Ethan Davis' },
  { id: '6', name: 'Fiona Garcia' },
  { id: '7', name: 'George Harris' },
  { id: '8', name: 'Hannah Clark' },
];

export const classes: Class[] = [
  { id: 'C1', name: 'Mathematics 101', teacherId: 'T1', studentIds: ['1', '2', '3', '4'] },
  { id: 'C2', name: 'History of Art', teacherId: 'T1', studentIds: ['5', '6', '7', '8'] },
  { id: 'C3', name: 'Advanced Physics', teacherId: 'T1', studentIds: ['1', '3', '5', '7'] },
  { id: 'C4', name: 'Creative Writing', teacherId: 'T1', studentIds: ['2', '4', '6', '8'] },
];

function generateAttendance(): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const today = new Date();
  let idCounter = 1;

  classes.forEach(cls => {
    for (let i = 0; i < 30; i++) { // 30 days of records
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateString = date.toISOString().split('T')[0];

      cls.studentIds.forEach(studentId => {
        records.push({
          id: (idCounter++).toString(),
          studentId,
          classId: cls.id,
          date: dateString,
          status: Math.random() > 0.2 ? 'Present' : 'Absent', // 80% present rate
        });
      });
    }
  });

  return records;
}

export const attendance: AttendanceRecord[] = generateAttendance();

export const teacher = {
  id: 'T1',
  name: 'Eleanor Vance',
  email: 'eleanor.vance@example.com',
};
