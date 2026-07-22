SELECT *
FROM Students
ORDER BY Age ASC;

SELECT CourseID, COUNT(*) AS TotalStudents
FROM Students
GROUP BY CourseID;