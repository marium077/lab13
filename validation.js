
function validSemester(value) {
    return Number.isInteger(value) &&
           value >= 1 &&
           value <= 8;
}

function validStudent(student) {
    return student &&
           typeof student.name === "string" &&
           student.name.trim().length > 0 &&
           validSemester(student.semester);
}

module.exports = {
    validSemester,
    validStudent
};
