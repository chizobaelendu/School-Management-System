const { deptNames } = require("./depts.js");

const studentRegNums = [];
const addYear = 25;
//Create an array of student registration numbers
for (let serialNum = 1; serialNum < 10000; serialNum++) {
    const lisStuRegNum = `MOUAU/STU/LIS/${addYear}/${serialNum}`;
    const infStuRegNum = `MOUAU/STU/INF/${addYear}/${serialNum}`;
    const cmeStuRegNum = `MOUAU/STU/CME/${addYear}/${serialNum}`;
    const electStuRegNum = `MOUAU/STU/EEE/${addYear}/${serialNum}`;
    const cmsStuRegNum = `MOUAU/STU/CMS/${addYear}/${serialNum}`;
    const robStuRegNum = `MOUAU/STU/ROB/${addYear}/${serialNum}`;
    const lawStuRegNum = `MOUAU/STU/LAW/${addYear}/${serialNum}`;
    const ecoStuRegNum = `MOUAU/STU/ECO/${addYear}/${serialNum}`;
    const accStuRegNum = `MOUAU/STU/ACC/${addYear}/${serialNum}`;
    const medStuRegNum = `MOUAU/STU/MED/${addYear}/${serialNum}`;
    const rehStuRegNum = `MOUAU/STU/REH/${addYear}/${serialNum}`;
    studentRegNums.push(lisStuRegNum, infStuRegNum, cmeStuRegNum, electStuRegNum, cmsStuRegNum,
        robStuRegNum, lawStuRegNum, ecoStuRegNum, accStuRegNum, medStuRegNum, rehStuRegNum,
    );
}

module.exports.studentDeptNames = deptNames;
module.exports.studentRegNums = studentRegNums;

