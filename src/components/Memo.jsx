import React, { useState, useMemo, useCallback } from 'react';
// function Memo() {
//   const [attendance, setAttendance] = useState(['Alice', 'Bob', 'Charlie']);
//   const [teacher, setTeacher] = useState('Mr. Smith');
  
//   // ❌ This runs on EVERY render (even when teacher changes!)
//   const expensiveStats = () => {
//     console.log('Counting present students... 🐢');
//     return attendance.length * 100 / 30; // Simulate heavy calculation
//   };
  
//   // ❌ This is a NEW function on every render
//   const markPresent = (student) => {
//     setAttendance([...attendance, student]);
//   };
  
//   return (
//     <div>
//       <h2>Teacher: {teacher}</h2>
//       <p>Attendance %: {expensiveStats()}%</p>
//       <button onClick={() => setTeacher('Mrs. Jones')}>
//         Change Teacher
//       </button>
//     </div>
//   );
// }
// export default Memo;

function Memo() {
  const [attendance, setAttendance] = useState(['Alice', 'Bob', 'Charlie']);
  const [teacher, setTeacher] = useState('Mr. Smith');
  
  // ✅ useMemo: Cache calculation result
  const attendancePercentage = useMemo(() => {
    console.log('Counting present students... 🐢');
    return attendance.length * 100 / 30;
  }, [attendance]); // Only recalculate when 'attendance' changes
  
  // ✅ useCallback: Cache function itself
  const markPresent = useCallback((student) => {
    setAttendance(prev=>[...prev, student]);
  }, []); // Empty array = function never changes
  
  return (
    <div>
      <h2>Teacher: {teacher}</h2>
      <h2>Students Present: {attendance.join(', ')}</h2>
      <p>Attendance %: {attendancePercentage}%</p>
      <button onClick={() => setTeacher('Mrs. Jones')}>
        Change Teacher {/* ✅ No recalculation! */}
      </button>
      <button onClick={() => markPresent('David')}>
        Add Student
      </button>
    </div>
  );
}
export default Memo;